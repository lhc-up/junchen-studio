# frozen_string_literal: true

module OceanBoard
  module Joinery
    # Restores analytic circular arcs after SketchUp has exposed them as a
    # polygonal vertex chain. Irregular/freeform chains are never approximated,
    # and existing bulges (notably dogbone reliefs) always win.
    module ProductionCurveSmoother
      module_function

      MIN_ARC_POINTS = 5
      CENTER_TOLERANCE_MM = 0.02
      RADIAL_TOLERANCE_MM = 0.02
      MIN_SWEEP_RADIANS = 8.0 * Math::PI / 180.0

      def smooth(points, bulges = nil, enabled: true)
        source = Array(points).map { |point| [point[0].to_f, point[1].to_f] }
        source_bulges = normalized_bulges(bulges, source.length)
        return result(source, source_bulges, []) unless enabled && source.length >= MIN_ARC_POINTS

        output = source_bulges.dup
        circle = fit_circle(source)
        arcs = if circle
                 smooth_closed_circle!(source, output, circle)
               else
                 smooth_local_arcs!(source, output)
               end
        result(source, output, arcs)
      end

      def normalized_bulges(bulges, length)
        values = Array(bulges).first(length).map(&:to_f)
        values.concat(Array.new(length - values.length, 0.0))
      end

      def result(points, bulges, arcs)
        {
          'points' => points, 'bulges' => bulges,
          'arc_count' => arcs.length,
          'arc_segment_count' => bulges.count { |value| value.abs > 0.000001 },
          'arcs' => arcs
        }
      end

      def smooth_closed_circle!(points, bulges, circle)
        return [] unless bulges.all? { |value| value.abs <= 0.000001 }
        return [] unless consistent_closed_turn?(points)

        points.each_index do |index|
          bulges[index] = bulge_for_segment(points[index], points[(index + 1) % points.length], circle)
        end
        [{ 'kind' => 'closed_circle', 'radius' => circle['radius'].round(6),
           'segment_count' => points.length }]
      end

      def smooth_local_arcs!(points, bulges)
        circles = points.each_index.map do |index|
          triple_circle(points[(index - 1) % points.length], points[index], points[(index + 1) % points.length])
        end
        pivot = points.each_index.find do |index|
          first = circles[index]
          following = circles[(index + 1) % points.length]
          first.nil? || following.nil? || !same_circle?(first, following)
        end
        return [] unless pivot

        order = points.length.times.map { |offset| (pivot + offset) % points.length }
        ordered_points = order.map { |index| points[index] }
        ordered_bulges = order.map { |index| bulges[index] }
        arcs = smooth_open_chain!(ordered_points, ordered_bulges)
        order.each_with_index { |original, index| bulges[original] = ordered_bulges[index] }
        arcs
      end

      def smooth_open_chain!(points, bulges)
        candidates = (1...(points.length - 1)).filter_map do |index|
          circle = triple_circle(points[index - 1], points[index], points[index + 1])
          { 'index' => index, 'circle' => circle } if circle
        end
        groups = []
        candidates.each do |candidate|
          current = groups.last
          if current && candidate['index'] == current.last['index'] + 1 &&
             same_circle?(candidate['circle'], current.last['circle'])
            current << candidate
          else
            groups << [candidate]
          end
        end

        groups.filter_map do |group|
          first = group.first['index'] - 1
          last = group.last['index'] + 1
          run = points[first..last]
          circle = fit_circle(run)
          next if run.length < MIN_ARC_POINTS || circle.nil? || !consistent_turn?(run)
          next if run_sweep(run, circle).abs < MIN_SWEEP_RADIANS
          next if (first...last).any? { |segment| bulges[segment].abs > 0.000001 }

          (first...last).each do |segment|
            bulges[segment] = bulge_for_segment(points[segment], points[segment + 1], circle)
          end
          { 'kind' => 'arc_chain', 'radius' => circle['radius'].round(6),
            'segment_count' => last - first }
        end
      end

      def triple_circle(first, second, third)
        ax, ay = first
        bx, by = second
        cx, cy = third
        divisor = 2.0 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
        return nil if divisor.abs <= 0.000001

        a2 = ax * ax + ay * ay
        b2 = bx * bx + by * by
        c2 = cx * cx + cy * cy
        center_x = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / divisor
        center_y = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / divisor
        radius = Math.sqrt((ax - center_x)**2 + (ay - center_y)**2)
        return nil unless radius.finite? && radius > RADIAL_TOLERANCE_MM

        { 'x' => center_x, 'y' => center_y, 'radius' => radius }
      end

      def fit_circle(points)
        return nil if points.length < 3

        circle = triple_circle(points[0], points[points.length / 3], points[(points.length * 2) / 3])
        return nil unless circle

        tolerance = [RADIAL_TOLERANCE_MM, circle['radius'] * 0.00001].max
        residual = points.map do |point|
          (distance(point, [circle['x'], circle['y']]) - circle['radius']).abs
        end.max
        residual <= tolerance ? circle : nil
      end

      def same_circle?(first, second)
        tolerance = [CENTER_TOLERANCE_MM, [first['radius'], second['radius']].max * 0.00001].max
        distance([first['x'], first['y']], [second['x'], second['y']]) <= tolerance &&
          (first['radius'] - second['radius']).abs <= tolerance
      end

      def consistent_closed_turn?(points)
        turns = points.each_index.map do |index|
          turn_sign(points[(index - 1) % points.length], points[index], points[(index + 1) % points.length])
        end.reject(&:zero?)
        !turns.empty? && turns.uniq.length == 1
      end

      def consistent_turn?(points)
        turns = points.each_cons(3).map { |a, b, c| turn_sign(a, b, c) }.reject(&:zero?)
        !turns.empty? && turns.uniq.length == 1
      end

      def turn_sign(first, second, third)
        cross = (second[0] - first[0]) * (third[1] - second[1]) -
                (second[1] - first[1]) * (third[0] - second[0])
        cross <=> 0.0
      end

      def run_sweep(points, circle)
        points.each_cons(2).sum { |first, second| signed_angle(first, second, circle) }
      end

      def bulge_for_segment(first, second, circle)
        Math.tan(signed_angle(first, second, circle) / 4.0)
      end

      def signed_angle(first, second, circle)
        start_angle = Math.atan2(first[1] - circle['y'], first[0] - circle['x'])
        end_angle = Math.atan2(second[1] - circle['y'], second[0] - circle['x'])
        delta = end_angle - start_angle
        delta -= 2.0 * Math::PI while delta > Math::PI
        delta += 2.0 * Math::PI while delta <= -Math::PI
        delta
      end

      def distance(first, second)
        Math.sqrt((first[0] - second[0])**2 + (first[1] - second[1])**2)
      end
    end
  end
end
