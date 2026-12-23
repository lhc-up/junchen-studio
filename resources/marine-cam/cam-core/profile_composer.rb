# frozen_string_literal: true

require_relative 'rectilinear_profile_composer' unless defined?(OceanBoard::Joinery::RectilinearProfileComposer)
require_relative 'round_corner' unless defined?(OceanBoard::Joinery::RoundCorner)

module OceanBoard
  module Joinery
    # Applies boundary-owned operations to a real stored profile.  Every edit
    # must resolve to one straight owner segment; arcs and unrelated decorative
    # edges are never replaced by a theoretical rectangle.
    module ProfileComposer
      EPSILON_MM = BoardProfile::EPSILON_MM
      BOUNDARY_TYPES = %w[
        paired_tenon open_tenon half_hidden_tenon hidden_tenon face_mortise
        through_slot drawer_top_notch interlocking_slot manual_interlocking_slot
        dovetail_tail dovetail_socket rounded_corners
      ].freeze
      module_function

      def compose(base_profile, board, features, include_sliding_projection = false)
        profile = BoardProfile.deep_copy(BoardProfile.normalize(base_profile))
        baked = profile['baked_feature_uuids']
        active = Array(features).reject { |feature| baked.include?(feature['uuid'].to_s) }

        rounded = active.select { |feature| feature['type'] == 'rounded_corners' }
        profile = RoundCorner.apply(profile, board, rounded.last) unless rounded.empty?
        active = active.reject { |feature| feature['type'] == 'rounded_corners' }

        # One real rectangular board is one material region. Resolve all
        # straight-joint shoulders, full-thickness tenons and boundary cuts in
        # a single topology pass so feature order cannot create backtracking
        # connector lines. Curved/arbitrary profiles deliberately bypass this
        # engine and retain the local true-profile composer below.
        region_result = RectilinearProfileComposer.compose(profile, board, active)
        if region_result
          profile = region_result['profile']
          consumed = region_result['consumed_object_ids']
          active = active.reject { |feature| consumed.include?(feature.object_id) }
        end

        active.each do |feature|
          next unless %w[paired_tenon dovetail_tail].include?(feature['type'])

          trim_feature_edge!(profile, feature, board)
        end
        boundary_application_order(active).each do |feature|
          apply_boundary_feature!(profile, board, feature, include_sliding_projection)
        end
        BoardProfile.normalize(profile)
      end

      def boundary_feature_uuids(features)
        Array(features).filter_map do |feature|
          feature['uuid'].to_s if BOUNDARY_TYPES.include?(feature['type']) && !feature['uuid'].to_s.empty?
        end
      end

      def apply_boundary_feature!(profile, board, feature, include_sliding_projection = false)
        case feature['type']
        when 'paired_tenon'
          Array(feature['boxes']).each do |box|
            next unless full_thickness_box?(box, board)
            apply_rectangle!(profile, box, feature['profile_edge_uuid'], feature['side'])
          end
        when 'open_tenon', 'half_hidden_tenon', 'hidden_tenon'
          return unless full_thickness_feature?(feature, board)
          manual_tenon_rectangles(board, feature).each do |rectangle|
            apply_rectangle!(profile, rectangle, feature['profile_edge_uuid'], feature['side'])
          end
        when 'face_mortise'
          return unless feature['depth'].to_f >= board['thickness'].to_f - EPSILON_MM
          Array(feature['rectangles']).each { |rectangle| apply_rectangle_if_boundary!(profile, rectangle) }
        when 'through_slot'
          slot_rectangles(feature).each { |rectangle| apply_rectangle_if_boundary!(profile, rectangle) }
        when 'drawer_top_notch'
          apply_rectangle_if_boundary!(profile, feature['rectangle']) if feature['rectangle']
        when 'interlocking_slot', 'manual_interlocking_slot'
          apply_rectangle!(profile, feature.fetch('rectangle'), feature['profile_edge_uuid'], feature['side'])
        when 'dovetail_tail'
          return if feature['joint_type'] == 'sliding_dovetail' && !include_sliding_projection

          Array(feature['profiles']).each { |polygon| apply_polygon_if_boundary!(profile, polygon) }
        when 'dovetail_socket'
          return unless feature['depth'].to_f >= board['thickness'].to_f - EPSILON_MM
          Array(feature['profiles']).each do |polygon|
            applied = apply_polygon_if_boundary!(profile, polygon)
            if feature['allow_edge_socket'] && !applied
              raise ParameterError, '顶角燕尾母槽没有落在卯板真实开放边，请重新预检'
            end
          end
        end
      end

      # Some cabinet corners have an explicit structural dependency: the rear
      # tenon first extends the finished perimeter to the back's outer face,
      # then the side tenon owns that newly-created corner strip. Applying the
      # dependent side feature first makes a valid extension look as if it were
      # outside its real edge. Keep this semantic ordering in the profile layer
      # instead of weakening edge ownership or falling back to a rectangle.
      def boundary_application_order(features)
        Array(features).each_with_index.sort_by do |feature, index|
          dependent = feature['rear_corner_extension'].to_f > EPSILON_MM ||
            feature['corner_policy'].to_s == 'bottom_panel_owns_rear_corner'
          [dependent ? 1 : 0, index]
        end.map(&:first)
      end

      def trim_feature_edge!(profile, feature, board)
        trim = feature['trim']
        return if trim.nil?

        edge = resolve_owned_edge(profile, feature['profile_edge_uuid'], feature['side'], board)
        return if (edge_coordinate(edge, feature['side']) - trim.to_f).abs <= EPSILON_MM

        replace_with_trimmed_edge!(profile, edge, feature['side'], trim.to_f)
      end

      def apply_rectangle_if_boundary!(profile, raw_rectangle)
        rectangle = normalize_rectangle(raw_rectangle)
        candidate = boundary_candidate(profile, rectangle)
        return false unless candidate

        replace_with_detour!(profile, candidate['segment'], candidate['axis'], candidate['u0'],
                             candidate['u1'], candidate['opposite'])
        true
      end

      def apply_rectangle!(profile, raw_rectangle, owner_uuid = nil, side = nil)
        rectangle = normalize_rectangle(raw_rectangle)
        candidate = boundary_candidate(profile, rectangle, owner_uuid, side)
        unless candidate
          raise ParameterError, '榫卯加工未落在真实直线接合边；曲线边和装饰凹口不会被矩形规则替换'
        end
        replace_with_detour!(profile, candidate['segment'], candidate['axis'], candidate['u0'],
                             candidate['u1'], candidate['opposite'])
      end

      def apply_polygon_if_boundary!(profile, raw_polygon)
        polygon = Array(raw_polygon).map { |point| BoardProfile.normalize_point(point) }
        return false if polygon.length < 3
        # A boundary polygon must expose one complete axis-aligned mouth.  The
        # remaining vertices become the real detour in their supplied order.
        polygon.each_index do |index|
          first = polygon[index]
          second = polygon[(index + 1) % polygon.length]
          axis = axis_aligned(first, second)
          next if axis.nil?

          segment = find_collinear_segment(profile, first, second)
          next unless segment

          path = polygon.rotate(index)
          unless same_direction?(segment, first, second)
            reversed = polygon.reverse
            start_index = reversed.index { |point| BoardProfile.same_point?(point, second) }
            path = reversed.rotate(start_index)
          end
          replace_with_path!(profile, segment, path)
          return true
        end
        false
      end

      def boundary_candidate(profile, rectangle, owner_uuid = nil, side = nil)
        segments = profile['segments'].select { |segment| segment['kind'] == 'line' }
        segments.select! { |segment| segment['owner_uuid'].to_s == owner_uuid.to_s } unless owner_uuid.to_s.empty?
        sides = [
          [0, rectangle['x0'], rectangle['x1'], rectangle['y0'], rectangle['y1']],
          [0, rectangle['x1'], rectangle['x0'], rectangle['y0'], rectangle['y1']],
          [1, rectangle['y0'], rectangle['y1'], rectangle['x0'], rectangle['x1']],
          [1, rectangle['y1'], rectangle['y0'], rectangle['x0'], rectangle['x1']]
        ]
        sides.select! { |axis, *_rest| side.nil? || side.to_s.start_with?(axis.zero? ? 'x_' : 'y_') }
        sides.each do |axis, boundary, opposite, u0, u1|
          segments.each do |segment|
            next unless segment_axis(segment) == axis
            next unless (segment_coordinate(segment, axis) - boundary).abs <= EPSILON_MM
            next unless interval_contains?(segment_interval(segment, axis), [u0, u1])

            return { 'segment' => segment, 'axis' => axis, 'u0' => u0, 'u1' => u1,
                     'opposite' => opposite }
          end
        end
        nil
      end

      def replace_with_trimmed_edge!(profile, segment, side, trim)
        axis = side.to_s.start_with?('x_') ? 0 : 1
        start_point = segment['start'].dup
        end_point = segment['end'].dup
        moved_start = start_point.dup; moved_start[axis] = trim
        moved_end = end_point.dup; moved_end[axis] = trim
        owner = segment['owner_uuid']
        replacements = []
        replacements << line(start_point, moved_start) unless BoardProfile.same_point?(start_point, moved_start)
        replacements << line(moved_start, moved_end, owner)
        replacements << line(moved_end, end_point) unless BoardProfile.same_point?(moved_end, end_point)
        replace_segment!(profile, segment, replacements)
      end

      def replace_with_detour!(profile, segment, axis, raw_u0, raw_u1, opposite)
        u_axis = axis.zero? ? 1 : 0
        start_point = segment['start']; end_point = segment['end']
        ascending = end_point[u_axis] > start_point[u_axis]
        near_u, far_u = ascending ? [raw_u0.to_f, raw_u1.to_f].minmax : [raw_u0.to_f, raw_u1.to_f].minmax.reverse
        boundary = start_point[axis]
        near = point_for(axis, boundary, near_u)
        far = point_for(axis, boundary, far_u)
        outer_near = point_for(axis, opposite.to_f, near_u)
        outer_far = point_for(axis, opposite.to_f, far_u)
        owner = segment['owner_uuid']
        segment_index = profile['segments'].index(segment)
        raise ParameterError, '真实接合边所有权已失效，请重新预检' unless segment_index

        previous = profile['segments'][(segment_index - 1) % profile['segments'].length]
        following = profile['segments'][(segment_index + 1) % profile['segments'].length]
        near_owner = if BoardProfile.same_point?(near, start_point)
                       inherited_connector_owner(previous, near, outer_near)
                     end
        far_owner = if BoardProfile.same_point?(far, end_point)
                      inherited_connector_owner(following, outer_far, far)
                    end
        replacements = []
        replacements << line(start_point, near, owner) unless BoardProfile.same_point?(start_point, near)
        replacements << line(near, outer_near, near_owner)
        replacements << line(outer_near, outer_far)
        replacements << line(outer_far, far, far_owner)
        replacements << line(far, end_point, owner) unless BoardProfile.same_point?(far, end_point)
        replace_segment!(profile, segment, replacements)
        merge_collinear_owned_lines!(profile)
      end

      # A boundary detour that starts exactly at a real corner creates a
      # straight continuation of the neighbouring edge. Transfer only that
      # neighbour's stable owner UUID; interior detour walls remain unowned.
      def inherited_connector_owner(neighbor, first, second)
        return nil unless neighbor && neighbor['kind'] == 'line'

        neighbor_axis = segment_axis(neighbor)
        connector_axis = axis_aligned(first, second)
        return nil unless neighbor_axis == connector_axis
        return nil unless (segment_coordinate(neighbor, neighbor_axis) - first[neighbor_axis]).abs <= EPSILON_MM

        u_axis = neighbor_axis.zero? ? 1 : 0
        neighbor_direction = neighbor['end'][u_axis].to_f - neighbor['start'][u_axis].to_f
        connector_direction = second[u_axis].to_f - first[u_axis].to_f
        return nil unless neighbor_direction * connector_direction > 0.0

        neighbor['owner_uuid']
      end

      # Merge only adjacent, collinear continuations with the same stable owner.
      # This turns a newly-owned corner connector and its original edge back
      # into one resolvable real edge for the dependent structural feature.
      def merge_collinear_owned_lines!(profile)
        segments = profile['segments']
        loop do
          pair_index = segments.each_index.find do |index|
            following = segments[(index + 1) % segments.length]
            mergeable_owned_lines?(segments[index], following)
          end
          break unless pair_index

          following_index = (pair_index + 1) % segments.length
          current = segments[pair_index]
          following = segments[following_index]
          merged = line(current['start'], following['end'], current['owner_uuid'])
          if following_index.zero?
            segments[0] = merged
            segments.delete_at(pair_index)
          else
            segments[pair_index, 2] = [merged]
          end
        end
        profile
      end

      def mergeable_owned_lines?(first, second)
        return false unless first && second
        return false unless first['kind'] == 'line' && second['kind'] == 'line'
        return false if first['owner_uuid'].to_s.empty? || first['owner_uuid'].to_s != second['owner_uuid'].to_s
        return false unless BoardProfile.same_point?(first['end'], second['start'])

        axis = segment_axis(first)
        return false unless axis && axis == segment_axis(second)
        return false unless (segment_coordinate(first, axis) - segment_coordinate(second, axis)).abs <= EPSILON_MM

        u_axis = axis.zero? ? 1 : 0
        first_direction = first['end'][u_axis].to_f - first['start'][u_axis].to_f
        second_direction = second['end'][u_axis].to_f - second['start'][u_axis].to_f
        first_direction * second_direction > 0.0
      end

      def replace_with_path!(profile, segment, polygon_path)
        owner = segment['owner_uuid']
        start_point = segment['start']; end_point = segment['end']
        mouth_start = polygon_path[0]; mouth_end = polygon_path[1]
        replacements = []
        replacements << line(start_point, mouth_start, owner) unless BoardProfile.same_point?(start_point, mouth_start)
        # polygon_path[0] -> polygon_path[1] is the mouth that lies on the
        # owned board edge. Replace that mouth with the other way around the
        # polygon: mouth_start -> last -> ... -> mouth_end.
        detour = [mouth_start] + polygon_path[2..].reverse + [mouth_end]
        detour.each_cons(2) { |first, second| replacements << line(first, second) }
        replacements << line(mouth_end, end_point, owner) unless BoardProfile.same_point?(mouth_end, end_point)
        replace_segment!(profile, segment, replacements)
      end

      def replace_segment!(profile, segment, replacements)
        index = profile['segments'].index(segment)
        raise ParameterError, '真实接合边所有权已失效，请重新预检' unless index

        profile['segments'][index, 1] = replacements.reject do |replacement|
          BoardProfile.same_point?(replacement['start'], replacement['end'])
        end
      end

      def resolve_owned_edge(profile, owner_uuid, side, board)
        matches = profile['segments'].select do |segment|
          segment['kind'] == 'line' &&
            (!owner_uuid.to_s.empty? ? segment['owner_uuid'].to_s == owner_uuid.to_s : side_match?(segment, side, board))
        end
        raise ParameterError, '找不到榫卯对应的真实直线接合边；请重新预检板件轮廓' unless matches.length == 1

        matches.first
      end

      def side_match?(segment, side, board)
        axis = segment_axis(segment)
        return false if axis.nil?
        expected_axis = side.to_s.start_with?('x_') ? 0 : 1
        return false unless axis == expected_axis

        coordinate = segment_coordinate(segment, axis)
        expected = case side.to_s
                   when 'x_min', 'y_min' then 0.0
                   when 'x_max' then board['length'].to_f
                   when 'y_max' then board['width'].to_f
                   end
        (coordinate - expected).abs <= EPSILON_MM
      end

      def edge_coordinate(segment, side)
        axis = side.to_s.start_with?('x_') ? 0 : 1
        segment['start'][axis].to_f
      end

      def find_collinear_segment(profile, first, second)
        axis = axis_aligned(first, second)
        return nil if axis.nil?
        profile['segments'].find do |segment|
          segment['kind'] == 'line' && segment_axis(segment) == axis &&
            (segment_coordinate(segment, axis) - first[axis]).abs <= EPSILON_MM &&
            interval_contains?(segment_interval(segment, axis), [first[1 - axis], second[1 - axis]])
        end
      end

      def same_direction?(segment, first, second)
        axis = segment_axis(segment)
        u_axis = axis.zero? ? 1 : 0
        (segment['end'][u_axis] - segment['start'][u_axis]) * (second[u_axis] - first[u_axis]) > 0.0
      end

      def axis_aligned(first, second)
        return 0 if (first[0] - second[0]).abs <= EPSILON_MM
        return 1 if (first[1] - second[1]).abs <= EPSILON_MM

        nil
      end

      def segment_axis(segment)
        axis_aligned(segment['start'], segment['end'])
      end

      def segment_coordinate(segment, axis)
        segment['start'][axis].to_f
      end

      def segment_interval(segment, axis)
        u_axis = axis.zero? ? 1 : 0
        [segment['start'][u_axis].to_f, segment['end'][u_axis].to_f].minmax
      end

      def interval_contains?(container, requested)
        low, high = requested.map(&:to_f).minmax
        low >= container[0] - EPSILON_MM && high <= container[1] + EPSILON_MM
      end

      def point_for(axis, coordinate, u)
        axis.zero? ? [coordinate.to_f.round(6), u.to_f.round(6)] :
          [u.to_f.round(6), coordinate.to_f.round(6)]
      end

      def line(first, second, owner = nil)
        BoardProfile.make_line(first, second, 0, owner)
      end

      def normalize_rectangle(value)
        source = Core.stringify_keys(value || {})
        x0, x1 = [Core.number(source.fetch('x0'), '矩形x0'), Core.number(source.fetch('x1'), '矩形x1')].minmax
        y0, y1 = [Core.number(source.fetch('y0'), '矩形y0'), Core.number(source.fetch('y1'), '矩形y1')].minmax
        raise ParameterError, '榫卯矩形尺寸无效' if x1 - x0 <= EPSILON_MM || y1 - y0 <= EPSILON_MM

        { 'x0' => x0, 'x1' => x1, 'y0' => y0, 'y1' => y1 }
      end

      def full_thickness_feature?(feature, board)
        feature.fetch('z_offset', 0.0).to_f <= EPSILON_MM &&
          feature.fetch('z_height', board['thickness']).to_f >= board['thickness'].to_f - EPSILON_MM
      end

      def full_thickness_box?(box, board)
        box.fetch('z0', 0.0).to_f <= EPSILON_MM &&
          box.fetch('z1', board['thickness']).to_f >= board['thickness'].to_f - EPSILON_MM
      end

      def manual_tenon_rectangles(board, feature)
        outer = feature['edge_outer']
        Array(feature['centers']).map do |center|
          half = feature['actual_width'].to_f / 2.0
          projection = feature['projection'].to_f
          case feature['side']
          when 'x_max'
            x = outer.nil? ? board['length'].to_f : outer.to_f
            { 'x0' => x, 'x1' => x + projection, 'y0' => center - half, 'y1' => center + half }
          when 'x_min'
            x = outer.nil? ? 0.0 : outer.to_f
            { 'x0' => x - projection, 'x1' => x, 'y0' => center - half, 'y1' => center + half }
          when 'y_max'
            y = outer.nil? ? board['width'].to_f : outer.to_f
            { 'x0' => center - half, 'x1' => center + half, 'y0' => y, 'y1' => y + projection }
          when 'y_min'
            y = outer.nil? ? 0.0 : outer.to_f
            { 'x0' => center - half, 'x1' => center + half, 'y0' => y - projection, 'y1' => y }
          end
        end.compact
      end

      def slot_rectangles(feature)
        Array(feature['centers']).map do |center|
          {
            'x0' => feature['x'].to_f - feature['length'].to_f / 2.0,
            'x1' => feature['x'].to_f + feature['length'].to_f / 2.0,
            'y0' => center.to_f - feature['actual_width'].to_f / 2.0,
            'y1' => center.to_f + feature['actual_width'].to_f / 2.0
          }
        end
      end
    end
  end
end
