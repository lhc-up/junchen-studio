# frozen_string_literal: true

require_relative 'board_profile' unless defined?(OceanBoard::Joinery::BoardProfile)
require_relative 'rectilinear_region' unless defined?(OceanBoard::Joinery::RectilinearRegion)

module OceanBoard
  module Joinery
    module Geometry
      EPSILON_MM = 0.001
      module_function

      def rebuild(definition, board, features)
        entities = definition.entities
        entities.clear!
        bounds = trimmed_board_bounds(board, features)
        stored_profile = Storage.read_board_profile(definition)
        render_features = stored_profile ?
          features + [{ 'type' => '__board_profile__', 'profile' => stored_profile }] : features
        add_board_shell(entities, board, render_features, bounds)
        features.each do |feature|
          if feature['type'] == 'hidden_tenon'
            add_tenons(entities, board, feature)
          elsif feature['type'] == 'paired_tenon'
            add_paired_tenons(entities, board, feature)
          elsif feature['type'] == 'dovetail_tail'
            # Classic tails already belong to the one continuous real footprint
            # prism. Only the sliding tongue has a depth-varying 3D cross-section.
            add_dovetail_tails(entities, feature) if feature['joint_type'] == 'sliding_dovetail'
          end
        end
        features.each do |feature|
          if %w[through_slot blind_slot stopped_slot].include?(feature['type'])
            cut_slots(entities, board, feature, bounds)
          elsif feature['type'] == 'panel_cutout'
            cut_panel_cutouts(entities, board, feature)
          elsif feature['type'] == 'dovetail_socket'
            cut_dovetail_sockets(entities, board, feature) unless feature['allow_edge_socket']
          end
        end
        cut_face_mortise_regions(entities, board, features, bounds)
        # Surface cleanup must protect the exact same real-profile document
        # that created the shell. Passing the raw feature list here makes the
        # cleanup stage fall back to the theoretical rectangle and erase every
        # curved top/bottom boundary edge, leaving only the side walls.
        erase_unwanted_surface_seams(entities, board, render_features, bounds)
        erase_coplanar_seams(entities)
        definition.invalidate_bounds
      end

      # 明榫和落在板边的通卯必须成为同一个二维净轮廓，再一次拉伸成实体。
      # 如果先建立矩形板体、再叠加榫头盒或推拉边界槽，SketchUp 会保留共面内壁，
      # 并可能在凹角处生成斜三角面和碎线。
      def footprint_profile(board, features, bounds = nil)
        stored = stored_board_profile(features)
        if stored
          profile = BoardProfile.points(ProfileComposer.compose(stored, board, features))
          notch = features.find { |feature| feature['type'] == 'drawer_top_notch' }
          return notch ? round_drawer_top_notch_profile(profile, notch) : profile
        end

        bounds ||= trimmed_board_bounds(board, features)
        additions = []
        subtractions = []
        features.each do |feature|
          case feature['type']
          when 'open_tenon', 'half_hidden_tenon', 'hidden_tenon'
            additions.concat(manual_tenon_rectangles(board, feature)) if full_thickness_feature?(feature, board)
          when 'paired_tenon'
            feature.fetch('boxes', []).each do |box|
              additions << box_rectangle(box) if full_thickness_box?(box, board)
            end
          when 'face_mortise'
            next unless through_feature?(feature, board)
            feature.fetch('rectangles', []).each do |rectangle|
              subtractions << rectangle if boundary_rectangle?(rectangle, bounds)
            end
          when 'through_slot'
            slot_rectangles(feature).each do |rectangle|
              subtractions << rectangle if boundary_rectangle?(rectangle, bounds)
            end
          when 'drawer_top_notch'
            rectangle = feature['rectangle']
            subtractions << rectangle if rectangle && boundary_rectangle?(rectangle, bounds)
          when 'manual_interlocking_slot'
            rectangle = feature['rectangle']
            subtractions << rectangle if rectangle && boundary_rectangle?(rectangle, bounds)
          end
        end
        profile = trace_rectilinear_profile(bounds, additions, subtractions)
        notch = features.find { |feature| feature['type'] == 'drawer_top_notch' }
        notch ? round_drawer_top_notch_profile(profile, notch) : profile
      end

      def footprint_document(board, features, bounds = nil)
        stored = stored_board_profile(features)
        if stored
          document = ProfileComposer.compose(stored, board, features)
          notch = features.find { |feature| feature['type'] == 'drawer_top_notch' }
          return BoardProfile.from_points(round_drawer_top_notch_profile(BoardProfile.points(document), notch),
                                          'composed_drawer_notch') if notch

          return document
        end
        BoardProfile.from_points(footprint_profile(board, features, bounds), 'legacy_generated_profile')
      end

      # Geometry receives the stored profile through a transient feature marker.
      # This keeps the public rebuild signature compatible while making the real
      # profile the only geometry source for v3 boards.
      def stored_board_profile(features)
        marker = Array(features).find { |feature| feature['type'] == '__board_profile__' }
        marker && marker['profile']
      end

      # 顶部扣手的R角属于抽面真实外轮廓。SketchUp实体、生产预览和DXF均读取
      # 这一组顶点，不允许在导出端再画一套与模型不一致的装饰圆角。
      def round_drawer_top_notch_profile(profile, feature)
        radius = feature.fetch('radius', 0.0).to_f
        return profile.map(&:dup) if radius <= EPSILON_MM

        rectangle = normalize_rectangle(feature.fetch('rectangle'))
        x0 = rectangle['x0']; x1 = rectangle['x1']
        y0 = rectangle['y0']
        arcs = rounded_top_notch_arcs(feature)
        replacements = {
          normalized_point([x1, y0]) => arcs.fetch('right'),
          normalized_point([x0, y0]) => arcs.fetch('left')
        }
        rounded = []
        profile.each_with_index do |point, index|
          arc = replacements[normalized_point(point)]
          unless arc
            rounded << point.dup
            next
          end
          previous = profile[(index - 1) % profile.length]
          oriented = if point_distance_squared(previous, arc.first) <= point_distance_squared(previous, arc.last)
                       arc
                     else
                       arc.reverse
                     end
          oriented.each { |arc_point| rounded << arc_point unless rounded.last == arc_point }
        end
        rounded
      end

      def rounded_top_notch_arcs(feature)
        rectangle = normalize_rectangle(feature.fetch('rectangle'))
        radius = feature.fetch('radius', 0.0).to_f
        return { 'left' => [], 'right' => [] } if radius <= EPSILON_MM

        x0 = rectangle['x0']; x1 = rectangle['x1']; y0 = rectangle['y0']
        segments = 12
        {
          'right' => quarter_arc_points(x1 - radius, y0 + radius, radius, 0.0, -Math::PI / 2.0, segments),
          'left' => quarter_arc_points(x0 + radius, y0 + radius, radius, -Math::PI / 2.0, -Math::PI, segments)
        }
      end

      def quarter_arc_points(center_x, center_y, radius, start_angle, end_angle, segments)
        (0..segments).map do |index|
          angle = start_angle + (end_angle - start_angle) * index / segments.to_f
          [(center_x + radius * Math.cos(angle)).round(6),
           (center_y + radius * Math.sin(angle)).round(6)]
        end
      end

      def point_distance_squared(first, second)
        (first[0].to_f - second[0].to_f)**2 + (first[1].to_f - second[1].to_f)**2
      end

      def add_profile_prism(entities, profile, thickness, z0 = 0.0)
        if profile.is_a?(Hash) && profile['segments']
          face = add_profile_face(entities, profile, z0)
          raise ParameterError, '无法创建闭合板件真实轮廓' unless face
          face.reverse! if face.normal.z < 0
          face.pushpull(thickness.mm)
          return face
        end

        points = profile.map { |x, y| [x.mm, y.mm, z0.mm] }
        face = entities.add_face(points)
        raise ParameterError, '无法创建闭合板件净轮廓' unless face
        face.reverse! if face.normal.z < 0
        face.pushpull(thickness.mm)
        face
      end

      def add_profile_face(entities, profile, z0 = 0.0)
        document = BoardProfile.normalize(profile)
        edges = document['segments'].flat_map do |segment|
          if segment['kind'] == 'arc'
            center = Geom::Point3d.new(segment['center'][0].mm, segment['center'][1].mm, z0.mm)
            start_point = segment['start']
            start_angle = Math.atan2(start_point[1] - segment['center'][1],
                                     start_point[0] - segment['center'][0])
            entities.add_arc(
              center, Geom::Vector3d.new(1, 0, 0), Geom::Vector3d.new(0, 0, 1),
              segment['radius'].mm, start_angle, start_angle + segment['sweep'].to_f,
              segment['segments'].to_i
            )
          else
            [entities.add_line(point3d(segment['start'], z0), point3d(segment['end'], z0))]
          end
        end
        entities.add_face(edges.compact)
      end

      def point3d(point, z)
        Geom::Point3d.new(point[0].mm, point[1].mm, z.mm)
      end

      # 每块板只建立一次连续净轮廓。贯穿边界加工已进入二维轮廓，
      # 所有非贯穿加工在后续步骤中仅切削局部，不建立整板深度网格。
      def add_board_shell(entities, board, features, bounds)
        if features.any? { |feature| feature['type'] == 'dovetail_socket' && feature['allow_edge_socket'] }
          bottom, top = corner_dovetail_profiles(board, features, bounds)
          raise ParameterError, '顶角燕尾上下轮廓顶点不对应' unless bottom.length == top.length
          bottom_face = entities.add_face(bottom.map { |point| point3d(point, 0.0) })
          top_face = entities.add_face(top.map { |point| point3d(point, board['thickness'].to_f) })
          raise ParameterError, '无法建立顶角燕尾板面' unless bottom_face && top_face
          bottom.each_index do |index|
            following = (index + 1) % bottom.length
            points = [point3d(bottom[index], 0.0), point3d(bottom[following], 0.0),
                      point3d(top[following], board['thickness'].to_f),
                      point3d(top[index], board['thickness'].to_f)]
            raise ParameterError, '无法建立顶角燕尾侧壁' unless entities.add_face(points)
          end
          return
        end
        profile = footprint_document(board, features, bounds)
        add_profile_prism(entities, profile, board['thickness'])
        bevel = features.find { |feature| feature['type'] == 'drawer_bevel_45' }
        cut_drawer_bevel_wedge(entities, board, BoardProfile.points(profile), bounds, bevel) if bevel
      end

      def corner_dovetail_profiles(board, features, bounds)
        corner_sockets = features.select { |feature| feature['type'] == 'dovetail_socket' && feature['allow_edge_socket'] }
        raise ParameterError, '同板顶角燕尾槽加工面必须一致' unless corner_sockets.map { |feature| feature['surface'] }.uniq.length == 1
        expanded = features.map do |feature|
          next feature unless feature['type'] == 'dovetail_socket' && feature['allow_edge_socket']

          feature.merge('profiles' => Array(feature['profiles']).map do |profile|
            dovetail_depth_profile(profile, 0.0, feature).first
          end)
        end
        mouth = BoardProfile.points(footprint_document(board, features, bounds))
        base = BoardProfile.points(footprint_document(board, expanded, bounds))
        surface = corner_sockets.first['surface']
        surface == 'bottom' ? [mouth, base] : [base, mouth]
      end

      # 先建立完整抽面实体，再仅在上沿切除贯穿全宽的三角楔体。
      # 这样45度加工不再替换整块板的建模链路，也不会与最终外轮廓旁路冲突。
      def cut_drawer_bevel_wedge(entities, board, profile, bounds, feature)
        expected = [
          [bounds['x0'], bounds['y0']], [bounds['x1'], bounds['y0']],
          [bounds['x1'], bounds['y1']], [bounds['x0'], bounds['y1']]
        ]
        unless simplify_collinear(profile).sort == expected.sort
          raise ParameterError, '45度免拉手抽面外轮廓发生变化，无法安全建立斜切'
        end
        size = Core.positive(feature['size'], '45度免拉手切削尺寸')
        thickness = board['thickness'].to_f
        if size >= thickness - board['min_wall'].to_f + EPSILON_MM
          raise ParameterError, '45度免拉手切削过深，未保留最小板厚'
        end
        wedge = [
          [bounds['x0'], bounds['y1'] - size, 0.0],
          [bounds['x0'], bounds['y1'], 0.0],
          [bounds['x0'], bounds['y1'], size]
        ]
        points = wedge.map { |x, y, z| [x.mm, y.mm, z.mm] }
        edges = entities.add_edges(points + [points.first])
        face = Array(edges).flat_map(&:faces).uniq.find do |candidate|
          drawer_bevel_wedge_face?(candidate, wedge)
        end
        raise ParameterError, '无法在完整抽面上建立45度局部切削面' unless face
        face.reverse! if face.normal.x < 0
        face.pushpull((bounds['x1'] - bounds['x0']).mm)
        heal_drawer_bevel_cut_faces(entities, bounds, size)
        face
      end

      # SketchUp 2022 的 Face#pushpull 在三角切削面恰好贯穿到对侧时，
      # 会留下正确的两端五边面，却不会自动补回剩余底面与新生成的斜面。
      # 只补这两张局部切削边界面，避免再次建立整板特殊壳体。
      def heal_drawer_bevel_cut_faces(entities, bounds, size)
        x0 = bounds['x0']; x1 = bounds['x1']
        y0 = bounds['y0']; bevel_y = bounds['y1'] - size; y1 = bounds['y1']
        bottom = [
          [x0, y0, 0.0], [x0, bevel_y, 0.0],
          [x1, bevel_y, 0.0], [x1, y0, 0.0]
        ]
        slope = [
          [x0, bevel_y, 0.0], [x0, y1, size],
          [x1, y1, size], [x1, bevel_y, 0.0]
        ]
        faces = [bottom, slope].map do |polygon|
          entities.add_face(polygon.map { |x, y, z| [x.mm, y.mm, z.mm] })
        end
        raise ParameterError, '45度局部楔切后无法补齐闭合切削面' if faces.any?(&:nil?)
        faces
      end

      def drawer_bevel_wedge_face?(face, wedge)
        vertices = face.outer_loop.vertices
        return false unless vertices.length == wedge.length
        wedge.all? do |expected|
          vertices.any? do |vertex|
            point = vertex.position
            (point.x.to_mm - expected[0]).abs <= EPSILON_MM &&
              (point.y.to_mm - expected[1]).abs <= EPSILON_MM &&
              (point.z.to_mm - expected[2]).abs <= EPSILON_MM
          end
        end
      end

      def profile_additions(board, features)
        features.flat_map do |feature|
          case feature['type']
          when 'open_tenon', 'half_hidden_tenon', 'hidden_tenon'
            full_thickness_feature?(feature, board) ? manual_tenon_rectangles(board, feature) : []
          when 'paired_tenon'
            feature.fetch('boxes', []).filter_map do |box|
              box_rectangle(box) if full_thickness_box?(box, board)
            end
          else
            []
          end
        end
      end

      def through_boundary_subtractions(board, features, bounds)
        features.flat_map do |feature|
          rectangles = case feature['type']
                       when 'face_mortise'
                         through_feature?(feature, board) ? feature.fetch('rectangles', []) : []
                       when 'through_slot'
                         slot_rectangles(feature)
                       when 'drawer_top_notch'
                         feature['rectangle'] ? [feature['rectangle']] : []
                       else
                         []
                       end
          rectangles.select { |rectangle| boundary_rectangle?(rectangle, bounds) }
        end
      end

      def trimmed_board_bounds(board, features)
        bounds = { 'x0' => 0.0, 'x1' => board['length'], 'y0' => 0.0, 'y1' => board['width'] }
        features.select { |feature| feature['type'] == 'paired_tenon' }.each do |feature|
          case feature['side']
          when 'x_min' then bounds['x0'] = [bounds['x0'], feature['trim']].max
          when 'x_max' then bounds['x1'] = [bounds['x1'], feature['trim']].min
          when 'y_min' then bounds['y0'] = [bounds['y0'], feature['trim']].max
          when 'y_max' then bounds['y1'] = [bounds['y1'], feature['trim']].min
          end
        end
        raise ParameterError, '榫肩加工导致板件基体尺寸无效' if bounds['x1'] <= bounds['x0'] || bounds['y1'] <= bounds['y0']
        bounds
      end

      # 传统薄榫仅在榫头局部创建几何，不把 4/10/4 分层扩散到整块板。
      # 明榫和半暗榫仍通过整板厚二维轮廓一次拉伸。
      def add_box(entities, x0, y0, z0, x1, y1, z1)
        points = [[x0.mm, y0.mm, z0.mm], [x1.mm, y0.mm, z0.mm],
                  [x1.mm, y1.mm, z0.mm], [x0.mm, y1.mm, z0.mm]]
        face = entities.add_face(points)
        raise ParameterError, '无法创建传统暗榫局部轮廓' unless face
        face.reverse! if face.normal.z < 0
        face.pushpull((z1 - z0).mm)
        face
      end

      def add_tenons(entities, board, feature)
        return unless feature['type'] == 'hidden_tenon'
        return if full_thickness_feature?(feature, board)

        feature['centers'].each do |center|
          half = feature['actual_width'] / 2.0
          z0 = feature['z_offset']
          z1 = z0 + feature['z_height']
          case feature['side']
          when 'x_max'
            add_box(entities, board['length'], center - half, z0,
                    board['length'] + feature['projection'], center + half, z1)
          when 'x_min'
            add_box(entities, -feature['projection'], center - half, z0, 0.0, center + half, z1)
          when 'y_max'
            add_box(entities, center - half, board['width'], z0,
                    center + half, board['width'] + feature['projection'], z1)
          when 'y_min'
            add_box(entities, center - half, -feature['projection'], z0, center + half, 0.0, z1)
          end
        end
      end

      def add_paired_tenons(entities, board, feature)
        feature.fetch('boxes', []).each do |box|
          next if full_thickness_box?(box, board)
          add_box(entities, box['x0'], box['y0'], box['z0'], box['x1'], box['y1'], box['z1'])
        end
      end

      # Sliding tongues vary through thickness and therefore remain an explicit
      # closed shell. Classic tails are already in the continuous footprint.
      def add_dovetail_tails(entities, feature)
        add_sliding_dovetail_tail(entities, feature)
      end

      def add_sliding_dovetail_tail(entities, feature)
        axis = feature['side'].to_s.start_with?('x_') ? 0 : 1
        sign = feature['side'].to_s.end_with?('_max') ? 1.0 : -1.0
        near = feature['trim'].to_f
        far = near + sign * feature['depth'].to_f
        tail = feature.fetch('sliding_tail')
        u0 = tail.fetch('u0').to_f; u1 = tail.fetch('u1').to_f
        cross0 = sliding_dovetail_cross_section(axis, u0, near, far, tail)
        cross1 = sliding_dovetail_cross_section(axis, u1, near, far, tail)
        # The tongue and the board are one union. Split the existing board-side
        # face at the narrow root and remove only that interface; keeping it (or
        # adding a second root polygon) gives every root edge three faces.
        root_polygon = [cross0[0], cross1[0], cross1[3], cross0[3]]
        root_points = root_polygon.map { |point| Geom::Point3d.new(*point.map(&:mm)) }
        suggested_root_face = entities.add_face(root_points)
        root_face = find_spatial_face(entities, suggested_root_face, root_polygon)
        raise ParameterError, '无法定位滑动燕尾榫舌与板体的根部接口' unless root_face

        polygons = [cross0, cross1.reverse]
        # 0..2 are the two slopes and the far head. Index 3 is the root
        # interface and must stay open to the board volume.
        3.times do |index|
          polygons << [cross0[index], cross0[(index + 1) % 4],
                       cross1[(index + 1) % 4], cross1[index]]
        end
        faces = polygons.map do |polygon|
          entities.add_face(polygon.map { |point| Geom::Point3d.new(*point.map(&:mm)) })
        end
        raise ParameterError, '无法建立滑动燕尾榫舌显式闭合壳体' if faces.any?(&:nil?)
        # SketchUp can keep both the split board face and a coincident new face
        # at an x_min root; all exact interface faces must be removed.
        while (interface = find_spatial_face(entities, nil, root_polygon))
          interface.erase!
        end
      end

      def find_spatial_face(entities, suggested_face, polygon)
        candidates = [suggested_face]
        candidates.concat(entities.grep(Sketchup::Face)) if defined?(Sketchup::Face)
        candidates.compact.uniq.find do |face|
          next false if face.respond_to?(:valid?) && !face.valid?
          next false unless face.respond_to?(:vertices)

          positions = face.vertices.map(&:position)
          next false unless positions.length == polygon.length

          polygon.all? do |expected|
            positions.any? do |position|
              (position.x.to_mm - expected[0]).abs <= EPSILON_MM &&
                (position.y.to_mm - expected[1]).abs <= EPSILON_MM &&
                (position.z.to_mm - expected[2]).abs <= EPSILON_MM
            end
          end
        end
      end

      def sliding_dovetail_cross_section(axis, u, near, far, tail)
        values = [
          [near, tail['root_z0'].to_f], [far, tail['head_z0'].to_f],
          [far, tail['head_z1'].to_f], [near, tail['root_z1'].to_f]
        ]
        values.map do |coordinate, z|
          axis.zero? ? [coordinate, u, z] : [u, coordinate, z]
        end
      end

      def cut_dovetail_sockets(entities, board, feature)
        z = feature['surface'] == 'top' ? board['thickness'].to_f : 0.0
        Array(feature['profiles']).each do |profile|
          points = Array(profile).map { |point| [point[0].to_f, point[1].to_f] }
          raise ParameterError, '燕尾槽加工轮廓不足三条边' if points.length < 3

          if feature['joint_type'] == 'sliding_dovetail'
            cut_sliding_dovetail_socket(entities, points, z, feature, board)
          else
            cut_dovetail_void(entities, points, z, feature, board)
          end
        end
      end

      # A sliding dovetail is machined from its declared open feed end. Build
      # the real trapezoidal end section on the receiver side face and push it
      # into the solid once; this lets SketchUp perform a true subtractive cut
      # instead of layering a boundary cavity over the existing shell.
      def cut_sliding_dovetail_socket(entities, surface_profile, surface_z, feature, board)
        section, feed_axis, feed_boundary, feed_length = sliding_dovetail_socket_section(
          surface_profile, surface_z, feature, board
        )
        points = section.map { |point| Geom::Point3d.new(*point.map(&:mm)) }
        suggested_face = entities.add_face(points)
        face = find_spatial_face(entities, suggested_face, section)
        raise ParameterError, '无法在滑动燕尾进料端建立梯形切削截面' unless face

        expected_normal = feed_boundary <= EPSILON_MM ? -1.0 : 1.0
        actual_normal = feed_axis.zero? ? face.normal.x : face.normal.y
        face.reverse! if actual_normal * expected_normal < 0
        face.pushpull(-feed_length.mm)
      end

      def sliding_dovetail_socket_section(surface_profile, surface_z, feature, board)
        depth_profile, depth_z = dovetail_depth_profile(surface_profile, surface_z, feature)
        undercut_axis = feature.fetch('undercut_axis', 0).to_i
        feed_axis = 1 - undercut_axis
        feed_limit = feed_axis.zero? ? board['length'].to_f : board['width'].to_f
        direction = feature.fetch('assembly_direction', 'positive').to_s
        raise ParameterError, '滑动燕尾必须明确指定单侧进料端' unless %w[positive negative].include?(direction)
        feed_boundary = direction == 'negative' ? 0.0 : feed_limit
        surface_feed_values = surface_profile.map { |point| point[feed_axis].to_f }
        minimum, maximum = surface_feed_values.minmax
        if direction == 'negative'
          raise ParameterError, '滑动燕尾反向进料端没有开到卯板边界' unless minimum.abs <= EPSILON_MM
          feed_length = maximum
        else
          raise ParameterError, '滑动燕尾正向进料端没有开到卯板边界' unless (maximum - feed_limit).abs <= EPSILON_MM
          feed_length = feed_limit - minimum
        end
        raise ParameterError, '滑动燕尾进料长度无效' unless feed_length > EPSILON_MM

        surface_cross = surface_profile.select { |point| (point[feed_axis] - feed_boundary).abs <= EPSILON_MM }
        depth_cross = depth_profile.select { |point| (point[feed_axis] - feed_boundary).abs <= EPSILON_MM }
        raise ParameterError, '滑动燕尾进料端截面不完整' unless surface_cross.length == 2 && depth_cross.length == 2

        surface_values = surface_cross.map { |point| point[undercut_axis].to_f }.minmax
        depth_values = depth_cross.map { |point| point[undercut_axis].to_f }.minmax
        pairs = [
          [surface_values[0], surface_z], [surface_values[1], surface_z],
          [depth_values[1], depth_z], [depth_values[0], depth_z]
        ]
        section = pairs.map do |coordinate, z|
          feed_axis.zero? ? [feed_boundary, coordinate, z] : [coordinate, feed_boundary, z]
        end
        [section, feed_axis, feed_boundary, feed_length]
      end

      # Every dovetail socket has a narrow surface mouth and a wider profile at
      # machining depth. Build that cavity explicitly; it is not a normal pocket
      # and never inherits rectangular-pocket dogbones.
      def cut_dovetail_void(entities, top_profile, surface_z, feature, board)
        bottom_profile, bottom_z = dovetail_depth_profile(top_profile, surface_z, feature)
        suggested_top_face = entities.add_face(top_profile.map { |point| point3d(point, surface_z) })
        top_face = find_contour_face(entities, suggested_top_face, top_profile, surface_z)
        raise ParameterError, '无法建立燕尾槽顶口' unless top_face
        suggested_bottom_face = entities.add_face(bottom_profile.map { |point| point3d(point, bottom_z) })
        bottom_face = find_contour_face(entities, suggested_bottom_face, bottom_profile, bottom_z)
        raise ParameterError, '无法建立燕尾槽底部欠切轮廓' unless bottom_face
        top_profile.each_index do |index|
          polygon = [top_profile[index], top_profile[(index + 1) % top_profile.length],
                     bottom_profile[(index + 1) % bottom_profile.length], bottom_profile[index]]
          points = [point3d(polygon[0], surface_z), point3d(polygon[1], surface_z),
                    point3d(polygon[2], bottom_z), point3d(polygon[3], bottom_z)]
          raise ParameterError, '燕尾槽侧壁无法闭合' unless entities.add_face(points)
        end
        top_face.erase! if top_face.valid?
        if through_feature?(feature, board) && bottom_face.valid?
          bottom_face.erase!
        end
      end

      # Keep the machining mouth and the undercut profile in one deterministic
      # calculation. Geometry construction and later surface-edge protection must
      # consume the same profiles; otherwise cleanup can erase a real dovetail
      # boundary or protect a theoretical rectangle that was never machined.
      def dovetail_depth_profile(surface_profile, surface_z, feature)
        direction = feature['surface'] == 'top' ? -1.0 : 1.0
        depth = feature['depth'].to_f
        depth_z = surface_z + direction * depth
        axis = feature.fetch('undercut_axis', 0).to_i
        delta = depth * Math.tan(feature['flank_angle'].to_f * Math::PI / 180.0)
        center = surface_profile.sum { |point| point[axis] } / surface_profile.length.to_f
        profile = surface_profile.map do |point|
          value = point.dup
          value[axis] += point[axis] < center ? -delta : delta
          value
        end
        [profile, depth_z]
      end

      def cut_slots(entities, board, f, bounds)
        slot_rectangles(f).each do |raw_rectangle|
          rectangle = clip_rectangle(raw_rectangle, bounds)
          next if boundary_cut_in_profile?(f, board, rectangle, bounds)
          x0 = rectangle['x0']
          x1 = rectangle['x1']
          y0 = rectangle['y0']
          y1 = rectangle['y1']
          points = [[x0.mm, y0.mm, board['thickness'].mm], [x1.mm, y0.mm, board['thickness'].mm],
                    [x1.mm, y1.mm, board['thickness'].mm], [x0.mm, y1.mm, board['thickness'].mm]]
          suggested_face = entities.add_face(points)
          face = find_rectangle_face(entities, suggested_face, rectangle, board['thickness'])
          raise ParameterError, '槽轮廓未能定位到正确的矩形小面' unless face
          face.reverse! if face.normal.z < 0
          face.pushpull(-f['depth'].mm)
        end
      end

      def cut_face_mortises(entities, board, feature, bounds, seen = {})
        z = feature['surface'] == 'top' ? board['thickness'] : 0.0
        feature['rectangles'].each do |raw_rectangle|
          rectangle = clip_rectangle(raw_rectangle, bounds)
          key = mortise_cut_key(feature, rectangle, board)
          next if seen[key]
          seen[key] = true
          next if boundary_cut_in_profile?(feature, board, rectangle, bounds)
          points = [[rectangle['x0'].mm, rectangle['y0'].mm, z.mm],
                    [rectangle['x1'].mm, rectangle['y0'].mm, z.mm],
                    [rectangle['x1'].mm, rectangle['y1'].mm, z.mm],
                    [rectangle['x0'].mm, rectangle['y1'].mm, z.mm]]
          suggested_face = entities.add_face(points)
          face = find_rectangle_face(entities, suggested_face, rectangle, z)
          raise ParameterError, '卯孔轮廓未能定位到正确的矩形小面' unless face
          # 统一为局部 +Z 法线，再明确指定进入板内的方向：顶面向 -Z、底面向 +Z。
          # 避免 SketchUp 2022 在底面共面分割时只留下轮廓而没有形成盲卯实体切口。
          face.reverse! if face.normal.z < 0
          face.pushpull(mortise_pushpull_distance(feature['surface'], feature['depth']).mm)
        end
      end

      # Multiple manual/link-generated mortise rectangles may overlap or touch.
      # Cutting them one by one creates protected internal seams and, at partial
      # overlaps, small triangular/coplanar remnants. Geometry owns machining
      # regions, so canonicalize every same-surface/same-depth component first
      # and push/pull its union contour exactly once.
      def face_mortise_regions(features, board, bounds)
        entries = Array(features).select { |feature| feature['type'] == 'face_mortise' }.flat_map do |feature|
          through = through_feature?(feature, board)
          surface = through ? 'both_surfaces' : feature.fetch('surface', 'top').to_s
          depth = through ? board['thickness'].to_f : feature['depth'].to_f
          Array(feature['rectangles']).filter_map do |raw_rectangle|
            rectangle = clip_rectangle(raw_rectangle, bounds)
            next if through && boundary_rectangle?(rectangle, bounds)

            {
              'rectangle' => rectangle, 'surface' => surface, 'depth' => depth,
              'through' => through, 'feature_uuid' => feature['uuid'],
              'feature_type' => feature['type']
            }
          end
        end
        entries.group_by { |entry| [entry['surface'], entry['depth'].round(6), entry['through']] }.flat_map do |key, grouped|
          connected_rectangle_components(grouped).flat_map do |component|
            union_rectangle_profiles(component.map { |entry| entry['rectangle'] }).map do |profile|
              {
                'surface' => key[0], 'depth' => key[1], 'through' => key[2],
                'profile' => profile,
                'feature_uuids' => component.map { |entry| entry['feature_uuid'] }.compact.uniq,
                'source_rectangle_count' => component.length
              }
            end
          end
        end
      end

      def connected_rectangle_components(entries)
        pending = entries.dup
        components = []
        until pending.empty?
          component = [pending.shift]
          loop do
            joined, remaining = pending.partition do |candidate|
              component.any? do |member|
                rectangles_connected?(member['rectangle'], candidate['rectangle'])
              end
            end
            pending = remaining
            break if joined.empty?

            component.concat(joined)
          end
          components << component
        end
        components
      end

      def rectangles_connected?(first, second)
        overlap_x = [first['x1'], second['x1']].min - [first['x0'], second['x0']].max
        overlap_y = [first['y1'], second['y1']].min - [first['y0'], second['y0']].max
        (overlap_x > EPSILON_MM && overlap_y >= -EPSILON_MM) ||
          (overlap_y > EPSILON_MM && overlap_x >= -EPSILON_MM)
      end

      def union_rectangle_profiles(rectangles)
        xs = rectangles.flat_map { |rectangle| [rectangle['x0'], rectangle['x1']] }.uniq.sort
        ys = rectangles.flat_map { |rectangle| [rectangle['y0'], rectangle['y1']] }.uniq.sort
        filled = {}
        (0...(xs.length - 1)).each do |xi|
          (0...(ys.length - 1)).each do |yi|
            x = (xs[xi] + xs[xi + 1]) / 2.0
            y = (ys[yi] + ys[yi + 1]) / 2.0
            filled[[xi, yi]] = true if rectangles.any? { |rectangle| inside_rectangle?(x, y, rectangle) }
          end
        end
        edges = []
        filled.each_key do |xi, yi|
          x0 = xs[xi]; x1 = xs[xi + 1]; y0 = ys[yi]; y1 = ys[yi + 1]
          edges << [[x0, y0], [x1, y0]] unless filled[[xi, yi - 1]]
          edges << [[x1, y0], [x1, y1]] unless filled[[xi + 1, yi]]
          edges << [[x1, y1], [x0, y1]] unless filled[[xi, yi + 1]]
          edges << [[x0, y1], [x0, y0]] unless filled[[xi - 1, yi]]
        end
        stitch_boundary_loops(edges).map { |loop| simplify_collinear(loop) }
      end

      def cut_face_mortise_regions(entities, board, features, bounds)
        face_mortise_regions(features, board, bounds).each do |region|
          surface = region['surface'] == 'bottom' ? 'bottom' : 'top'
          z = surface == 'top' ? board['thickness'].to_f : 0.0
          contour = region['profile']
          points = contour.map { |x, y| [x.mm, y.mm, z.mm] }
          suggested_face = entities.add_face(points)
          face = find_contour_face(entities, suggested_face, contour, z)
          raise ParameterError, '组合卯位并集轮廓未能定位到正确的小面' unless face

          face.reverse! if face.normal.z < 0
          face.pushpull(mortise_pushpull_distance(surface, region['depth']).mm)
          erase_boundary_mortise_closure_faces(
            entities, contour, bounds, surface, region['depth'], board['thickness']
          )
          erase_residual_mortise_mouth_faces(entities, contour, z)
        end
      end

      # SketchUp push/pull can create a second coplanar rectangle on the outer
      # side of a blind pocket when its mouth touches the board perimeter. The
      # real outer side face is already split around that opening, so the new
      # rectangle closes the opening and leaves coincident, non-manifold edges.
      # Remove only faces whose complete loop equals the exact perimeter-mouth
      # rectangle and whose Z range equals this one pocket depth. Interior
      # pocket walls, floors and all unrelated outer faces cannot match.
      def erase_boundary_mortise_closure_faces(entities, contour, bounds, surface, depth, thickness)
        z0, z1 = if surface.to_s == 'bottom'
                   [0.0, depth.to_f]
                 else
                   [thickness.to_f - depth.to_f, thickness.to_f]
                 end
        boundary_mortise_opening_rectangles(contour, bounds, z0, z1).sum do |opening|
          matches = entities.grep(Sketchup::Face).select do |face|
            canonical_boundary_face_rectangle(face, opening['axis']) == opening['points']
          end
          matches.each(&:erase!)
          erase_empty_boundary_edges(entities, opening)
          matches.length
        end
      end

      def boundary_mortise_opening_rectangles(contour, bounds, z0, z1)
        points = Array(contour).map { |point| normalized_point(point) }
        points.each_with_index.filter_map do |point, index|
          following = points[(index + 1) % points.length]
          if (point[0] - following[0]).abs <= EPSILON_MM
            x = point[0]
            next unless (x - bounds['x0'].to_f).abs <= EPSILON_MM ||
                        (x - bounds['x1'].to_f).abs <= EPSILON_MM

            y0, y1 = [point[1], following[1]].minmax
            next if y1 - y0 <= EPSILON_MM

            boundary_opening_rectangle('x', x, y0, y1, z0, z1)
          elsif (point[1] - following[1]).abs <= EPSILON_MM
            y = point[1]
            next unless (y - bounds['y0'].to_f).abs <= EPSILON_MM ||
                        (y - bounds['y1'].to_f).abs <= EPSILON_MM

            x0, x1 = [point[0], following[0]].minmax
            next if x1 - x0 <= EPSILON_MM

            boundary_opening_rectangle('y', y, x0, x1, z0, z1)
          end
        end
      end

      def boundary_opening_rectangle(axis, plane, along0, along1, z0, z1)
        points = if axis == 'x'
                   [[plane, along0, z0], [plane, along0, z1],
                    [plane, along1, z0], [plane, along1, z1]]
                 else
                   [[along0, plane, z0], [along0, plane, z1],
                    [along1, plane, z0], [along1, plane, z1]]
                 end
        { 'axis' => axis, 'plane' => plane, 'along0' => along0, 'along1' => along1,
          'z0' => z0, 'z1' => z1, 'points' => points.map { |item| canonical_xyz(item) }.sort }
      end

      def canonical_boundary_face_rectangle(face, axis)
        positions = face.vertices.map(&:position)
        return nil unless positions.length == 4

        values = positions.map { |point| [point.x.to_mm, point.y.to_mm, point.z.to_mm] }
        plane_values = values.map { |value| axis == 'x' ? value[0] : value[1] }
        return nil if plane_values.max - plane_values.min > EPSILON_MM

        values.map { |value| canonical_xyz(value) }.sort
      end

      def canonical_xyz(values)
        Array(values).map { |value| (value.to_f / EPSILON_MM).round * EPSILON_MM }
      end

      def erase_empty_boundary_edges(entities, opening)
        entities.grep(Sketchup::Edge).each do |edge|
          next unless edge.valid? && edge.faces.empty?

          points = [edge.start.position, edge.end.position].map do |point|
            [point.x.to_mm, point.y.to_mm, point.z.to_mm]
          end
          next unless points.all? { |point| boundary_point_inside_opening?(point, opening) }

          edge.erase!
        end
      end

      def boundary_point_inside_opening?(point, opening)
        plane_value = opening['axis'] == 'x' ? point[0] : point[1]
        along_value = opening['axis'] == 'x' ? point[1] : point[0]
        (plane_value - opening['plane']).abs <= EPSILON_MM &&
          along_value >= opening['along0'] - EPSILON_MM &&
          along_value <= opening['along1'] + EPSILON_MM &&
          point[2] >= opening['z0'] - EPSILON_MM && point[2] <= opening['z1'] + EPSILON_MM
      end

      # SketchUp can leave a coplanar cap at the original mouth when a blind
      # pocket touches the board perimeter. The physical floor and side walls
      # are present, but that cap closes the opening and makes the result a
      # non-authoritative machining solid. Remove only faces whose complete
      # local loop equals the just-cut mortise contour at the original surface;
      # surrounding board faces and the intermediate pocket floor cannot match.
      def erase_residual_mortise_mouth_faces(entities, contour, z)
        faces = residual_mortise_mouth_faces(entities, contour, z)
        faces.each(&:erase!)
        faces.length
      end

      def residual_mortise_mouth_faces(entities, contour, z)
        target = canonical_mortise_contour(contour)
        candidates = defined?(Sketchup::Face) ? entities.grep(Sketchup::Face) : []
        candidates.select do |candidate|
          candidate.valid? && canonical_face_contour(candidate, z) == target
        end
      end

      def canonical_face_contour(face, z)
        return nil unless face.respond_to?(:vertices)

        positions = face.vertices.map(&:position)
        return nil unless positions.length >= 4
        return nil unless positions.all? { |position| (position.z.to_mm - z.to_f).abs <= EPSILON_MM }

        canonical_mortise_contour(positions.map { |position| [position.x.to_mm, position.y.to_mm] })
      rescue ParameterError
        nil
      end

      def canonical_mortise_contour(contour)
        simplify_collinear(Array(contour).map { |point| normalized_point(point) }).sort
      end

      def mortise_pushpull_distance(surface, depth)
        amount = depth.to_f
        surface.to_s == 'top' ? -amount : amount
      end

      def cut_panel_cutouts(entities, board, feature)
        z = board['thickness'].to_f
        PanelPattern.contours(feature).each do |contour|
          points = contour.map { |x, y| Geom::Point3d.new(x.mm, y.mm, z.mm) }
          suggested_face = entities.add_face(points)
          face = find_contour_face(entities, suggested_face, contour, z)
          raise ParameterError, '洞洞开孔轮廓未能定位到正确的小面' unless face

          face.reverse! if face.normal.z < 0
          face.pushpull(-board['thickness'].to_f.mm)
        end
      end

      def find_contour_face(entities, suggested_face, contour, z)
        candidates = [suggested_face]
        candidates.concat(entities.grep(Sketchup::Face)) if defined?(Sketchup::Face)
        candidates.compact.uniq.find { |face| contour_face?(face, contour, z) }
      end

      def contour_face?(face, contour, z)
        return false if face.respond_to?(:valid?) && !face.valid?
        return false unless face.respond_to?(:vertices)

        positions = face.vertices.map(&:position)
        return false if positions.length < 4
        return false unless positions.all? { |position| (position.z.to_mm - z.to_f).abs <= EPSILON_MM }

        xs = positions.map { |position| position.x.to_mm }
        ys = positions.map { |position| position.y.to_mm }
        contour_xs = contour.map(&:first)
        contour_ys = contour.map(&:last)
        (xs.min - contour_xs.min).abs <= EPSILON_MM &&
          (xs.max - contour_xs.max).abs <= EPSILON_MM &&
          (ys.min - contour_ys.min).abs <= EPSILON_MM &&
          (ys.max - contour_ys.max).abs <= EPSILON_MM
      end

      # Entities#add_face 在矩形贴住板边时可能返回周围的大面，而不是刚形成的
      # 矩形小面。必须按局部坐标边界重新定位目标，否则 pushpull 会只削掉一段板面。
      def find_rectangle_face(entities, suggested_face, rectangle, z)
        candidates = [suggested_face]
        candidates.concat(entities.grep(Sketchup::Face)) if defined?(Sketchup::Face)
        candidates.compact.uniq.find do |face|
          rectangle_face?(face, rectangle, z)
        end
      end

      def rectangle_face?(face, rectangle, z)
        return false if face.respond_to?(:valid?) && !face.valid?
        return false unless face.respond_to?(:vertices)

        positions = face.vertices.map(&:position)
        return false if positions.length < 4
        coordinates = positions.map { |position| [position.x.to_mm, position.y.to_mm, position.z.to_mm] }
        return false unless coordinates.all? { |_x, _y, point_z| (point_z - z.to_f).abs <= EPSILON_MM }

        xs = coordinates.map(&:first)
        ys = coordinates.map { |coordinate| coordinate[1] }
        (xs.min - rectangle['x0'].to_f).abs <= EPSILON_MM &&
          (xs.max - rectangle['x1'].to_f).abs <= EPSILON_MM &&
          (ys.min - rectangle['y0'].to_f).abs <= EPSILON_MM &&
          (ys.max - rectangle['y1'].to_f).abs <= EPSILON_MM
      end

      def boundary_cut_in_profile?(feature, board, rectangle, bounds)
        boundary_rectangle?(rectangle, bounds) && through_feature?(feature, board)
      end

      def clip_rectangle(rectangle, bounds)
        clipped = {
          'x0' => [rectangle['x0'].to_f, bounds['x0'].to_f].max,
          'x1' => [rectangle['x1'].to_f, bounds['x1'].to_f].min,
          'y0' => [rectangle['y0'].to_f, bounds['y0'].to_f].max,
          'y1' => [rectangle['y1'].to_f, bounds['y1'].to_f].min
        }
        if clipped['x1'] - clipped['x0'] <= EPSILON_MM || clipped['y1'] - clipped['y0'] <= EPSILON_MM
          raise ParameterError, '加工矩形裁剪后没有有效面积'
        end
        normalize_rectangle(clipped)
      end

      def mortise_cut_key(feature, rectangle, board)
        through = through_feature?(feature, board)
        [through ? 'both_surfaces' : feature['surface'],
         through ? 'through' : feature['depth'].to_f.round(4),
         rectangle['x0'].to_f.round(4), rectangle['x1'].to_f.round(4),
         rectangle['y0'].to_f.round(4), rectangle['y1'].to_f.round(4)]
      end

      def manual_tenon_rectangles(board, feature)
        outer = feature['edge_outer']
        feature['centers'].map do |center|
          half = feature['actual_width'] / 2.0
          case feature['side']
          when 'x_max'
            x = outer.nil? ? board['length'].to_f : outer.to_f
            { 'x0' => x, 'x1' => x + feature['projection'],
              'y0' => center - half, 'y1' => center + half }
          when 'x_min'
            x = outer.nil? ? 0.0 : outer.to_f
            { 'x0' => x - feature['projection'], 'x1' => x,
              'y0' => center - half, 'y1' => center + half }
          when 'y_max'
            y = outer.nil? ? board['width'].to_f : outer.to_f
            { 'x0' => center - half, 'x1' => center + half,
              'y0' => y, 'y1' => y + feature['projection'] }
          when 'y_min'
            y = outer.nil? ? 0.0 : outer.to_f
            { 'x0' => center - half, 'x1' => center + half,
              'y0' => y - feature['projection'], 'y1' => y }
          end
        end.compact
      end

      def slot_rectangles(feature)
        x0 = feature['x'] - feature['length'] / 2.0
        x1 = feature['x'] + feature['length'] / 2.0
        feature['centers'].map do |center|
          half = feature['actual_width'] / 2.0
          { 'x0' => x0, 'x1' => x1, 'y0' => center - half, 'y1' => center + half }
        end
      end

      def box_rectangle(box)
        { 'x0' => box['x0'], 'x1' => box['x1'], 'y0' => box['y0'], 'y1' => box['y1'] }
      end

      def full_thickness_box?(box, board)
        box.fetch('z0', 0.0).to_f <= EPSILON_MM &&
          box.fetch('z1', board['thickness']).to_f >= board['thickness'] - EPSILON_MM
      end

      def full_thickness_feature?(feature, board)
        feature.fetch('z_offset', 0.0).to_f <= EPSILON_MM &&
          feature.fetch('z_height', board['thickness']).to_f >= board['thickness'] - EPSILON_MM
      end

      def through_feature?(feature, board)
        feature['joint_type'] == 'open' || feature['depth'].to_f >= board['thickness'] - EPSILON_MM
      end

      def boundary_rectangle?(rectangle, bounds)
        !boundary_sides(rectangle, bounds).empty?
      end

      # Returns the board edges through which a rectangular machining feature
      # is open. Production export uses the same classification for profile
      # compilation, allowance snapping and dogbone suppression so an open slot
      # cannot drift away from the board edge between stages.
      def boundary_sides(rectangle, bounds)
        normalized = normalize_rectangle(rectangle)
        sides = []
        sides << 'x0' if normalized['x0'] <= bounds['x0'].to_f + EPSILON_MM
        sides << 'x1' if normalized['x1'] >= bounds['x1'].to_f - EPSILON_MM
        sides << 'y0' if normalized['y0'] <= bounds['y0'].to_f + EPSILON_MM
        sides << 'y1' if normalized['y1'] >= bounds['y1'].to_f - EPSILON_MM
        sides
      end

      def trace_rectilinear_profile(bounds, additions, subtractions)
        RectilinearRegion.trace(bounds, additions, subtractions)
      end

      # Compatibility facades for production processors that operate on the
      # same material-region predicates. The implementation remains owned by
      # RectilinearRegion; callers do not keep a second geometry algorithm.
      def inside_rectangle?(x, y, rectangle)
        RectilinearRegion.inside_rectangle?(x, y, normalize_rectangle(rectangle))
      end

      def polygon_area(points)
        RectilinearRegion.polygon_area(points)
      end

      def stitch_boundary_loops(edges)
        RectilinearRegion.stitch_boundary_loops(edges)
      end

      def normalize_rectangle(rectangle)
        {
          'x0' => rectangle['x0'].to_f.round(6), 'x1' => rectangle['x1'].to_f.round(6),
          'y0' => rectangle['y0'].to_f.round(6), 'y1' => rectangle['y1'].to_f.round(6)
        }
      end

      def normalized_point(point)
        [point[0].to_f.round(6), point[1].to_f.round(6)]
      end

      def simplify_collinear(points)
        result = points.dup
        loop do
          reduced = result.each_with_index.reject do |point, index|
            previous = result[(index - 1) % result.length]
            following = result[(index + 1) % result.length]
            ((point[0] - previous[0]) * (following[1] - point[1]) -
              (point[1] - previous[1]) * (following[0] - point[0])).abs <= EPSILON_MM
          end.map(&:first)
          break if reduced.length == result.length
          result = reduced
        end
        raise ParameterError, '净轮廓计算失败：有效顶点不足' if result.length < 4
        result
      end

      # SketchUp 会把左右两个同高卯口之间自动补成贯穿板面的共线分割边。
      # 这类边可能只属于一个带开口的面，不能只依赖“两面共边”判断。
      # 先由参数数据建立必须保留的外轮廓与卯口边，再删除板面上的其他线。
      def erase_unwanted_surface_seams(entities, board, features, bounds)
        protected = protected_surface_segments(board, features, bounds)
        loop do
          removed = false
          entities.grep(Sketchup::Edge).dup.each do |edge|
            next unless edge.valid?
            segment, surface = planar_surface_segment(edge, board['thickness'])
            next unless segment && surface
            next if protected.any? { |candidate| segment_covered?(segment, candidate, surface) }
            next unless edge.faces.any? { |face| face.normal.z.abs > 0.9999 }

            begin
              edge.erase!
              removed = true
            rescue StandardError => error
              raise ParameterError, "板面存在无法合并的非加工分割边：#{error.message}"
            end
          end
          break unless removed
        end
      end

      def protected_surface_segments(board, features, bounds)
        if features.any? { |feature| feature['type'] == 'dovetail_socket' && feature['allow_edge_socket'] }
          bottom, top = corner_dovetail_profiles(board, features, bounds)
          segments = polygon_segments(bottom).map { |segment| segment.merge('surface' => 'bottom') } +
                     polygon_segments(top).map { |segment| segment.merge('surface' => 'top') }
        else
          profile = footprint_profile(board, features, bounds)
          segments = polygon_segments(profile).flat_map do |segment|
            [segment.merge('surface' => 'top'), segment.merge('surface' => 'bottom')]
          end
        end
        face_mortise_regions(features, board, bounds).each do |region|
          surfaces = region['through'] ? %w[top bottom] : [region['surface']]
          polygon_segments(region['profile']).each do |segment|
            surfaces.each { |surface| segments << segment.merge('surface' => surface) }
          end
        end
        features.each do |feature|
          if feature['type'] == 'dovetail_socket'
            next if feature['allow_edge_socket']
            mouth_surface = feature.fetch('surface', 'top')
            Array(feature['profiles']).each do |raw_profile|
              mouth_profile = Array(raw_profile).map { |point| [point[0].to_f, point[1].to_f] }
              polygon_segments(mouth_profile).each do |segment|
                segments << segment.merge('surface' => mouth_surface)
              end
              next unless through_feature?(feature, board)

              surface_z = mouth_surface == 'top' ? board['thickness'].to_f : 0.0
              depth_profile, = dovetail_depth_profile(mouth_profile, surface_z, feature)
              opposite_surface = mouth_surface == 'top' ? 'bottom' : 'top'
              polygon_segments(depth_profile).each do |segment|
                segments << segment.merge('surface' => opposite_surface)
              end
            end
            next
          end
          if feature['type'] == 'panel_cutout'
            PanelPattern.contours(feature).each do |contour|
              polygon_segments(contour).each do |segment|
                %w[top bottom].each { |surface| segments << segment.merge('surface' => surface) }
              end
            end
            next
          end
          if feature['type'] == 'drawer_bevel_45'
            bevel_y = bounds['y1'] - feature['size'].to_f
            segments << normalized_segment(
              bounds['x0'], bevel_y, bounds['x1'], bevel_y
            ).merge('surface' => 'bottom')
            next
          end
          rectangles = case feature['type']
                       when 'face_mortise' then []
                       when 'through_slot', 'blind_slot', 'stopped_slot' then slot_rectangles(feature)
                       when 'manual_interlocking_slot' then [feature.fetch('rectangle')]
                       else []
                       end
          next if rectangles.empty?

          surfaces = if feature['type'] == 'face_mortise'
                       through_feature?(feature, board) ? %w[top bottom] : [feature.fetch('surface', 'top')]
                     else
                       through_feature?(feature, board) ? %w[top bottom] : ['top']
                     end
          rectangles.each do |rectangle|
            clipped = clip_rectangle(rectangle, bounds)
            rectangle_segments(clipped).each do |segment|
              surfaces.each { |surface| segments << segment.merge('surface' => surface) }
            end
          end
        end
        segments
      end

      def polygon_segments(points)
        points.each_with_index.map do |point, index|
          following = points[(index + 1) % points.length]
          normalized_segment(point[0], point[1], following[0], following[1])
        end
      end

      def rectangle_segments(rectangle)
        x0, x1 = rectangle['x0'], rectangle['x1']
        y0, y1 = rectangle['y0'], rectangle['y1']
        [normalized_segment(x0, y0, x1, y0), normalized_segment(x1, y0, x1, y1),
         normalized_segment(x1, y1, x0, y1), normalized_segment(x0, y1, x0, y0)]
      end

      def normalized_segment(x0, y0, x1, y1)
        { 'x0' => x0.to_f.round(6), 'y0' => y0.to_f.round(6),
          'x1' => x1.to_f.round(6), 'y1' => y1.to_f.round(6) }
      end

      def planar_surface_segment(edge, thickness)
        start_position = edge.start.position
        end_position = edge.end.position
        z0 = start_position.z.to_mm
        z1 = end_position.z.to_mm
        return [nil, nil] if (z0 - z1).abs > EPSILON_MM

        surface = if z0.abs <= EPSILON_MM
                    'bottom'
                  elsif (z0 - thickness.to_f).abs <= EPSILON_MM
                    'top'
                  end
        return [nil, nil] unless surface

        [normalized_segment(start_position.x.to_mm, start_position.y.to_mm,
                            end_position.x.to_mm, end_position.y.to_mm), surface]
      end

      def segment_covered?(segment, candidate, surface)
        return false unless candidate['surface'] == surface

        if (segment['y0'] - segment['y1']).abs <= EPSILON_MM &&
           (candidate['y0'] - candidate['y1']).abs <= EPSILON_MM
          return false unless (segment['y0'] - candidate['y0']).abs <= EPSILON_MM
          interval_covered?(segment['x0'], segment['x1'], candidate['x0'], candidate['x1'])
        elsif (segment['x0'] - segment['x1']).abs <= EPSILON_MM &&
              (candidate['x0'] - candidate['x1']).abs <= EPSILON_MM
          return false unless (segment['x0'] - candidate['x0']).abs <= EPSILON_MM
          interval_covered?(segment['y0'], segment['y1'], candidate['y0'], candidate['y1'])
        else
          same_segment?(segment, candidate)
        end
      end

      def interval_covered?(value0, value1, bound0, bound1)
        low, high = [value0.to_f, value1.to_f].minmax
        bound_low, bound_high = [bound0.to_f, bound1.to_f].minmax
        low >= bound_low - EPSILON_MM && high <= bound_high + EPSILON_MM
      end

      def same_segment?(first, second)
        direct = (first['x0'] - second['x0']).abs <= EPSILON_MM &&
          (first['y0'] - second['y0']).abs <= EPSILON_MM &&
          (first['x1'] - second['x1']).abs <= EPSILON_MM &&
          (first['y1'] - second['y1']).abs <= EPSILON_MM
        reverse = (first['x0'] - second['x1']).abs <= EPSILON_MM &&
          (first['y0'] - second['y1']).abs <= EPSILON_MM &&
          (first['x1'] - second['x0']).abs <= EPSILON_MM &&
          (first['y1'] - second['y0']).abs <= EPSILON_MM
        direct || reverse
      end

      # 删除其余真正由两个或多个共面面片产生的普通分割边。
      def erase_coplanar_seams(entities)
        loop do
          removed = false
          entities.grep(Sketchup::Edge).dup.each do |edge|
            next unless edge.valid?
            faces = edge.faces
            next if faces.length < 2
            pairs = faces.combination(2).select do |first, second|
              first.normal.cross(second.normal).length < 0.00001
            end
            next if pairs.empty?

            # 两面共边是普通外壳网格分割；三面或四面共边可能来自旧模型实体交界。
            # 多面共边只在存在共面立面时合并，避免删掉水平盲卯底边。
            mergeable = faces.length == 2 ||
              pairs.any? { |first, _second| first.normal.z.abs < 0.0001 }
            next unless mergeable
            begin
              edge.erase!
              removed = true
            rescue StandardError => error
              # 不允许用隐藏或柔化来遮盖错误实体；交由上层事务完整回滚。
              raise ParameterError, "板件存在无法合并的共面分割边：#{error.message}"
            end
          end
          break unless removed
        end
      end
    end
  end
end
