# frozen_string_literal: true

require_relative 'geometry' unless defined?(OceanBoard::Joinery::Geometry)

module OceanBoard
  module Joinery
    # Applies production-only machining changes to the finished panel outline.
    #
    # The incoming profile is the same net outline used to create the SketchUp
    # panel shell.  This processor never rebuilds that outline from a theoretical
    # board rectangle and never validates it against a second source of truth.
    module ProductionProfileProcessor
      module_function

      # SketchUp face-loop extraction and the legacy registration path both
      # quantize coordinates to a tenth of a millimetre.  The old production
      # gate compared those values with the topology epsilon (0.001 mm), so a
      # valid edge opening could be rejected after a harmless round-trip.
      # Keep the positive-length and collinearity checks strict, but use the
      # same bounded tolerance as the source adapter for the mouth line.
      PROFILE_MOUTH_MATCH_TOLERANCE_MM = 0.1

      def process(part, settings)
        board = part.fetch('board')
        features = part.fetch('features', [])
        source_profile = normalize_profile(part.fetch('profile'))
        validate_finished_profile!(source_profile, part.fetch('profile_closed', true), part['id'], features)
        board_bounds = Geometry.trimmed_board_bounds(board, features)
        tenon_root_entries = profile_tenon_root_entries(board, features)
        tenon_rectangles = tenon_root_entries.map { |entry| entry['rectangle'] }
        registered_profile_corners = features.select { |feature| feature['type'] == 'registered_profile_corner' }
        decorative_profile_features = features.select { |feature| feature['type'] == 'drawer_top_notch' }
        manual_profile_dogbones = manual_profile_dogbone_keys(settings, part['id'])
        audits = boundary_feature_entries(part, board, features, board_bounds).map do |entry|
          production_rectangle(entry, source_profile, settings)
        end
        audits = deduplicate_boundary_mortises(audits)
        production_profile = apply_allowance(source_profile, audits, tenon_rectangles, settings)
        classification = final_profile_dogbone_targets(
          production_profile, audits, tenon_root_entries, board_bounds, part['source_kind'], registered_profile_corners,
          decorative_profile_features, manual_profile_dogbones
        )
        validate_unmarked_host_corners!(part, production_profile, classification, settings)
        targets = classification['targets']
        {
          'profile' => production_profile,
          'source_profile' => source_profile,
          'target_corners' => targets,
          'feature_audits' => audits,
          'expected_dogbones' => targets.length,
          'bounds' => board_bounds,
          'source' => 'finished_panel_profile',
          'profile_audit' => classification['audit'].merge(
            'part_id' => part['id'], 'part_name' => part['name'],
            'source_kind' => part['source_kind'], 'source_uuid' => part['source_uuid'],
            'feature_marker_count' => audits.length, 'closed' => true
          )
        }
      end

      def boundary_feature_entries(part, board, features, board_bounds)
        result = []
        features.each_with_index do |feature, feature_index|
          rectangles = boundary_rectangles(feature, board)
          rectangles.each_with_index do |rectangle, rectangle_index|
            normalized = Geometry.normalize_rectangle(rectangle)
            open_sides = boundary_open_sides(feature, normalized, board_bounds)
            next if open_sides.empty?

            result << {
              'part_id' => part['id'], 'part_name' => part['name'],
              'feature_type' => feature['type'],
              'feature_uuid' => feature['uuid'] || "feature_#{feature_index + 1}",
              'pair_uuid' => feature['pair_uuid'],
              'rectangle_index' => rectangle_index,
              'source_rectangle' => normalized,
              'open_sides' => open_sides,
              'feature' => feature
            }
          end
        end
        result
      end

      def deduplicate_boundary_mortises(entries)
        seen = {}
        entries.each_with_object([]) do |entry, result|
          unless entry['feature_type'] == 'face_mortise'
            result << entry
            next
          end

          audit = entry['allowance_audit']
          coordinates = [entry['source_rectangle'], entry['rectangle']].flat_map do |rectangle|
            %w[x0 x1 y0 y1].map { |axis| rectangle[axis].to_f.round(6) }
          end
          key = [coordinates, Array(entry['open_sides']).sort,
                 audit['existing_side_allowance'], audit['requested_side_increment']]
          if seen[key]
            owner = seen.fetch(key)
            owner['feature_uuids'] |= [entry['feature_uuid']]
            owner['pair_uuids'] |= [entry['pair_uuid']].compact
            owner['allowance_audit']['feature_uuids'] = owner['feature_uuids'].dup
            owner['allowance_audit']['pair_uuids'] = owner['pair_uuids'].dup
          else
            entry['feature_uuids'] = [entry['feature_uuid']]
            entry['pair_uuids'] = [entry['pair_uuid']].compact
            audit['feature_uuids'] = entry['feature_uuids'].dup
            audit['pair_uuids'] = entry['pair_uuids'].dup
            seen[key] = entry
            result << entry
          end
        end
      end

      # A projecting tenon owns only the two concave corners where it joins the
      # panel body.  Matching every point on all four rectangle sides makes a
      # decorative step or another intersecting feature at the outer tip look
      # like a tenon root and can force an impossible dogbone onto a millimetre-
      # scale transition edge.
      def profile_tenon_root_entries(board, features)
        features.flat_map do |feature|
          rectangles = case feature['type']
                       when 'open_tenon', 'half_hidden_tenon', 'hidden_tenon'
                         Geometry.full_thickness_feature?(feature, board) ?
                           Geometry.manual_tenon_rectangles(board, feature) : []
                       when 'paired_tenon'
                         feature.fetch('boxes', []).filter_map do |box|
                           Geometry.box_rectangle(box) if Geometry.full_thickness_box?(box, board)
                         end
                       else
                         []
                       end
          root_side = tenon_root_side(feature['side'])
          next [] if rectangles.empty? || root_side.nil?

          rectangles.map.with_index do |rectangle, rectangle_index|
            {
              'rectangle' => Geometry.normalize_rectangle(rectangle),
              'root_side' => root_side,
              'feature_type' => feature['type'],
              'feature_uuid' => feature['uuid'],
              'rectangle_index' => rectangle_index
            }
          end
        end
      end

      def tenon_root_side(side)
        {
          'x_min' => 'x1', 'x_max' => 'x0',
          'y_min' => 'y1', 'y_max' => 'y0'
        }[side.to_s]
      end

      def boundary_rectangles(feature, board)
        case feature['type']
        when 'face_mortise'
          Geometry.through_feature?(feature, board) ? feature.fetch('rectangles', []) : []
        when 'through_slot'
          Geometry.slot_rectangles(feature)
        when 'interlocking_slot', 'manual_interlocking_slot'
          [feature.fetch('rectangle')]
        else
          []
        end
      end

      # V3-owned boundary features declare their exact open edge. This keeps a
      # stepped or curved board's local straight joint edge authoritative; the
      # global board bounds remain only the compatibility path for older feature
      # types that do not yet carry profile-edge ownership.
      def boundary_open_sides(feature, rectangle, board_bounds)
        # A through opening reconciled from matching inner loops on both real
        # broad faces is a closed cut even when an irregular finished profile
        # extends beyond the board's nominal 0..length / 0..width rectangle.
        # Re-inferring its open side from those nominal bounds turns an internal
        # hole into a boundary mortise and can reject the real SketchUp geometry.
        if feature['geometry_reconciled_from'] == 'current_sketchup_new_through_opening'
          return []
        end

        declared = Array(feature['open_sides']).map(&:to_s)
        unless declared.empty?
          invalid = declared - %w[x0 x1 y0 y1]
          raise ParameterError, '边界卯位声明了无效的开放边方向' unless invalid.empty?

          return declared.uniq
        end

        owned_slot = %w[interlocking_slot manual_interlocking_slot].include?(feature['type'])
        return Geometry.boundary_sides(rectangle, board_bounds) unless owned_slot

        side = { 'x_min' => 'x0', 'x_max' => 'x1', 'y_min' => 'y0', 'y_max' => 'y1' }[feature['side']]
        raise ParameterError, '双板对插槽缺少真实开放边方向' unless side
        raise ParameterError, '双板对插槽缺少真实接合边UUID' if feature['profile_edge_uuid'].to_s.empty?

        [side]
      end

      def production_rectangle(entry, source_profile, settings)
        feature = entry['feature']
        source = entry['source_rectangle']
        dx, dy = allowance_delta(feature, settings)
        rectangle = {
          'x0' => source['x0'] - dx, 'x1' => source['x1'] + dx,
          'y0' => source['y0'] - dy, 'y1' => source['y1'] + dy
        }
        entry['open_sides'].each do |side|
          # A corner opening can legitimately consume both mouth endpoints when
          # two adjacent open sides are united in the finished profile. Its
          # topology is audited from the final polygon instead of requiring a
          # source-rectangle vertex that no longer exists.
          next if entry['open_sides'].length > 1
          next if open_side_maps_to_profile_boundary?(source_profile, source, side)

          raise ParameterError,
                "板件#{entry['part_id']}加工标记#{entry['feature_uuid']}的开放端未与真实轮廓重合(#{side})"
        end
        # Keep every recorded open end at its own mapped board-edge coordinate.
        # The global profile bounds may belong to an outward male tenon on the
        # same side and therefore are not the mouth line of this recess.
        entry['open_sides'].each do |side|
          rectangle[side] = source[side]
        end
        ensure_total_dimension_allowance!(rectangle, source, entry['open_sides'], dx, dy)
        rectangle = Geometry.normalize_rectangle(rectangle)
        unless rectangle['x1'] > rectangle['x0'] && rectangle['y1'] > rectangle['y0']
          raise ParameterError, '边界卯位放量后没有有效轮廓'
        end
        existing_x, existing_y = existing_allowance(feature)
        audit = allowance_audit(
          entry, source, rectangle, existing_x, existing_y, dx, dy, settings,
          'through_boundary_profile'
        )
        entry.reject { |key, _value| key == 'feature' }.merge(
          'rectangle' => rectangle, 'expected_keys' => [], 'allowance_audit' => audit
        )
      end

      def allowance_audit(entry, source, result, existing_x, existing_y, dx, dy, settings, path)
        source_width = source['x1'] - source['x0']
        source_height = source['y1'] - source['y0']
        result_width = result['x1'] - result['x0']
        result_height = result['y1'] - result['y0']
        {
          'part_id' => entry['part_id'], 'part_name' => entry['part_name'],
          'feature_uuid' => entry['feature_uuid'], 'feature_type' => entry['feature_type'],
          'rectangle_index' => entry['rectangle_index'], 'processing_path' => path,
          'machining_layer' => 'PROFILE', 'open_sides' => Array(entry['open_sides']).dup,
          'apply_mortise_allowance' => settings['apply_mortise_allowance'],
          'allowance_basis' => 'finished_source_contour',
          'deduct_existing_clearance' => true,
          'source_size' => { 'x' => source_width.round(6), 'y' => source_height.round(6) },
          'existing_side_allowance' => { 'x' => existing_x.round(6), 'y' => existing_y.round(6) },
          'existing_total_clearance' => {
            'x' => (existing_x * 2.0).round(6), 'y' => (existing_y * 2.0).round(6)
          },
          'target_side_allowance' => settings['mortise_side_allowance'].to_f.round(6),
          'requested_side_increment' => { 'x' => dx.round(6), 'y' => dy.round(6) },
          'required_dimension_increment' => {
            'x' => required_axis_dimension_increment(entry['open_sides'], 'x', dx).round(6),
            'y' => required_axis_dimension_increment(entry['open_sides'], 'y', dy).round(6)
          },
          'actual_side_increments' => {
            'x0' => (source['x0'] - result['x0']).round(6),
            'x1' => (result['x1'] - source['x1']).round(6),
            'y0' => (source['y0'] - result['y0']).round(6),
            'y1' => (result['y1'] - source['y1']).round(6)
          },
          'actual_dimension_increment' => {
            'x' => (result_width - source_width).round(6),
            'y' => (result_height - source_height).round(6)
          },
          'result_size' => { 'x' => result_width.round(6), 'y' => result_height.round(6) }
        }
      end

      # The allowance belongs to each real machinable wall, not to an abstract
      # total slot dimension. An open mouth is not a wall, so keeping it on the
      # finished profile must never transfer a second allowance to the opposite
      # wall. This compatibility entrypoint intentionally performs no transfer.
      def ensure_total_dimension_allowance!(rectangle, source, open_sides, dx, dy)
        rectangle
      end

      def required_axis_dimension_increment(open_sides, axis, delta)
        walls = ["#{axis}0", "#{axis}1"] - Array(open_sides)
        walls.length * delta.to_f
      end

      # An open slot is owned by the finished boundary only when at least one of
      # its side walls survives as a positive-length profile segment all the way
      # to the recorded mouth.  A mouth endpoint may disappear as a polygon
      # vertex when an adjacent outward tenon extends that wall, while a mere
      # corner touch must not validate a stale or displaced machining marker.
      def open_side_maps_to_profile_boundary?(profile, rectangle, side)
        walls = open_side_wall_segments(rectangle, side)
        return false if walls.empty?

        walls.any? do |wall_start, wall_end|
          profile.each_with_index.any? do |profile_start, index|
            profile_end = profile[(index + 1) % profile.length]
            wall_reaches_mouth_through_profile_segment?(
              wall_start, wall_end, profile_start, profile_end, side
            )
          end
        end
      end

      def open_side_wall_segments(rectangle, side)
        case side
        when 'x0'
          [
            [[rectangle['x0'], rectangle['y0']], [rectangle['x1'], rectangle['y0']]],
            [[rectangle['x0'], rectangle['y1']], [rectangle['x1'], rectangle['y1']]]
          ]
        when 'x1'
          [
            [[rectangle['x1'], rectangle['y0']], [rectangle['x0'], rectangle['y0']]],
            [[rectangle['x1'], rectangle['y1']], [rectangle['x0'], rectangle['y1']]]
          ]
        when 'y0'
          [
            [[rectangle['x0'], rectangle['y0']], [rectangle['x0'], rectangle['y1']]],
            [[rectangle['x1'], rectangle['y0']], [rectangle['x1'], rectangle['y1']]]
          ]
        when 'y1'
          [
            [[rectangle['x0'], rectangle['y1']], [rectangle['x0'], rectangle['y0']]],
            [[rectangle['x1'], rectangle['y1']], [rectangle['x1'], rectangle['y0']]]
          ]
        else
          []
        end
      end

      def wall_reaches_mouth_through_profile_segment?(wall_start, wall_end, profile_start, profile_end, side)
        horizontal = nearly_equal?(wall_start[1], wall_end[1])
        profile_horizontal = nearly_equal?(profile_start[1], profile_end[1])
        return false unless horizontal == profile_horizontal

        if horizontal
          return false unless mouth_coordinate_equal?(wall_start[1], profile_start[1])

          overlap_low = [[wall_start[0], wall_end[0]].min, [profile_start[0], profile_end[0]].min].max
          overlap_high = [[wall_start[0], wall_end[0]].max, [profile_start[0], profile_end[0]].max].min
          return false unless overlap_high - overlap_low > Geometry::EPSILON_MM

          side == 'x0' ? overlap_low <= wall_start[0] + PROFILE_MOUTH_MATCH_TOLERANCE_MM :
            overlap_high >= wall_start[0] - PROFILE_MOUTH_MATCH_TOLERANCE_MM
        else
          return false unless mouth_coordinate_equal?(wall_start[0], profile_start[0])

          overlap_low = [[wall_start[1], wall_end[1]].min, [profile_start[1], profile_end[1]].min].max
          overlap_high = [[wall_start[1], wall_end[1]].max, [profile_start[1], profile_end[1]].max].min
          return false unless overlap_high - overlap_low > Geometry::EPSILON_MM

          side == 'y0' ? overlap_low <= wall_start[1] + PROFILE_MOUTH_MATCH_TOLERANCE_MM :
            overlap_high >= wall_start[1] - PROFILE_MOUTH_MATCH_TOLERANCE_MM
        end
      end

      def mouth_coordinate_equal?(first, second)
        (first.to_f - second.to_f).abs <= PROFILE_MOUTH_MATCH_TOLERANCE_MM
      end

      def allowance_delta(feature, settings)
        return [0.0, 0.0] unless settings['apply_mortise_allowance']

        target = settings['mortise_side_allowance'].to_f
        existing_x, existing_y = existing_allowance(feature)
        [[target - existing_x, 0.0].max, [target - existing_y, 0.0].max]
      end

      def existing_allowance(feature)
        clearance = feature.fetch('clearance', 0.0).to_f / 2.0
        if feature['type'] == 'through_slot'
          [0.0, clearance]
        elsif %w[interlocking_slot manual_interlocking_slot].include?(feature['type'])
          feature['clearance_axis'] == 'x' ? [clearance, 0.0] : [0.0, clearance]
        else
          [clearance, clearance]
        end
      end

      def apply_allowance(source_profile, audits, tenon_rectangles, settings)
        return source_profile.map(&:dup) unless settings['apply_mortise_allowance']
        rectangles = audits.map do |audit|
          topology_allowance_rectangle(source_profile, audit, tenon_rectangles)
        end
        return source_profile.map(&:dup) if rectangles.empty?

        subtract_rectangles(source_profile, rectangles)
      end

      # A boundary mortise and an outward tenon can share one straight segment
      # in the finished outline. Enlarging only the mortise then creates an
      # allowance-only seam (typically 0.16 mm) at the three-board junction.
      # Propagate the subtraction across the adjacent, explicitly saved tenon
      # only when their shared corner lies inside one real source segment. The
      # logical allowance rectangle and its per-feature audit stay unchanged.
      def topology_allowance_rectangle(source_profile, audit, tenon_rectangles)
        result = audit['rectangle'].dup
        source = audit['source_rectangle']
        audit.fetch('open_sides', []).each do |side|
          tenon_rectangles.each do |tenon|
            shared = compound_shared_corner(source, tenon, side)
            next unless shared
            next unless profile_segment_passes_through?(source_profile, shared)

            case side
            when 'x0' then result['x0'] = [result['x0'], tenon['x0']].min
            when 'x1' then result['x1'] = [result['x1'], tenon['x1']].max
            when 'y0' then result['y0'] = [result['y0'], tenon['y0']].min
            when 'y1' then result['y1'] = [result['y1'], tenon['y1']].max
            end
          end
        end
        Geometry.normalize_rectangle(result)
      end

      def compound_shared_corner(source, tenon, side)
        case side
        when 'x0'
          return unless nearly_equal?(tenon['x1'], source['x0'])

          shared_interval_endpoint(source, tenon, 'y') { |value| [source['x0'], value] }
        when 'x1'
          return unless nearly_equal?(tenon['x0'], source['x1'])

          shared_interval_endpoint(source, tenon, 'y') { |value| [source['x1'], value] }
        when 'y0'
          return unless nearly_equal?(tenon['y1'], source['y0'])

          shared_interval_endpoint(source, tenon, 'x') { |value| [value, source['y0']] }
        when 'y1'
          return unless nearly_equal?(tenon['y0'], source['y1'])

          shared_interval_endpoint(source, tenon, 'x') { |value| [value, source['y1']] }
        end
      end

      def shared_interval_endpoint(first, second, axis)
        endpoints = [first["#{axis}0"], first["#{axis}1"]]
        value = endpoints.find do |candidate|
          nearly_equal?(candidate, second["#{axis}0"]) || nearly_equal?(candidate, second["#{axis}1"])
        end
        value && yield(value)
      end

      def profile_segment_passes_through?(profile, point)
        profile.each_with_index.any? do |first, index|
          second = profile[(index + 1) % profile.length]
          next false unless point_on_segment?(point, first, second)

          point_key(point) != point_key(first) && point_key(point) != point_key(second)
        end
      end

      def nearly_equal?(first, second)
        (first.to_f - second.to_f).abs <= Geometry::EPSILON_MM
      end

      # Subtract production rectangles from the already finished profile.
      #
      # The former cell-grid implementation rebuilt every boundary from the
      # profile/rectangle X and Y coordinates. That is valid only for an
      # orthogonal polygon: one genuine sloping edge was silently converted to
      # a staircase as soon as any mortise allowance was enabled elsewhere on
      # the same customer-drawn board. Keep the source segments, split them and
      # the rectangle boundaries only at real intersections, and retain the
      # exact boundary of `source polygon - union(rectangles)`.
      def subtract_rectangles(profile, rectangles)
        candidates = polygon_segments(profile) + rectangles.flat_map { |rectangle| rectangle_segments(rectangle) }
        splits = candidates.map { [0.0, 1.0] }
        candidates.each_with_index do |first, first_index|
          ((first_index + 1)...candidates.length).each do |second_index|
            first_parameters, second_parameters = segment_intersection_parameters(first, candidates[second_index])
            splits[first_index].concat(first_parameters)
            splits[second_index].concat(second_parameters)
          end
        end
        span = point_bounds(profile)
        scale = [span['x1'] - span['x0'], span['y1'] - span['y0'], 1.0].max
        # Geometry.inside_rectangle? deliberately treats a 0.001 mm band as
        # boundary. Sample beyond that band, while remaining well below the
        # minimum supported 0.16 mm machining allowance.
        sample = [[scale * 0.000001, Geometry::EPSILON_MM * 5.0].max, 0.05].min
        edges = {}
        candidates.each_with_index do |(first, second), index|
          parameters = splits[index].map { |value| [[value, 0.0].max, 1.0].min }
                                    .uniq { |value| value.round(10) }.sort
          parameters.each_cons(2) do |from_t, to_t|
            next if to_t - from_t <= 0.000000001

            from = interpolate_segment(first, second, from_t)
            to = interpolate_segment(first, second, to_t)
            dx = to[0] - from[0]
            dy = to[1] - from[1]
            length = Math.hypot(dx, dy)
            next if length <= Geometry::EPSILON_MM

            middle = [(from[0] + to[0]) / 2.0, (from[1] + to[1]) / 2.0]
            normal = [-dy * sample / length, dx * sample / length]
            left = production_material_point?(middle[0] + normal[0], middle[1] + normal[1], profile, rectangles)
            right = production_material_point?(middle[0] - normal[0], middle[1] - normal[1], profile, rectangles)
            next if left == right

            edge = left ? [from, to] : [to, from]
            key = edge.map { |point| point_key(point) }.sort
            edges[key] = edge.map { |point| point.map { |value| value.round(6) } }
          end
        end
        loops = Geometry.stitch_boundary_loops(edges.values)
        raise ParameterError, '生产轮廓放量失败：没有可用板件区域' if loops.empty?

        Geometry.simplify_collinear(loops.max_by { |points| polygon_area(points).abs })
      end

      def polygon_segments(points)
        points.each_index.map { |index| [points[index], points[(index + 1) % points.length]] }
      end

      def rectangle_segments(rectangle)
        points = [
          [rectangle['x0'], rectangle['y0']], [rectangle['x1'], rectangle['y0']],
          [rectangle['x1'], rectangle['y1']], [rectangle['x0'], rectangle['y1']]
        ]
        polygon_segments(points)
      end

      def interpolate_segment(first, second, parameter)
        [
          first[0].to_f + (second[0].to_f - first[0].to_f) * parameter,
          first[1].to_f + (second[1].to_f - first[1].to_f) * parameter
        ]
      end

      def segment_intersection_parameters(first_segment, second_segment)
        first, second = first_segment
        third, fourth = second_segment
        first_vector = [second[0].to_f - first[0].to_f, second[1].to_f - first[1].to_f]
        second_vector = [fourth[0].to_f - third[0].to_f, fourth[1].to_f - third[1].to_f]
        offset = [third[0].to_f - first[0].to_f, third[1].to_f - first[1].to_f]
        denominator = cross2(first_vector, second_vector)
        if denominator.abs > 0.000000001
          first_t = cross2(offset, second_vector) / denominator
          second_t = cross2(offset, first_vector) / denominator
          inside = first_t >= -0.000000001 && first_t <= 1.000000001 &&
                   second_t >= -0.000000001 && second_t <= 1.000000001
          return inside ? [[first_t], [second_t]] : [[], []]
        end
        return [[], []] if cross2(offset, first_vector).abs > 0.000000001

        first_length_squared = first_vector[0]**2 + first_vector[1]**2
        second_length_squared = second_vector[0]**2 + second_vector[1]**2
        return [[], []] if first_length_squared <= 0.000000000001 || second_length_squared <= 0.000000000001

        first_values = [third, fourth].map do |point|
          ((point[0].to_f - first[0].to_f) * first_vector[0] +
            (point[1].to_f - first[1].to_f) * first_vector[1]) / first_length_squared
        end.select { |value| value >= -0.000000001 && value <= 1.000000001 }
        second_values = [first, second].map do |point|
          ((point[0].to_f - third[0].to_f) * second_vector[0] +
            (point[1].to_f - third[1].to_f) * second_vector[1]) / second_length_squared
        end.select { |value| value >= -0.000000001 && value <= 1.000000001 }
        [first_values, second_values]
      end

      def cross2(first, second)
        first[0].to_f * second[1].to_f - first[1].to_f * second[0].to_f
      end

      def production_material_point?(x, y, profile, rectangles)
        point_in_polygon?(x, y, profile) &&
          rectangles.none? { |rectangle| Geometry.inside_rectangle?(x, y, rectangle) }
      end

      def point_in_polygon?(x, y, profile)
        inside = false
        profile.each_with_index do |point, index|
          following = profile[(index + 1) % profile.length]
          y_crosses = (point[1] > y) != (following[1] > y)
          next unless y_crosses

          intersection_x = (following[0] - point[0]) * (y - point[1]) /
                           (following[1] - point[1]).to_f + point[0]
          inside = !inside if x < intersection_x
        end
        inside
      end

      def final_profile_dogbone_targets(profile, audits, tenon_root_entries = [], board_bounds = nil, source_kind = nil,
                                        registered_profile_corners = [], decorative_profile_features = [],
                                        manual_profile_dogbones = [])
        orientation = polygon_area(profile).negative? ? -1.0 : 1.0
        concave = profile.each_index.map do |index|
          concave_corner?(profile, index, orientation)
        end
        classification_bounds = if source_kind == 'selected_legacy_geometry'
                                  dominant_profile_bounds(profile)
                                else
                                  board_bounds || point_bounds(profile)
                                end
        recess_pairs = finished_profile_recess_pairs(profile, concave, classification_bounds)
        targets = {}
        decisions = []
        profile.each_with_index do |corner, index|
          next unless concave[index]

          if decorative_profile_features.any? { |feature| declared_decorative_profile_point?(corner, feature) }
            decisions << corner_decision(corner, index, false, 'declared_decorative_profile')
            next
          end

          registered_owner = registered_profile_corners.find do |feature|
            point_key(feature['corner']) == point_key(corner)
          end
          if registered_owner
            reason = 'registered_external_profile_corner'
            owner = finished_profile_concave_owner(corner, index, nil, reason).merge(
              'feature_type' => registered_owner['type'],
              'feature_uuid' => registered_owner['uuid']
            )
            key = point_key(corner)
            targets[key] = [owner]
            owner['expected_keys'] << key
            decisions << corner_decision(corner, index, true, reason)
            next
          end

          if tenon_root_entries.any? { |entry| point_on_tenon_root?(corner, entry) }
            reason = 'male_tenon_root_confirmed'
            pair = recess_pairs.find { |item| item['indexes'].include?(index) }
            owner = finished_profile_concave_owner(corner, index, pair, reason)
            key = point_key(corner)
            targets[key] = [owner]
            owner['expected_keys'] << key
            decisions << corner_decision(corner, index, true, reason)
            next
          end

          owners = audits.select { |audit| point_on_rectangle_boundary?(corner, audit['rectangle']) }
          if owners.empty?
            pair = recess_pairs.find { |item| item['indexes'].include?(index) }
            manual_key = manual_profile_corner_key(corner)
            if manual_profile_dogbones.include?(manual_key)
              reason = 'manual_customer_confirmed_profile_corner'
              owner = finished_profile_concave_owner(corner, index, pair, reason).merge(
                'feature_type' => 'manual_profile_dogbone',
                'feature_uuid' => "manual:#{manual_key}"
              )
              key = point_key(corner)
              targets[key] = [owner]
              owner['expected_keys'] << key
              decisions << corner_decision(corner, index, true, reason).merge(
                'manual_available' => true, 'manual_selected' => true,
                'manual_key' => manual_key
              )
              next
            end
            reason = if pair
                       'unmarked_recess_not_mortise'
                     else
                       'unmarked_concave_not_mortise'
                     end
            decisions << corner_decision(corner, index, false, reason).merge(
              'manual_available' => true, 'manual_selected' => false,
              'manual_key' => manual_key
            )
            next
          end

          reason = 'machining_marker_confirmed'
          key = point_key(corner)
          targets[key] = owners
          owners.each { |owner| owner['expected_keys'] << key unless owner['expected_keys'].include?(key) }
          decisions << corner_decision(corner, index, true, reason)
        end
        {
          'targets' => targets,
          'audit' => {
            'vertex_count' => profile.length,
            'concave_corner_count' => concave.count(true),
            'rectangular_recess_pair_count' => recess_pairs.length,
            'target_count' => targets.length,
            'corner_decisions' => decisions
          }
        }
      end

      # A declared drawer notch is part of the finished product outline, not a
      # tenon or mortise. Match only the stored notch boundary (including its
      # sampled R-corner arcs), so unrelated concavities remain blocking errors.
      def declared_decorative_profile_point?(corner, feature)
        return false unless feature['type'] == 'drawer_top_notch' && feature['rectangle']

        rectangle = Geometry.normalize_rectangle(feature['rectangle'])
        x = corner[0].to_f
        y = corner[1].to_f
        on_vertical = ((x - rectangle['x0']).abs <= Geometry::EPSILON_MM ||
                       (x - rectangle['x1']).abs <= Geometry::EPSILON_MM) &&
                      within_interval?(y, rectangle['y0'], rectangle['y1'])
        on_horizontal = ((y - rectangle['y0']).abs <= Geometry::EPSILON_MM ||
                         (y - rectangle['y1']).abs <= Geometry::EPSILON_MM) &&
                        within_interval?(x, rectangle['x0'], rectangle['x1'])
        return true if on_vertical || on_horizontal

        Geometry.rounded_top_notch_arcs(feature).values.flatten(1).any? do |point|
          point_key(point) == point_key(corner)
        end
      end

      # A closed rectangular edge recess is identified for diagnostics only.
      # Dogbone eligibility is semantic: saved through boundary-mortise markers
      # and roots of explicitly saved male tenons request cutter relief.
      # Decorative curves and unmarked legacy concavities remain visible in the
      # audit. They never invent machining operations; the customer can opt in
      # to one exact audited corner for the current production session.
      def finished_profile_recess_pairs(profile, concave, core_bounds)
        profile.each_index.each_with_object([]) do |index, result|
          following_index = (index + 1) % profile.length
          next unless concave[index] && concave[following_index]

          first = profile[index]
          second = profile[following_index]
          next if segment_on_core_boundary?(first, second, core_bounds)

          result << {
            'indexes' => [index, following_index],
            'bottom_segment' => [first.dup, second.dup]
          }
        end
      end

      def finished_profile_concave_owner(corner, index, pair, reason)
        {
          'feature_type' => 'compiled_profile',
          'feature_uuid' => 'finished_profile_concave',
          'rectangle_index' => index,
          'corner' => corner.dup,
          'bottom_segment' => pair && pair['bottom_segment'],
          'classification_reason' => reason,
          'expected_keys' => []
        }
      end

      def validate_unmarked_host_corners!(part, profile, classification, settings)
        unmarked = classification.dig('audit', 'corner_decisions').to_a.select do |decision|
          decision['manual_available'] == true
        end
        unmarked.each do |decision|
          index = decision['corner_index'].to_i
          corner = profile[index]
          previous = profile[(index - 1) % profile.length]
          following = profile[(index + 1) % profile.length]
          incoming = segment_length(previous, corner)
          outgoing = segment_length(corner, following)
          first = [previous[0] - corner[0], previous[1] - corner[1]]
          second = [following[0] - corner[0], following[1] - corner[1]]
          cosine = (first[0] * second[0] + first[1] * second[1]) / (incoming * outgoing)
          angle = Math.acos([[cosine, -1.0].max, 1.0].min)
          required = 2.0 * settings['dogbone_radius'].to_f * Math.cos(angle / 2.0)
          decision['incoming_length'] = incoming.round(6)
          decision['outgoing_length'] = outgoing.round(6)
          decision['included_angle'] = (angle * 180.0 / Math::PI).round(3)
          decision['required_shoulder'] = required.round(6)
          decision['manual_fits'] = incoming > required + Geometry::EPSILON_MM &&
                                    outgoing > required + Geometry::EPSILON_MM
          next unless decision['manual_selected'] && !decision['manual_fits']

          # Manual corner choices belong to one preview geometry. Old global
          # settings can outlive that geometry (or an earlier classifier) and
          # must never turn an undersized tessellated arc point into a forced
          # machining target. Keep the finished contour unchanged, remove only
          # the invalid manual target, and expose the rejection in the audit so
          # the workbench can discard the stale key deterministically.
          key = point_key(corner)
          owners = classification['targets'][key]
          if Array(owners).all? do |owner|
               owner['classification_reason'] == 'manual_customer_confirmed_profile_corner'
             end
            classification['targets'].delete(key)
          end
          decision['target'] = false
          decision['manual_selected'] = false
          decision['manual_rejected'] = true
          decision['reason'] = 'manual_profile_dogbone_rejected_insufficient_shoulder'
        end
        classification['audit']['manual_candidate_count'] = unmarked.length
        classification['audit']['manual_selected_count'] = unmarked.count { |decision| decision['manual_selected'] }
        classification['audit']['manual_rejected_count'] = unmarked.count { |decision| decision['manual_rejected'] }
        classification['audit']['target_count'] = classification['targets'].length
        classification['audit']['manual_default'] = 'skip_without_dogbone'
      end

      def manual_profile_dogbone_keys(settings, part_id)
        values = settings.fetch('manual_profile_dogbones', {})
        selected = values.is_a?(Hash) ? values[part_id.to_s] : nil
        Array(selected).map(&:to_s).uniq
      end

      def manual_profile_corner_key(corner)
        format('%.6f,%.6f', corner[0].to_f, corner[1].to_f)
      end

      def segment_length(first, second)
        Math.sqrt((second[0] - first[0])**2 + (second[1] - first[1])**2)
      end

      def format_mm(value)
        rounded = value.to_f.round(3)
        rounded == rounded.to_i ? rounded.to_i.to_s : rounded.to_s
      end

      def corner_decision(corner, index, target, reason)
        {
          'corner_index' => index, 'corner' => corner.dup,
          'target' => target, 'reason' => reason
        }
      end

      def segment_on_core_boundary?(first, second, bounds)
        return false unless bounds

        if (first[0] - second[0]).abs <= Geometry::EPSILON_MM
          %w[x0 x1].any? { |key| (first[0] - bounds[key].to_f).abs <= Geometry::EPSILON_MM }
        elsif (first[1] - second[1]).abs <= Geometry::EPSILON_MM
          %w[y0 y1].any? { |key| (first[1] - bounds[key].to_f).abs <= Geometry::EPSILON_MM }
        else
          false
        end
      end

      def dominant_profile_bounds(profile)
        bounds = point_bounds(profile)
        center_x = (bounds['x0'] + bounds['x1']) / 2.0
        center_y = (bounds['y0'] + bounds['y1']) / 2.0
        vertical = Hash.new(0.0)
        horizontal = Hash.new(0.0)
        profile.each_with_index do |point, index|
          following = profile[(index + 1) % profile.length]
          if (point[0] - following[0]).abs <= Geometry::EPSILON_MM
            vertical[point[0].round(6)] += (point[1] - following[1]).abs
          elsif (point[1] - following[1]).abs <= Geometry::EPSILON_MM
            horizontal[point[1].round(6)] += (point[0] - following[0]).abs
          end
        end
        result = {
          'x0' => dominant_coordinate(vertical, ->(value) { value <= center_x }, :min),
          'x1' => dominant_coordinate(vertical, ->(value) { value >= center_x }, :max),
          'y0' => dominant_coordinate(horizontal, ->(value) { value <= center_y }, :min),
          'y1' => dominant_coordinate(horizontal, ->(value) { value >= center_y }, :max)
        }
        result.values.any?(&:nil?) ? nil : result
      end

      def dominant_coordinate(lengths, selector, tie_direction)
        candidates = lengths.select { |coordinate, _length| selector.call(coordinate) }
        winner = candidates.max_by do |coordinate, length|
          tie = tie_direction == :min ? -coordinate : coordinate
          [length, tie]
        end
        winner && winner.first
      end

      def concave_corner?(profile, index, orientation)
        previous = profile[(index - 1) % profile.length]
        corner = profile[index]
        following = profile[(index + 1) % profile.length]
        incoming = [corner[0] - previous[0], corner[1] - previous[1]]
        outgoing = [following[0] - corner[0], following[1] - corner[1]]
        cross = incoming[0] * outgoing[1] - incoming[1] * outgoing[0]
        cross * orientation < -0.0001
      end

      def point_on_rectangle_boundary?(point, rectangle)
        x, y = point
        horizontal = within_interval?(x, rectangle['x0'], rectangle['x1']) &&
                     ((y - rectangle['y0']).abs <= Geometry::EPSILON_MM ||
                      (y - rectangle['y1']).abs <= Geometry::EPSILON_MM)
        vertical = within_interval?(y, rectangle['y0'], rectangle['y1']) &&
                   ((x - rectangle['x0']).abs <= Geometry::EPSILON_MM ||
                    (x - rectangle['x1']).abs <= Geometry::EPSILON_MM)
        horizontal || vertical
      end

      def point_on_tenon_root?(point, entry)
        rectangle = entry.fetch('rectangle')
        side = entry.fetch('root_side')
        case side
        when 'x0', 'x1'
          nearly_equal?(point[0], rectangle[side]) &&
            (nearly_equal?(point[1], rectangle['y0']) || nearly_equal?(point[1], rectangle['y1']))
        when 'y0', 'y1'
          nearly_equal?(point[1], rectangle[side]) &&
            (nearly_equal?(point[0], rectangle['x0']) || nearly_equal?(point[0], rectangle['x1']))
        else
          false
        end
      end

      def within_interval?(value, first, second)
        low, high = [first, second].minmax
        value >= low - Geometry::EPSILON_MM && value <= high + Geometry::EPSILON_MM
      end

      def normalize_profile(profile)
        points = profile.map { |point| [point[0].to_f.round(6), point[1].to_f.round(6)] }
        raise ParameterError, '板件最终净轮廓无效' if points.length < 4

        points
      end

      def validate_finished_profile!(profile, closed, part_id, features = [])
        raise ParameterError, "板件#{part_id}真实二维轮廓未闭合" unless closed
        raise ParameterError, "板件#{part_id}真实二维轮廓面积无效" if polygon_area(profile).abs <= Geometry::EPSILON_MM

        profile.each_with_index do |point, index|
          following = profile[(index + 1) % profile.length]
          if point_key(point) == point_key(following)
            raise ParameterError, "板件#{part_id}真实二维轮廓含零长度线"
          end
        end
        segments = profile.each_index.map do |index|
          [profile[index], profile[(index + 1) % profile.length]]
        end
        segments.each_with_index do |first, first_index|
          segments.each_with_index do |second, second_index|
            next if second_index <= first_index
            next if second_index == first_index + 1
            next if first_index.zero? && second_index == segments.length - 1
            next unless profile_segments_intersect?(first, second)

            raise ParameterError, "板件#{part_id}真实二维轮廓存在自交或重合线"
          end
        end
      end

      def declared_curve_segment?(first, second, features)
        Array(features).any? do |feature|
          next false unless feature['type'] == 'drawer_top_notch' && feature.fetch('radius', 0.0).to_f.positive?

          Geometry.rounded_top_notch_arcs(feature).values.any? do |arc|
            arc.each_cons(2).any? do |a, b|
              (point_key(first) == point_key(a) && point_key(second) == point_key(b)) ||
                (point_key(first) == point_key(b) && point_key(second) == point_key(a))
            end
          end
        end
      end

      def profile_segments_intersect?(first, second)
        a, b = first
        c, d = second
        ab_c = cross_product(a, b, c)
        ab_d = cross_product(a, b, d)
        cd_a = cross_product(c, d, a)
        cd_b = cross_product(c, d, b)
        return true if ab_c.abs <= Geometry::EPSILON_MM && point_on_segment?(c, a, b)
        return true if ab_d.abs <= Geometry::EPSILON_MM && point_on_segment?(d, a, b)
        return true if cd_a.abs <= Geometry::EPSILON_MM && point_on_segment?(a, c, d)
        return true if cd_b.abs <= Geometry::EPSILON_MM && point_on_segment?(b, c, d)

        (ab_c.positive? != ab_d.positive?) && (cd_a.positive? != cd_b.positive?)
      end

      def cross_product(first, second, point)
        (second[0] - first[0]) * (point[1] - first[1]) -
          (second[1] - first[1]) * (point[0] - first[0])
      end

      def point_on_segment?(point, first, second)
        within_interval?(point[0], first[0], second[0]) &&
          within_interval?(point[1], first[1], second[1])
      end

      def intervals_overlap?(first_a, first_b, second_a, second_b)
        first_low, first_high = [first_a, first_b].minmax
        second_low, second_high = [second_a, second_b].minmax
        [first_high, second_high].min >= [first_low, second_low].max - Geometry::EPSILON_MM
      end

      def point_bounds(points)
        xs = points.map(&:first)
        ys = points.map(&:last)
        { 'x0' => xs.min, 'x1' => xs.max, 'y0' => ys.min, 'y1' => ys.max }
      end

      def point_key(point)
        [point[0].to_f.round(6), point[1].to_f.round(6)]
      end

      def polygon_area(points)
        points.each_with_index.sum do |point, index|
          following = points[(index + 1) % points.length]
          point[0] * following[1] - following[0] * point[1]
        end / 2.0
      end
    end
  end
end
