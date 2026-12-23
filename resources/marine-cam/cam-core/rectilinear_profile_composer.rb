# frozen_string_literal: true

require_relative 'rectilinear_region' unless defined?(OceanBoard::Joinery::RectilinearRegion)

module OceanBoard
  module Joinery
    # Converts all axis-aligned full-thickness boundary operations on one real
    # stored rectangle into a single material-region solve.  The original
    # stored profile remains the source of truth; theoretical board dimensions
    # are never used to replace a curve or an arbitrary customer contour.
    module RectilinearProfileComposer
      EPSILON_MM = BoardProfile::EPSILON_MM
      FEATURE_TYPES = %w[
        paired_tenon open_tenon half_hidden_tenon hidden_tenon
        face_mortise through_slot drawer_top_notch manual_interlocking_slot
      ].freeze
      SIDES = %w[x_min x_max y_min y_max].freeze
      # Production geometry contract. This identifier may change only with an
      # explicit profile migration and the paired preservation/penetration
      # contract tests. Unrelated UI, CAD, allowance or release work must not
      # alter boundary-opening ownership.
      BOUNDARY_OPENING_OWNERSHIP_CONTRACT = 'feature_sibling_dominant_boundary_v1'.freeze
      module_function

      # Returns nil unless the current real profile is exactly one rectangle.
      # When active, all rectilinear feature objects are consumed together and
      # the caller may safely apply only the remaining curve/polygon systems.
      def compose(profile, board, features)
        rectangle = rectangle_definition(profile)
        candidates = Array(features).select { |feature| FEATURE_TYPES.include?(feature['type']) }
        return nil unless rectangle && !candidates.empty?

        verify_feature_ownership!(rectangle, candidates)
        bounds = trimmed_bounds(rectangle['bounds'], candidates)
        additions = additions_for(rectangle['bounds'], board, candidates)
        subtractions = subtractions_for(bounds, board, candidates, additions)
        points = RectilinearRegion.trace(bounds, additions, subtractions)
        {
          'profile' => document_from_points(profile, points, bounds, rectangle['owners']),
          'consumed_object_ids' => candidates.map(&:object_id)
        }
      end

      def rectangle_definition(profile)
        document = BoardProfile.normalize(profile)
        segments = document['segments']
        return nil unless segments.length == 4 && segments.all? { |segment| segment['kind'] == 'line' }

        points = BoardProfile.points(document)
        return nil unless points.length == 4
        xs = points.map(&:first).uniq.sort
        ys = points.map(&:last).uniq.sort
        return nil unless xs.length == 2 && ys.length == 2
        corners = [[xs[0], ys[0]], [xs[1], ys[0]], [xs[1], ys[1]], [xs[0], ys[1]]]
        return nil unless points.all? { |point| corners.any? { |corner| BoardProfile.same_point?(point, corner) } }

        bounds = { 'x0' => xs[0], 'x1' => xs[1], 'y0' => ys[0], 'y1' => ys[1] }
        owners = {}
        segments.each do |segment|
          side = segment_side(segment, bounds)
          return nil unless side && !owners.key?(side)
          owners[side] = segment['owner_uuid']
        end
        return nil unless owners.keys.sort == SIDES.sort
        { 'bounds' => bounds, 'owners' => owners }
      rescue ParameterError
        nil
      end

      def verify_feature_ownership!(rectangle, features)
        features.each do |feature|
          next unless %w[
            paired_tenon open_tenon half_hidden_tenon hidden_tenon manual_interlocking_slot
          ].include?(feature['type'])
          side = feature['side'].to_s
          raise ParameterError, '直榫缺少有效接合边方向' unless SIDES.include?(side)
          expected = rectangle['owners'][side].to_s
          requested = feature['profile_edge_uuid'].to_s
          next if requested.empty? || requested == expected
          raise ParameterError, '直榫对应的真实接合边所有权已变化，请重新预检'
        end
      end

      def trimmed_bounds(base_bounds, features)
        bounds = base_bounds.transform_values(&:to_f)
        features.select { |feature| feature['type'] == 'paired_tenon' && !feature['trim'].nil? }.each do |feature|
          trim = finite_number(feature['trim'], '榫肩位置')
          case feature['side']
          when 'x_min' then bounds['x0'] = [bounds['x0'], trim].max
          when 'x_max' then bounds['x1'] = [bounds['x1'], trim].min
          when 'y_min' then bounds['y0'] = [bounds['y0'], trim].max
          when 'y_max' then bounds['y1'] = [bounds['y1'], trim].min
          end
        end
        if bounds['x1'] - bounds['x0'] <= EPSILON_MM || bounds['y1'] - bounds['y0'] <= EPSILON_MM
          raise ParameterError, '榫肩加工导致板件真实基体尺寸无效'
        end
        bounds.transform_values { |value| value.round(6) }
      end

      def additions_for(base_bounds, board, features)
        features.flat_map do |feature|
          case feature['type']
          when 'paired_tenon'
            Array(feature['boxes']).filter_map do |box|
              box_rectangle(box) if full_thickness_box?(box, board)
            end
          when 'open_tenon', 'half_hidden_tenon', 'hidden_tenon'
            full_thickness_feature?(feature, board) ? manual_tenon_rectangles(base_bounds, feature) : []
          else
            []
          end
        end
      end

      def subtractions_for(bounds, board, features, additions = [])
        features.flat_map do |feature|
          rectangles = case feature['type']
                       when 'face_mortise'
                         through_feature?(feature, board) ? Array(feature['rectangles']) : []
                       when 'through_slot'
                         slot_rectangles(feature)
                        when 'drawer_top_notch'
                          feature['rectangle'] ? [feature['rectangle']] : []
                        when 'manual_interlocking_slot'
                          [feature.fetch('rectangle')]
                       else
                         []
                       end
          boundary_rectangles = rectangles.filter_map do |rectangle|
            normalized = RectilinearRegion.normalize_rectangle(rectangle, '贯穿卯口')
            normalized if boundary_rectangle?(normalized, bounds)
          end
          open_sides = feature_open_boundary_sides(boundary_rectangles, bounds)
          boundary_rectangles.map do |normalized|
            rectangle_open_sides = rectangle_boundary_sides(normalized, bounds) & open_sides
            extend_through_boundary_additions(normalized, bounds, additions, rectangle_open_sides)
          end
        end
      end

      # One joint feature can contain several slots along one physical board
      # edge.  A terminal slot may also happen to touch a perpendicular corner,
      # but that contact does not make the slot open through the neighbouring
      # edge.  Treat the boundary side shared by the largest number of sibling
      # rectangles as the feature's actual opening direction.
      def feature_open_boundary_sides(rectangles, bounds)
        counts = Hash.new(0)
        Array(rectangles).each do |rectangle|
          rectangle_boundary_sides(rectangle, bounds).each { |side| counts[side] += 1 }
        end
        return [] if counts.empty?

        maximum = counts.values.max
        counts.filter_map { |side, count| side if count == maximum }
      end

      def rectangle_boundary_sides(rectangle, bounds)
        sides = []
        sides << 'x0' if rectangle['x0'] <= bounds['x0'] + EPSILON_MM
        sides << 'x1' if rectangle['x1'] >= bounds['x1'] - EPSILON_MM
        sides << 'y0' if rectangle['y0'] <= bounds['y0'] + EPSILON_MM
        sides << 'y1' if rectangle['y1'] >= bounds['y1'] - EPSILON_MM
        sides
      end

      # A through-cut that opens on a finished board edge must also cut through
      # any tenon material which extends that same edge.  Otherwise the base
      # subtraction stops at the old rectangle while the overlapping outer
      # tenon remains as a disconnected island.  Raised bottoms expose this
      # generally: their back mortises can cross a side-tenon band at either
      # end of the back panel.
      def extend_through_boundary_additions(rectangle, bounds, additions, open_sides = nil)
        open_sides ||= rectangle_boundary_sides(rectangle, bounds)
        result = rectangle.dup
        if open_sides.include?('x0')
          touching = additions.select do |addition|
            addition['x0'] < bounds['x0'] - EPSILON_MM &&
              addition['x1'] >= bounds['x0'] - EPSILON_MM &&
              intervals_overlap?(rectangle['y0'], rectangle['y1'], addition['y0'], addition['y1'])
          end
          result['x0'] = ([result['x0']] + touching.map { |item| item['x0'] }).min
        end
        if open_sides.include?('x1')
          touching = additions.select do |addition|
            addition['x1'] > bounds['x1'] + EPSILON_MM &&
              addition['x0'] <= bounds['x1'] + EPSILON_MM &&
              intervals_overlap?(rectangle['y0'], rectangle['y1'], addition['y0'], addition['y1'])
          end
          result['x1'] = ([result['x1']] + touching.map { |item| item['x1'] }).max
        end
        if open_sides.include?('y0')
          touching = additions.select do |addition|
            addition['y0'] < bounds['y0'] - EPSILON_MM &&
              addition['y1'] >= bounds['y0'] - EPSILON_MM &&
              intervals_overlap?(rectangle['x0'], rectangle['x1'], addition['x0'], addition['x1'])
          end
          result['y0'] = ([result['y0']] + touching.map { |item| item['y0'] }).min
        end
        if open_sides.include?('y1')
          touching = additions.select do |addition|
            addition['y1'] > bounds['y1'] + EPSILON_MM &&
              addition['y0'] <= bounds['y1'] + EPSILON_MM &&
              intervals_overlap?(rectangle['x0'], rectangle['x1'], addition['x0'], addition['x1'])
          end
          result['y1'] = ([result['y1']] + touching.map { |item| item['y1'] }).max
        end
        result.transform_values { |value| value.to_f.round(6) }
      end

      def intervals_overlap?(a0, a1, b0, b1)
        [a1.to_f, b1.to_f].min - [a0.to_f, b0.to_f].max > EPSILON_MM
      end

      def document_from_points(base_profile, points, effective_bounds, owners)
        base = BoardProfile.normalize(base_profile)
        segments = points.each_index.map do |index|
          first = points[index]
          second = points[(index + 1) % points.length]
          owner = effective_owner(first, second, effective_bounds, owners)
          BoardProfile.make_line(first, second, index, owner)
        end
        BoardProfile.normalize(
          'format_version' => BoardProfile::FORMAT_VERSION,
          'source' => 'rectilinear_region_composed',
          'segments' => segments,
          'baked_feature_uuids' => base['baked_feature_uuids']
        )
      end

      # Only the effective trimmed base lines inherit stable source ownership.
      # Outer tenon tips and connector shoulders are feature geometry and must
      # not masquerade as the original real edge.
      def effective_owner(first, second, bounds, owners)
        return owners['x_min'] if vertical_at?(first, second, bounds['x0'])
        return owners['x_max'] if vertical_at?(first, second, bounds['x1'])
        return owners['y_min'] if horizontal_at?(first, second, bounds['y0'])
        return owners['y_max'] if horizontal_at?(first, second, bounds['y1'])
        nil
      end

      def segment_side(segment, bounds)
        first = segment['start']; second = segment['end']
        return 'x_min' if vertical_at?(first, second, bounds['x0'])
        return 'x_max' if vertical_at?(first, second, bounds['x1'])
        return 'y_min' if horizontal_at?(first, second, bounds['y0'])
        return 'y_max' if horizontal_at?(first, second, bounds['y1'])
        nil
      end

      def manual_tenon_rectangles(bounds, feature)
        outer = feature['edge_outer']
        Array(feature['centers']).map do |center|
          half = finite_number(feature['actual_width'], '榫头实际宽度') / 2.0
          projection = finite_number(feature['projection'], '榫头伸出量')
          coordinate = finite_number(center, '榫头中心')
          case feature['side']
          when 'x_max'
            x = outer.nil? ? bounds['x1'] : finite_number(outer, '真实端面坐标')
            rectangle(x, x + projection, coordinate - half, coordinate + half)
          when 'x_min'
            x = outer.nil? ? bounds['x0'] : finite_number(outer, '真实端面坐标')
            rectangle(x - projection, x, coordinate - half, coordinate + half)
          when 'y_max'
            y = outer.nil? ? bounds['y1'] : finite_number(outer, '真实端面坐标')
            rectangle(coordinate - half, coordinate + half, y, y + projection)
          when 'y_min'
            y = outer.nil? ? bounds['y0'] : finite_number(outer, '真实端面坐标')
            rectangle(coordinate - half, coordinate + half, y - projection, y)
          end
        end.compact
      end

      def slot_rectangles(feature)
        length = finite_number(feature['length'], '槽长')
        center_x = finite_number(feature['x'], '槽中心X')
        width = finite_number(feature['actual_width'], '槽实际宽度')
        Array(feature['centers']).map do |center|
          center_y = finite_number(center, '槽中心Y')
          rectangle(center_x - length / 2.0, center_x + length / 2.0,
                    center_y - width / 2.0, center_y + width / 2.0)
        end
      end

      def box_rectangle(box)
        rectangle(box['x0'], box['x1'], box['y0'], box['y1'])
      end

      def rectangle(x0, x1, y0, y1)
        { 'x0' => x0.to_f, 'x1' => x1.to_f, 'y0' => y0.to_f, 'y1' => y1.to_f }
      end

      def boundary_rectangle?(rectangle, bounds)
        rectangle['x0'] <= bounds['x0'] + EPSILON_MM || rectangle['x1'] >= bounds['x1'] - EPSILON_MM ||
          rectangle['y0'] <= bounds['y0'] + EPSILON_MM || rectangle['y1'] >= bounds['y1'] - EPSILON_MM
      end

      def full_thickness_feature?(feature, board)
        feature.fetch('z_offset', 0.0).to_f <= EPSILON_MM &&
          feature.fetch('z_height', board['thickness']).to_f >= board['thickness'].to_f - EPSILON_MM
      end

      def full_thickness_box?(box, board)
        box.fetch('z0', 0.0).to_f <= EPSILON_MM &&
          box.fetch('z1', board['thickness']).to_f >= board['thickness'].to_f - EPSILON_MM
      end

      def through_feature?(feature, board)
        feature['joint_type'] == 'open' || feature['depth'].to_f >= board['thickness'].to_f - EPSILON_MM
      end

      def vertical_at?(first, second, x)
        (first[0] - second[0]).abs <= EPSILON_MM && (first[0] - x).abs <= EPSILON_MM
      end

      def horizontal_at?(first, second, y)
        (first[1] - second[1]).abs <= EPSILON_MM && (first[1] - y).abs <= EPSILON_MM
      end

      def finite_number(value, label)
        number = Float(value)
        raise ParameterError, "#{label}必须是有限数值" unless number.finite?
        number
      rescue ArgumentError, TypeError
        raise ParameterError, "#{label}必须是数值"
      end
    end
  end
end
