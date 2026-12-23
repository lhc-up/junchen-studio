# frozen_string_literal: true

require_relative 'geometry' unless defined?(OceanBoard::Joinery::Geometry)
require_relative 'panel_pattern' unless defined?(OceanBoard::Joinery::PanelPattern)

module OceanBoard
  module Joinery
    module DxfExporter
      DXF_VERSION_CODES = {
        'r12' => 'AC1009',
        '2000' => 'AC1015',
        '2004' => 'AC1018',
        '2007' => 'AC1021',
        '2010' => 'AC1024',
        '2013' => 'AC1027',
        '2018' => 'AC1032'
      }.freeze

      module_function

      def prepare_part(part)
        board = Core.validate_production_board(part['board'])
        features = part['features'] || []
        bounds = Geometry.trimmed_board_bounds(board, features)
        profile = if part['precomputed_profile']
                    part['precomputed_profile'].map(&:dup)
                  else
                    outline_profile(board, features, part['base_profile'])
                  end
        xs = profile.map(&:first)
        ys = profile.map(&:last)
        # A selected external board can have both geometry-derived through
        # holes and registered blind-pocket features. The former are supplied
        # as precomputed cuts while the latter must still pass through the
        # normal feature machining path so their real POCKET_Dxx depth,
        # allowance audit and UUID are preserved.
        cuts = Array(part['precomputed_cuts']).map do |cut|
          cut.merge('points' => cut.fetch('points').map(&:dup))
        end
        cuts.concat(machining_cuts(board, features, bounds))
        (part['pegboard'] ? Pegboard.contours(part['pegboard']) : []).each do |points|
          cuts << { 'kind' => 'polyline', 'layer' => 'THROUGH_CUT', 'points' => points }
        end
        if part['door']
          layer = depth_layer('HINGE_CUP', part['door']['cup_depth'])
          Door.contours(part['door']).each do |points|
            cuts << { 'kind' => 'polyline', 'layer' => layer, 'points' => points }
          end
        end
        result = part.merge(
          'board' => board, 'profile' => profile, 'cuts' => cuts,
          'min_x' => xs.min, 'max_x' => xs.max, 'min_y' => ys.min, 'max_y' => ys.max
        )
        result['width'] = result['max_x'] - result['min_x']
        result['height'] = result['max_y'] - result['min_y']
        result
      end

      def nest(parts, sheet_width, gap)
        placements = []
        x = gap
        y = gap
        row_height = 0.0
        parts.each do |part|
          raise ParameterError, "板件#{part['id']}宽度超过排版宽度" if part['width'] + 2.0 * gap > sheet_width
          if x + part['width'] + gap > sheet_width && x > gap
            x = gap
            y += row_height + gap + 12.0
            row_height = 0.0
          end
          placements << { 'part' => part, 'x' => x, 'y' => y }
          x += part['width'] + gap
          row_height = [row_height, part['height']].max
        end
        [placements, y + row_height + gap + 12.0]
      end

      def outline_profile(board, features, base_profile = nil)
        if base_profile
          # Production receives the exact 2D finished projection composed from
          # the real stored profile and feature-owned boundaries. Sliding tails
          # opt into their finished plan-view projection here while SketchUp keeps the tongue
          # as a separate depth-varying closed shell.
          return BoardProfile.points(ProfileComposer.compose(base_profile, board, features, true))
        end

        bounds = Geometry.trimmed_board_bounds(board, features)
        additions = Geometry.profile_additions(board, features)
        # 传统暗榫虽然只占板厚中间层，但通切外轮廓仍必须包含榫头投影；
        # TENON_POCKET 层再将榫头上下各减薄 z_inset。这与最早版 DXF 语义一致。
        features.each do |feature|
          next unless feature['type'] == 'hidden_tenon' ||
                      (feature['type'] == 'paired_tenon' && feature['joint_type'] == 'hidden')
          feature_boxes(board, feature).each { |box| additions << box }
        end
        subtractions = Geometry.through_boundary_subtractions(board, features, bounds)
        Geometry.trace_rectilinear_profile(bounds, additions, subtractions)
      end

      def feature_boxes(board, feature)
        return feature['boxes'] || [] if feature['type'] == 'paired_tenon'
        return [] unless %w[open_tenon half_hidden_tenon hidden_tenon].include?(feature['type'])
        feature['centers'].map do |center|
          half = feature['actual_width'] / 2.0
          case feature['side']
          when 'x_max'
            { 'x0' => board['length'], 'x1' => board['length'] + feature['projection'], 'y0' => center - half, 'y1' => center + half }
          when 'x_min'
            { 'x0' => -feature['projection'], 'x1' => 0.0, 'y0' => center - half, 'y1' => center + half }
          when 'y_max'
            { 'x0' => center - half, 'x1' => center + half, 'y0' => board['width'], 'y1' => board['width'] + feature['projection'] }
          when 'y_min'
            { 'x0' => center - half, 'x1' => center + half, 'y0' => -feature['projection'], 'y1' => 0.0 }
          end
        end.compact
      end

      def add_tab_interval(tabs, side, box)
        return unless side
        if side.start_with?('x_')
          tabs[side] << { 'u0' => box['y0'], 'u1' => box['y1'], 'outer' => side == 'x_min' ? box['x0'] : box['x1'] }
        else
          tabs[side] << { 'u0' => box['x0'], 'u1' => box['x1'], 'outer' => side == 'y_min' ? box['y0'] : box['y1'] }
        end
      end

      def walk_horizontal(points, intervals, start_u, end_u, base, ascending)
        ordered = intervals.sort_by { |item| item['u0'] }
        ordered.reverse! unless ascending
        ordered.each do |item|
          near = ascending ? item['u0'] : item['u1']
          far = ascending ? item['u1'] : item['u0']
          add_point(points, near, base)
          add_point(points, near, item['outer'])
          add_point(points, far, item['outer'])
          add_point(points, far, base)
        end
        add_point(points, end_u, base)
      end

      def walk_vertical(points, intervals, start_u, end_u, base, ascending)
        ordered = intervals.sort_by { |item| item['u0'] }
        ordered.reverse! unless ascending
        ordered.each do |item|
          near = ascending ? item['u0'] : item['u1']
          far = ascending ? item['u1'] : item['u0']
          add_point(points, base, near)
          add_point(points, item['outer'], near)
          add_point(points, item['outer'], far)
          add_point(points, base, far)
        end
        add_point(points, base, end_u)
      end

      def add_point(points, x, y)
        point = [x.to_f.round(5), y.to_f.round(5)]
        points << point unless points.last == point
      end

      def machining_cuts(board, features, bounds = nil)
        bounds ||= Geometry.trimmed_board_bounds(board, features)
        cuts = []
        seen_mortises = {}
        features.each_with_index do |feature, feature_index|
          feature_uuid = feature['uuid'] || "feature_#{feature_index + 1}"
          case feature['type']
          when 'face_mortise'
            hinge_cup = feature['machining_semantic'] == 'hinge_cup' && !through?(feature, board)
            layer = if through?(feature, board)
                      'THROUGH_CUT'
                    elsif hinge_cup
                      depth_layer('HINGE_CUP', feature['depth'])
                    else
                      depth_layer('POCKET', feature['depth'])
                    end
            profile_holes = Array(feature['profile_holes'])
            operation = if hinge_cup
                          'hinge_cup'
                        elsif profile_holes.empty?
                          'mortise'
                        else
                          'surface_pocket'
                        end
            Array(feature['rectangles']).each do |rectangle|
              key = Geometry.mortise_cut_key(feature, rectangle, board)
              next if seen_mortises[key]
              seen_mortises[key] = true
              # A rectangle recovered from matching inner loops on both real
              # broad faces is closed internal machining by construction. The
              # registered board dimensions may be stale after native
              # Push/Pull edits, so testing this rectangle against nominal
              # 0..length/width bounds can falsely turn it into an open edge
              # recess and remove it from the cut list.
              current_inner_opening =
                feature['geometry_reconciled_from'] == 'current_sketchup_new_through_opening'
              current_boundary_mouth =
                feature['geometry_reconciled_from'] == 'current_sketchup_boundary_mouth'
              next if through?(feature, board) && !current_inner_opening &&
                      (current_boundary_mouth || Geometry.boundary_rectangle?(rectangle, bounds))
              add_net_rectangle(cuts, rectangle, layer,
                                'operation' => operation,
                                 'feature_type' => feature['type'], 'feature_uuid' => feature_uuid,
                                 'pair_uuid' => feature['pair_uuid'],
                                 'surface' => feature['surface'],
                                 'joint_type' => feature['joint_type'],
                                'inner_profiles' => profile_holes,
                                'open_sides' => current_inner_opening ? [] :
                                  Geometry.boundary_sides(rectangle, bounds),
                                'existing_clearance_x' => feature['clearance'].to_f / 2.0,
                                 'existing_clearance_y' => feature['clearance'].to_f / 2.0,
                                 'cutter_diameter' => feature['cutter_diameter'] || board['cutter_diameter'])
            end
            Array(feature['profiles']).each do |profile|
              points = Geometry.simplify_collinear(
                Array(profile).map { |point| [point[0].to_f.round(6), point[1].to_f.round(6)] }
              )
              next if points.length < 3

              key = ['profile', feature['surface'], feature['depth'].to_f.round(6),
                     canonical_profile_signature(points)]
              next if seen_mortises[key]

              seen_mortises[key] = true
              cuts << {
                'kind' => 'polyline', 'layer' => layer, 'points' => points,
                'operation' => operation, 'feature_type' => feature['type'],
                'feature_uuid' => feature_uuid, 'pair_uuid' => feature['pair_uuid'],
                'surface' => feature['surface'],
                'joint_type' => feature['joint_type'], 'open_sides' => [],
                'inner_profiles' => profile_holes,
                'existing_clearance_x' => feature['clearance'].to_f / 2.0,
                'existing_clearance_y' => feature['clearance'].to_f / 2.0,
                'cutter_diameter' => feature['cutter_diameter'] || board['cutter_diameter'],
                'profile_machining' => true,
                'machining_semantic' => feature['machining_semantic'],
                'detected_cup_diameter' => feature['detected_cup_diameter']
              }
            end
          when 'through_slot', 'blind_slot', 'stopped_slot'
            layer = feature['type'] == 'through_slot' ? 'THROUGH_CUT' : depth_layer('POCKET', feature['depth'])
            feature['centers'].each do |center|
              rectangle = {
                'x0' => feature['x'] - feature['length'] / 2.0,
                'x1' => feature['x'] + feature['length'] / 2.0,
                'y0' => center - feature['actual_width'] / 2.0,
                'y1' => center + feature['actual_width'] / 2.0
              }
              next if feature['type'] == 'through_slot' && Geometry.boundary_rectangle?(rectangle, bounds)
              add_net_rectangle(cuts, rectangle, layer,
                                'operation' => 'mortise',
                                'feature_type' => feature['type'], 'feature_uuid' => feature_uuid,
                                'pair_uuid' => feature['pair_uuid'],
                                'joint_type' => feature['joint_type'],
                                'open_sides' => Geometry.boundary_sides(rectangle, bounds),
                                'existing_clearance_x' => 0.0,
                                'existing_clearance_y' => feature['clearance'].to_f / 2.0,
                                'cutter_diameter' => feature['cutter_diameter'] || board['cutter_diameter'])
            end
          when 'paired_tenon', 'hidden_tenon'
            next unless %w[half_hidden hidden].include?(feature['joint_type']) || feature['type'] == 'hidden_tenon'
            feature_boxes(board, feature).each do |box|
              hidden_tenon_face_depths(board, feature, box).each do |surface, depth|
                cuts << {
                  'kind' => 'polyline', 'layer' => depth_layer('TENON_POCKET', depth),
                  'points' => rectangle_points(box), 'operation' => 'tenon_pocket',
                  'feature_type' => feature['type'], 'feature_uuid' => feature_uuid,
                  'pair_uuid' => feature['pair_uuid'], 'joint_type' => feature['joint_type'],
                  'surface' => surface
                }
              end
            end
          when 'panel_cutout'
            PanelPattern.contours(feature).each do |points|
              cuts << {
                'kind' => 'polyline', 'layer' => 'THROUGH_CUT', 'points' => points,
                'operation' => 'decorative_cutout', 'feature_type' => feature['type'],
                'feature_uuid' => feature_uuid
              }
            end
          when 'drawer_bevel_45'
            size = feature['size'].to_f
            cuts << {
              'kind' => 'polyline', 'layer' => depth_layer('BEVEL_45', size),
              'points' => rectangle_points(
                'x0' => bounds['x0'], 'x1' => bounds['x1'],
                'y0' => bounds['y1'] - size, 'y1' => bounds['y1']
              ),
              'operation' => 'bevel_45', 'feature_type' => feature['type'],
              'feature_uuid' => feature_uuid, 'angle' => 45.0, 'depth' => size
            }
          when 'dovetail_socket'
            layer = dovetail_layer(feature)
            Array(feature['profiles']).each do |profile|
              points = Array(profile).map { |point| [point[0].to_f.round(6), point[1].to_f.round(6)] }
              next if points.length < 3
              cuts << {
                'kind' => 'polyline', 'layer' => layer, 'points' => points,
                'operation' => 'dovetail_socket', 'feature_type' => feature['type'],
                'feature_uuid' => feature_uuid, 'pair_uuid' => feature['pair_uuid'],
                'joint_type' => feature['joint_type'], 'depth' => feature['depth'].to_f,
                'angle' => feature['flank_angle'].to_f, 'dogbone' => false,
                'manufacturing_profile' => feature['manufacturing_profile'],
                'surface' => feature['surface']
              }
            end
          when 'dovetail_tail'
            layer = dovetail_layer(feature, 'DOVETAIL_EDGE')
            if feature['joint_type'] == 'sliding_dovetail' && feature['sliding_tail']
              tail = feature['sliding_tail']
              near = feature['trim'].to_f
              far = near + (feature['side'].to_s.end_with?('_max') ? 1.0 : -1.0) * feature['depth'].to_f
              points = if feature['side'].to_s.start_with?('x_')
                         [[near, tail['u0']], [far, tail['u0']],
                          [far, tail['u1']], [near, tail['u1']]]
                       else
                         [[tail['u0'], near], [tail['u0'], far],
                          [tail['u1'], far], [tail['u1'], near]]
                       end
              cuts << {
                'kind' => 'polyline', 'layer' => layer, 'points' => points,
                'operation' => 'sliding_dovetail_edge_reference',
                'feature_type' => feature['type'], 'feature_uuid' => feature_uuid,
                'pair_uuid' => feature['pair_uuid'], 'angle' => feature['flank_angle'].to_f,
                'dogbone' => false, 'manufacturing_profile' => feature['manufacturing_profile']
              }
            end
            Array(feature['tails']).each do |tail|
              if feature['side'].to_s.start_with?('x_')
                near = feature['trim'].to_f
                far = near + (feature['side'].to_s.end_with?('_max') ? 1.0 : -1.0) * feature['depth'].to_f
                points = [[near, tail['neck_u0']], [far, tail['base_u0']],
                          [far, tail['base_u1']], [near, tail['neck_u1']]]
              else
                near = feature['trim'].to_f
                far = near + (feature['side'].to_s.end_with?('_max') ? 1.0 : -1.0) * feature['depth'].to_f
                points = [[tail['neck_u0'], near], [tail['base_u0'], far],
                          [tail['base_u1'], far], [tail['neck_u1'], near]]
              end
              cuts << {
                'kind' => 'polyline', 'layer' => layer, 'points' => points,
                'operation' => 'dovetail_edge_reference', 'feature_type' => feature['type'],
                'feature_uuid' => feature_uuid, 'pair_uuid' => feature['pair_uuid'],
                'angle' => feature['flank_angle'].to_f, 'dogbone' => false,
                'manufacturing_profile' => feature['manufacturing_profile']
              }
            end
          when 'interlocking_slot', 'manual_interlocking_slot'
            rectangle = feature['rectangle']
            # V3 interlocking slots are already owned by one real open profile
            # edge and therefore already live in PROFILE even when that local
            # edge is not on the board's global bounds. Only an unowned legacy
            # rectangle may fall back to the old bounds check.
            profile_owned = !feature['profile_edge_uuid'].to_s.empty?
            unless profile_owned || Geometry.boundary_rectangle?(rectangle, bounds)
              cuts << {
                'kind' => 'polyline', 'layer' => 'THROUGH_CUT',
                'points' => rectangle_points(rectangle),
                'operation' => 'through_interlocking_slot', 'feature_type' => feature['type'],
                'feature_uuid' => feature_uuid, 'pair_uuid' => feature['pair_uuid'],
                'assembly_direction' => feature['assembly_direction']
              }
            end
          end
        end
        cuts
      end

      def through?(feature, board)
        feature['joint_type'] == 'open' || feature['depth'].to_f >= board['thickness'] - 0.01
      end

      def add_net_rectangle(cuts, rectangle, layer, metadata = {})
        cuts << { 'kind' => 'polyline', 'layer' => layer,
                  'points' => rectangle_points(rectangle) }.merge(metadata)
      end

      def rectangle_points(rectangle)
        [[rectangle['x0'], rectangle['y0']], [rectangle['x1'], rectangle['y0']],
         [rectangle['x1'], rectangle['y1']], [rectangle['x0'], rectangle['y1']]]
      end

      def canonical_profile_signature(points)
        variants = [points, points.reverse].flat_map do |sequence|
          sequence.each_index.map { |index| sequence.rotate(index) }
        end
        variants.map do |sequence|
          sequence.map { |point| format('%.6f,%.6f', point[0], point[1]) }.join(';')
        end.min
      end

      def depth_layer(prefix, depth)
        "#{prefix}_D#{format('%.2f', depth.to_f).tr('.', '_')}"
      end

      def dovetail_layer(feature, prefix = 'DOVETAIL')
        depth = format('%.2f', feature['depth'].to_f).tr('.', '_')
        angle = format('%.2f', feature['flank_angle'].to_f).tr('.', '_')
        "#{prefix}_D#{depth}_A#{angle}"
      end

      def offset_points(points, ox, oy)
        points.map { |x, y| [x + ox, y + oy] }
      end

      # A thin traditional/paired hidden tenon is made by removing material
      # around the retained core. Derive the actual removal depths from the
      # real Z interval and place every non-zero operation in the same unfolded
      # drawing; no A/B file split or mirrored coordinate system exists.
      def hidden_tenon_face_depths(board, feature, box)
        thickness = board['thickness'].to_f
        if box.key?('z0') && box.key?('z1')
          z0 = box['z0'].to_f
          z1 = box['z1'].to_f
        elsif feature['type'] == 'hidden_tenon'
          z0 = feature['z_offset'].to_f
          z1 = z0 + feature['z_height'].to_f
        else
          z0 = feature.fetch('z_inset', 0.0).to_f
          z1 = z0 + feature.fetch('tenon_height', thickness - 2.0 * z0).to_f
        end
        unless z0 >= -Geometry::EPSILON_MM && z1 <= thickness + Geometry::EPSILON_MM &&
               z1 > z0 + Geometry::EPSILON_MM
          raise ParameterError, '暗榫厚度区间超出板厚，已阻止生成加工展开图'
        end

        depths = []
        depths << ['bottom', z0] if z0 > Geometry::EPSILON_MM
        top_depth = thickness - z1
        depths << ['top', top_depth] if top_depth > Geometry::EPSILON_MM
        depths
      end

      # Portable AutoCAD R12 entity primitives used by the local production
      # compiler and its protected-client regression suite.
      def jdp_r12_document(entities, layers = nil, codepage: 'ANSI_1252',
                           primary_font: 'txt', big_font: '', layer_colors: {})
        layers = Array(layers).map(&:to_s)
        layers.concat(entity_layer_names(entities))
        layers = (['0'] + layers).uniq
        custom_colors = layer_colors.each_with_object({}) do |(name, value), result|
          color = value.to_i
          result[name.to_s] = color if color.between?(1, 255)
        end
        layer_records = layers.map do |name|
          color = custom_colors.fetch(name, layer_color(name))
          "0\nLAYER\n2\n#{name}\n70\n0\n62\n#{color}\n6\nCONTINUOUS\n"
        end.join
        tables = "0\nTABLE\n2\nLTYPE\n5\nF0\n70\n1\n" \
                 "0\nLTYPE\n2\nCONTINUOUS\n70\n0\n3\nCONTINUOUS\n72\n65\n73\n0\n40\n0\n" \
                 "0\nENDTAB\n" \
                 "0\nTABLE\n2\nLAYER\n70\n#{layers.length}\n#{layer_records}0\nENDTAB\n" \
                 "0\nTABLE\n2\nSTYLE\n70\n1\n" \
                 "0\nSTYLE\n2\nStandard\n70\n0\n40\n0\n41\n1\n50\n0\n71\n0\n42\n2.5\n" \
                 "3\n#{primary_font}\n4\n#{big_font}\n" \
                 "0\nENDTAB\n"
        header = "0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n" \
                 "9\n$DWGCODEPAGE\n3\n#{codepage}\n0\nENDSEC\n"
        "#{header}0\nSECTION\n2\nTABLES\n#{tables}0\nENDSEC\n" \
          "0\nSECTION\n2\nENTITIES\n#{entities}0\nENDSEC\n0\nEOF\n"
      end

      # Later DXF releases continue to support the conservative POLYLINE and
      # TEXT entities used by the R12 production compiler. Keeping that common
      # entity subset is intentional: changing the selected file version must
      # never change a machining coordinate, bulge, layer or entity count.
      # Only the document container, $ACADVER and string encoding differ.
      def jdp_versioned_document(entities, layers = nil, version: 'r12',
                                 primary_font: 'simhei.ttf', big_font: '', layer_colors: {})
        canonical = version.to_s.downcase
        acadver = DXF_VERSION_CODES[canonical]
        raise ParameterError, "不支持的 DXF 版本：#{version}" unless acadver

        return jdp_r12_document(
          entities, layers, codepage: 'ANSI_936', primary_font: primary_font,
          big_font: big_font, layer_colors: layer_colors
        ) if canonical == 'r12'

        names = Array(layers).map(&:to_s)
        names.concat(entity_layer_names(entities))
        names = (['0'] + names).uniq
        custom_colors = layer_colors.each_with_object({}) do |(name, value), result|
          color = value.to_i
          result[name.to_s] = color if color.between?(1, 255)
        end
        layer_records = names.each_with_index.map do |name, index|
          color = custom_colors.fetch(name, layer_color(name))
          handle = format('%X', 0xF10 + index)
          "0\nLAYER\n5\n#{handle}\n2\n#{name}\n70\n0\n62\n#{color}\n6\nCONTINUOUS\n"
        end.join
        tables = "0\nTABLE\n2\nLTYPE\n5\nF00\n70\n1\n" \
                 "0\nLTYPE\n5\nF01\n2\nCONTINUOUS\n70\n0\n3\nCONTINUOUS\n72\n65\n73\n0\n40\n0\n" \
                 "0\nENDTAB\n" \
                 "0\nTABLE\n2\nLAYER\n5\nF02\n70\n#{names.length}\n#{layer_records}0\nENDTAB\n" \
                 "0\nTABLE\n2\nSTYLE\n5\nF03\n70\n1\n" \
                 "0\nSTYLE\n5\nF04\n2\nStandard\n70\n0\n40\n0\n41\n1\n50\n0\n71\n0\n42\n2.5\n" \
                 "3\n#{primary_font}\n4\n#{big_font}\n" \
                 "0\nENDTAB\n"
        codepage = %w[2007 2010 2013 2018].include?(canonical) ? 'UTF-8' : 'ANSI_936'
        header = "0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\n#{acadver}\n" \
                 "9\n$DWGCODEPAGE\n3\n#{codepage}\n" \
                 "9\n$INSUNITS\n70\n4\n9\n$MEASUREMENT\n70\n1\n0\nENDSEC\n"
        "#{header}0\nSECTION\n2\nCLASSES\n0\nENDSEC\n" \
          "0\nSECTION\n2\nTABLES\n#{tables}0\nENDSEC\n" \
          "0\nSECTION\n2\nBLOCKS\n0\nENDSEC\n" \
          "0\nSECTION\n2\nENTITIES\n#{entities}0\nENDSEC\n" \
          "0\nSECTION\n2\nOBJECTS\n0\nENDSEC\n0\nEOF\n"
      end

      # AutoCAD 2004 and earlier DXF formats do not support UTF-8 strings.
      # R2000/R2004 therefore use the documented \U+XXXX control sequences;
      # R12 stays on the established ANSI_936 path for Jingdiao compatibility.
      def escaped_pre_utf8_document(document)
        document.encode(Encoding::UTF_8).codepoints.map do |codepoint|
          codepoint < 128 ? codepoint.chr : format('\\U+%04X', codepoint)
        end.join
      end

      # DXF is a sequence of group-code/value pairs. A regular expression over
      # the raw line stream is unsafe here: the numeric value of an unrelated
      # group can itself be "8", causing the following value to be mistaken for
      # a layer name (for example the old bogus layers 1, 10, 20 and 66).
      def entity_layer_names(entities)
        lines = entities.to_s.gsub("\r\n", "\n").gsub("\r", "\n").split("\n")
        names = []
        index = 0
        while index + 1 < lines.length
          code = lines[index].to_s.strip
          value = lines[index + 1].to_s.strip
          names << value if code == '8' && !value.empty?
          index += 2
        end
        names.uniq
      end

      def layer_color(name)
        return 1 if name == 'PROFILE'
        return 8 if name == 'SHEET'
        return 7 if name == 'LABEL'
        return 5 if name.start_with?('THROUGH')
        return 4 if name.start_with?('HINGE')
        return 30 if name.start_with?('TENON')
        return 6 if name.start_with?('DOVETAIL')
        3
      end

      def lwpolyline(points, layer, bulges = nil, color = nil)
        bulges ||= Array.new(points.length, 0.0)
        vertices = points.each_with_index.map do |(x, y), index|
          vertex = "0\nVERTEX\n8\n#{layer}\n10\n#{format_number(x)}\n" \
                   "20\n#{format_number(y)}\n30\n0\n"
          bulge = bulges[index].to_f
          vertex += "42\n#{format_number(bulge)}\n" unless bulge.zero?
          vertex
        end.join
        entity_color = color.nil? ? '' : "62\n#{color.to_i}\n"
        "0\nPOLYLINE\n8\n#{layer}\n#{entity_color}66\n1\n70\n1\n10\n0\n20\n0\n30\n0\n" \
          "#{vertices}0\nSEQEND\n8\n#{layer}\n"
      end

      def text_entity(x, y, value, layer, color = nil, height = 4.0)
        entity_color = color.nil? ? '' : "62\n#{color.to_i}\n"
        "0\nTEXT\n8\n#{layer}\n#{entity_color}10\n#{format_number(x)}\n20\n#{format_number(y)}\n" \
          "30\n0\n40\n#{format_number(height)}\n1\n#{dxf_text(value)}\n7\nStandard\n"
      end

      # AC1009 predates DXF Unicode strings. Chinese R12 files therefore use
      # the declared Windows code page and a Chinese-capable text style; keeping
      # the source string intact here lets the final writer encode it as GBK instead of
      # emitting unsupported \U+ escapes that AutoCAD displays as question marks.
      def codepage_text_entity(x, y, value, layer, color = nil, height = 4.0)
        entity_color = color.nil? ? '' : "62\n#{color.to_i}\n"
        text = value.to_s.encode(Encoding::UTF_8).tr("\r\n", '  ')
        "0\nTEXT\n8\n#{layer}\n#{entity_color}10\n#{format_number(x)}\n20\n#{format_number(y)}\n" \
          "30\n0\n40\n#{format_number(height)}\n1\n#{text}\n7\nStandard\n"
      end

      def dxf_text(value)
        value.to_s.encode(Encoding::UTF_8).codepoints.map do |codepoint|
          codepoint.between?(32, 126) ? codepoint.chr : format('\\U+%04X', codepoint)
        end.join
      end

      def format_number(value)
        format('%.5f', value.to_f).sub(/0+$/, '').sub(/\.$/, '')
      end

    end
  end
end
