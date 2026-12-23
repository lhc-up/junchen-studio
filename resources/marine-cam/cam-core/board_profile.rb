# frozen_string_literal: true

require 'digest'

module OceanBoard
  module Joinery
    # Stable, definition-local ownership for a board's real broad-face perimeter.
    # The document stores geometry values only; SketchUp Face/Edge persistent IDs
    # are deliberately excluded because a rebuild invalidates those entities.
    module BoardProfile
      FORMAT_VERSION = 1
      EPSILON_MM = 0.001
      module_function

      def rectangle(board)
        points = [[0.0, 0.0], [board['length'].to_f, 0.0],
                  [board['length'].to_f, board['width'].to_f], [0.0, board['width'].to_f]]
        from_points(points, 'plugin_created_rectangle')
      end

      def from_points(points, source = 'polyline')
        clean = clean_points(points)
        raise ParameterError, '板件基础轮廓至少需要三条边' if clean.length < 3

        segments = clean.each_index.map do |index|
          make_line(clean[index], clean[(index + 1) % clean.length], index)
        end
        normalize(
          'format_version' => FORMAT_VERSION,
          'profile_uuid' => profile_uuid(clean),
          'source' => source,
          'segments' => segments,
          'baked_feature_uuids' => []
        )
      end

      def capture_definition(definition, source = 'sketchup_definition_face')
        faces = definition.entities.to_a.select { |entity| face_entity?(entity) }
        broad_faces = faces.select { |face| face.normal.z.abs >= 0.999 }
        # Area is the ownership criterion. A dovetail tail or blind-pocket
        # floor can also be horizontal and have fewer loops, but it is not the
        # board's broad face. Prefer the largest horizontal face, then the one
        # with fewer openings only as a tie-breaker.
        face = broad_faces.max_by { |candidate| [candidate.area.to_f, -candidate.loops.length] }
        raise ParameterError, '当前板件没有可读取的真实闭合板面轮廓' unless face

        vertices = face.outer_loop.vertices
        raise ParameterError, '当前板件真实外轮廓不足三条边' if vertices.length < 3

        raw = vertices.each_index.map do |index|
          current = vertices[index]
          following = vertices[(index + 1) % vertices.length]
          edge = current.edges.find { |candidate| candidate.other_vertex(current) == following }
          raise ParameterError, '当前板件外轮廓存在无法追踪的断边' unless edge

          {
            'edge' => edge,
            'curve' => edge.respond_to?(:curve) ? edge.curve : nil,
            'start' => point_xy(current.position),
            'end' => point_xy(following.position)
          }
        end
        segments = group_segments(raw)
        points = points_from_segments(segments)
        normalize(
          'format_version' => FORMAT_VERSION,
          'profile_uuid' => profile_uuid(points),
          'source' => source,
          'segments' => segments,
          'baked_feature_uuids' => []
        )
      end

      def normalize(value)
        source = Core.stringify_keys(value || {})
        segments = Array(source['segments']).map.with_index do |segment, index|
          normalize_segment(segment, index)
        end
        raise ParameterError, '板件基础轮廓至少需要三条边' if segments.length < 3
        verify_closed!(segments)
        points = points_from_segments(segments)
        raise ParameterError, '板件基础轮廓面积为零或方向无效' if signed_area(points).abs <= EPSILON_MM

        {
          'format_version' => Integer(source.fetch('format_version', FORMAT_VERSION)),
          'profile_uuid' => source.fetch('profile_uuid', profile_uuid(points)).to_s,
          'source' => source.fetch('source', 'stored_profile').to_s,
          'segments' => segments,
          'baked_feature_uuids' => Array(source['baked_feature_uuids']).map(&:to_s).reject(&:empty?).uniq
        }
      rescue ArgumentError, TypeError
        raise ParameterError, '板件基础轮廓数据格式无效'
      end

      def normalize_segment(value, index)
        source = Core.stringify_keys(value || {})
        kind = source.fetch('kind', 'line').to_s
        raise ParameterError, '板件基础轮廓只允许直线段或圆弧段' unless %w[line arc].include?(kind)

        start_point = normalize_point(source.fetch('start'))
        end_point = normalize_point(source.fetch('end'))
        raise ParameterError, '板件基础轮廓包含零长度边' if same_point?(start_point, end_point)
        result = {
          'uuid' => source.fetch('uuid', segment_uuid(index, start_point, end_point, kind)).to_s,
          'owner_uuid' => source.fetch('owner_uuid', source['uuid'] || segment_uuid(index, start_point, end_point, kind)).to_s,
          'kind' => kind, 'start' => start_point, 'end' => end_point
        }
        return result if kind == 'line'

        center = normalize_point(source.fetch('center'))
        radius = Core.positive(source.fetch('radius'), '圆弧半径')
        sweep = Core.number(source.fetch('sweep'), '圆弧角度')
        raise ParameterError, '圆弧角度不能为零' if sweep.abs <= 1.0e-8
        samples = clean_points(source.fetch('points', [start_point, end_point]))
        samples.unshift(start_point) unless same_point?(samples.first, start_point)
        samples << end_point unless same_point?(samples.last, end_point)
        result.merge('center' => center, 'radius' => radius, 'sweep' => sweep,
                     'segments' => [Integer(source.fetch('segments', samples.length - 1)), 1].max,
                     'points' => samples)
      end

      def points(profile)
        points_from_segments(normalize(profile)['segments'])
      end

      def points_from_segments(segments)
        result = []
        segments.each do |segment|
          values = segment['kind'] == 'arc' ? Array(segment['points']) : [segment['start'], segment['end']]
          values.each do |point|
            normalized = normalize_point(point)
            result << normalized unless result.last && same_point?(result.last, normalized)
          end
        end
        result.pop if result.length > 1 && same_point?(result.first, result.last)
        result
      end

      def eligible_edges(profile)
        document = normalize(profile)
        orientation = signed_area(points_from_segments(document['segments'])).positive? ? 1.0 : -1.0
        document['segments'].filter_map do |segment|
          next unless segment['kind'] == 'line'

          x0, y0 = segment['start']; x1, y1 = segment['end']
          dx = x1 - x0; dy = y1 - y0
          if dx.abs <= EPSILON_MM && dy.abs > EPSILON_MM
            outward_sign = orientation * (dy.positive? ? 1.0 : -1.0)
            edge_spec(segment, 0, 1, outward_sign, x0, y0, y1)
          elsif dy.abs <= EPSILON_MM && dx.abs > EPSILON_MM
            outward_sign = orientation * (dx.positive? ? -1.0 : 1.0)
            edge_spec(segment, 1, 0, outward_sign, y0, x0, x1)
          end
        end
      end

      # Manual tenons may only own a straight run on the real outer envelope.
      # A decorative recess, handle curve or internal step can be axis-aligned,
      # but it is not a safe board end: extending it would replace real customer
      # geometry.  Resolve each requested side from the captured profile, keep
      # only segments on that side's global envelope, and choose the longest
      # continuous run.  The returned coordinates remain definition-local.
      def outer_edge_specs(profile, requested_sides)
        document = normalize(profile)
        raw_points = points(document)
        xs = raw_points.map(&:first)
        ys = raw_points.map(&:last)
        bounds = {
          'x_min' => xs.min, 'x_max' => xs.max,
          'y_min' => ys.min, 'y_max' => ys.max
        }
        Array(requested_sides).each_with_object({}) do |side, result|
          name = side.to_s
          raise ParameterError, '手动加榫边方向无效' unless bounds.key?(name)

          candidates = eligible_edges(document).select do |edge|
            edge['name'] == name && (edge['outer'].to_f - bounds.fetch(name).to_f).abs <= EPSILON_MM
          end
          edge = candidates.max_by do |candidate|
            [candidate['u_limit'].to_f, -candidate['u_min'].to_f]
          end
          raise ParameterError, "#{name}方向没有可安全加榫的最外侧直线端面" unless edge

          result[name] = deep_copy(edge).merge(
            'span' => edge['u_limit'].to_f.round(6),
            'selection_rule' => 'longest_straight_run_on_real_outer_envelope'
          )
        end
      end

      def equivalent?(first, second)
        canonical_signature(points(first)) == canonical_signature(points(second))
      rescue ParameterError
        false
      end

      def scaled(profile, old_board, new_board)
        document = normalize(profile)
        sx = new_board['length'].to_f / old_board['length'].to_f
        sy = new_board['width'].to_f / old_board['width'].to_f
        has_arcs = document['segments'].any? { |segment| segment['kind'] == 'arc' }
        if has_arcs && (sx - sy).abs > 1.0e-6
          raise ParameterError, '曲线板基础轮廓只能等比修改长宽；非等比会把真实圆弧变成无法追踪的椭圆'
        end
        scaled_segments = document['segments'].map.with_index do |segment, index|
          if segment['kind'] == 'arc'
            copy = deep_copy(segment)
            copy['start'] = scale_point(copy['start'], sx, sy)
            copy['end'] = scale_point(copy['end'], sx, sy)
            copy['center'] = scale_point(copy['center'], sx, sy)
            copy['radius'] = copy['radius'].to_f * sx
            copy['points'] = Array(copy['points']).map { |point| scale_point(point, sx, sy) }
            copy['uuid'] = segment_uuid(index, copy['start'], copy['end'], 'arc')
            copy['owner_uuid'] = copy['uuid']
            copy
          else
            make_line(scale_point(segment['start'], sx, sy), scale_point(segment['end'], sx, sy), index)
          end
        end
        normalize(document.merge(
          'profile_uuid' => profile_uuid(points_from_segments(scaled_segments)),
          'source' => 'scaled_real_profile', 'segments' => scaled_segments
        ))
      end

      def canonical_signature(raw_points)
        values = clean_points(raw_points).map { |point| format('%.3f,%.3f', point[0], point[1]) }
        variants = [values, values.reverse].flat_map do |sequence|
          sequence.each_index.map { |index| sequence.rotate(index).join(';') }
        end
        variants.min
      end

      def signed_area(raw_points)
        values = clean_points(raw_points)
        values.each_index.sum do |index|
          x0, y0 = values[index]
          x1, y1 = values[(index + 1) % values.length]
          x0 * y1 - x1 * y0
        end / 2.0
      end

      def deep_copy(value)
        Marshal.load(Marshal.dump(value))
      end

      def make_line(start_point, end_point, index = 0, owner_uuid = nil)
        start_value = normalize_point(start_point)
        end_value = normalize_point(end_point)
        uuid = segment_uuid(index, start_value, end_value, 'line')
        {
          'uuid' => uuid, 'owner_uuid' => (owner_uuid || uuid).to_s,
          'kind' => 'line', 'start' => start_value, 'end' => end_value
        }
      end

      def point_xy(point)
        [point.x.to_mm.round(6), point.y.to_mm.round(6)]
      end

      def normalize_point(point)
        values = Array(point)
        raise ParameterError, '板件基础轮廓点格式无效' unless values.length >= 2

        [Float(values[0]).round(6), Float(values[1]).round(6)]
      rescue ArgumentError, TypeError
        raise ParameterError, '板件基础轮廓点必须是有限数值'
      end

      def scale_point(point, sx, sy)
        [point[0].to_f * sx, point[1].to_f * sy].map { |value| value.round(6) }
      end

      def clean_points(raw_points)
        result = []
        Array(raw_points).each do |point|
          normalized = normalize_point(point)
          result << normalized unless result.last && same_point?(result.last, normalized)
        end
        result.pop if result.length > 1 && same_point?(result.first, result.last)
        result
      end

      def same_point?(first, second)
        return false unless first && second

        (first[0].to_f - second[0].to_f).abs <= EPSILON_MM &&
          (first[1].to_f - second[1].to_f).abs <= EPSILON_MM
      end

      def face_entity?(entity)
        defined?(Sketchup::Face) ? entity.is_a?(Sketchup::Face) : entity.respond_to?(:outer_loop)
      end

      def group_segments(raw)
        groups = []
        raw.each do |item|
          arc = arc_curve?(item['curve'])
          key = arc ? item['curve'].object_id : nil
          if arc && groups.last && groups.last['curve_key'] == key
            groups.last['items'] << item
          else
            groups << { 'curve_key' => key, 'curve' => (arc ? item['curve'] : nil), 'items' => [item] }
          end
        end
        # SketchUp may start an outer-loop traversal in the middle of one
        # ArcCurve. In that case the same native curve appears in both the
        # first and last groups. Join them before serializing so one real arc
        # never becomes two unrelated replacement edges after a rebuild.
        if groups.length > 1 && groups.first['curve_key'] &&
           groups.first['curve_key'] == groups.last['curve_key']
          first = groups.shift
          last = groups.pop
          groups.unshift(
            'curve_key' => first['curve_key'], 'curve' => first['curve'],
            'items' => last['items'] + first['items']
          )
        end
        groups.map.with_index do |group, index|
          group['curve'] ? arc_segment(group['items'], group['curve'], index) :
            make_line(group['items'].first['start'], group['items'].first['end'], index)
        end
      end

      def arc_curve?(curve)
        return false unless curve
        return curve.is_a?(Sketchup::ArcCurve) if defined?(Sketchup::ArcCurve)

        curve.respond_to?(:center) && curve.respond_to?(:radius)
      end

      def arc_segment(items, curve, index)
        samples = [items.first['start']] + items.map { |item| item['end'] }
        center = point_xy(curve.center)
        first_vector = [samples[0][0] - center[0], samples[0][1] - center[1]]
        second_vector = [samples[1][0] - center[0], samples[1][1] - center[1]]
        direction = first_vector[0] * second_vector[1] - first_vector[1] * second_vector[0]
        start_angle = Math.atan2(first_vector[1], first_vector[0])
        end_vector = [samples[-1][0] - center[0], samples[-1][1] - center[1]]
        end_angle = Math.atan2(end_vector[1], end_vector[0])
        sweep = end_angle - start_angle
        if direction.positive?
          sweep += Math::PI * 2.0 while sweep <= 0.0
        else
          sweep -= Math::PI * 2.0 while sweep >= 0.0
        end
        start_point = samples.first; end_point = samples.last
        uuid = segment_uuid(index, start_point, end_point, 'arc')
        {
          'uuid' => uuid, 'owner_uuid' => uuid, 'kind' => 'arc',
          'start' => start_point, 'end' => end_point, 'center' => center,
          'radius' => curve.radius.to_mm.round(6), 'sweep' => sweep,
          'segments' => items.length, 'points' => samples
        }
      end

      def edge_spec(segment, axis, u_axis, sign, outer, u0, u1)
        side = if axis.zero?
                 sign.negative? ? 'x_min' : 'x_max'
               else
                 sign.negative? ? 'y_min' : 'y_max'
               end
        {
          'name' => side, 'axis' => axis, 'u_axis' => u_axis,
          'sign' => sign.negative? ? -1 : 1, 'outer' => outer.to_f,
          'u_min' => [u0, u1].min.to_f, 'u_max' => [u0, u1].max.to_f,
          'u_limit' => (u1 - u0).abs.to_f,
          'profile_edge_uuid' => segment['owner_uuid'],
          'edge_start' => segment['start'].dup, 'edge_end' => segment['end'].dup
        }
      end

      def verify_closed!(segments)
        segments.each_index do |index|
          current = segments[index]
          following = segments[(index + 1) % segments.length]
          next if same_point?(current['end'], following['start'])

          raise ParameterError, '板件基础轮廓不是首尾连续的闭合轮廓'
        end
      end

      def profile_uuid(points)
        "profile-#{Digest::SHA256.hexdigest(canonical_signature(points))[0, 20]}"
      end

      def segment_uuid(index, start_point, end_point, kind)
        payload = [index, kind, start_point, end_point].flatten.join(':')
        "edge-#{Digest::SHA256.hexdigest(payload)[0, 20]}"
      end
    end
  end
end
