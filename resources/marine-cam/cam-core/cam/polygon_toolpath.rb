# frozen_string_literal: true

require_relative '../core' unless defined?(OceanBoard::Joinery::Core)

module OceanBoard
  module Joinery
    module Cam
      module PolygonToolpath
        EPSILON = 0.0001

        module_function

        def tessellate(points, bulges, tolerance)
          source = Array(points).map { |point| [point[0].to_f, point[1].to_f] }
          values = Array(bulges)
          values = Array.new(source.length, 0.0) if values.empty?
          raise ParameterError, '圆弧数量与轮廓点数不一致' unless values.length == source.length

          result = []
          source.each_with_index do |point, index|
            following = source[(index + 1) % source.length]
            result << point unless same_point?(result.last, point)
            bulge = values[index].to_f
            next if bulge.abs <= EPSILON

            result.concat(arc_points(point, following, bulge, tolerance))
          end
          compact_polygon(result)
        end

        def offset(points, distance, direction)
          polygon = compact_polygon(points)
          raise ParameterError, '刀具补偿轮廓至少需要3个有效点' if polygon.length < 3
          amount = distance.to_f
          raise ParameterError, '刀具补偿距离必须大于0' unless amount.positive?

          area = signed_area(polygon)
          raise ParameterError, '刀具补偿轮廓面积为0' if area.abs <= EPSILON
          outward = direction.to_s == 'outward'
          side = (area.positive? ? 1.0 : -1.0) * (outward ? -1.0 : 1.0)
          lines = polygon.each_with_index.map do |point, index|
            following = polygon[(index + 1) % polygon.length]
            dx = following[0] - point[0]
            dy = following[1] - point[1]
            length = Math.hypot(dx, dy)
            raise ParameterError, '刀具补偿轮廓存在零长度边' if length <= EPSILON

            normal = [-dy / length * amount * side, dx / length * amount * side]
            [[point[0] + normal[0], point[1] + normal[1]], [dx, dy]]
          end
          shifted = lines.each_index.map do |index|
            previous = lines[(index - 1) % lines.length]
            current = lines[index]
            intersection = line_intersection(previous[0], previous[1], current[0], current[1])
            raise ParameterError, '刀具补偿在尖角处无法形成稳定刀心线' unless intersection
            if Math.hypot(intersection[0] - polygon[index][0], intersection[1] - polygon[index][1]) > amount * 20.0
              raise ParameterError, '刀具补偿产生过长尖角，请减小刀径或修正轮廓'
            end
            intersection
          end
          shifted = compact_polygon(shifted)
          raise ParameterError, '刀具补偿后轮廓坍缩' if shifted.length < 3 || signed_area(shifted).abs <= EPSILON
          raise ParameterError, '刀具补偿后轮廓发生自交' if self_intersecting?(shifted)

          shifted.map { |point| [round(point[0]), round(point[1])] }
        end

        def pocket_loops(points, tool_radius, stepover_ratio)
          loops = []
          current = offset(points, tool_radius, 'inward')
          previous_area = signed_area(current).abs
          loops << current
          step = tool_radius * 2.0 * stepover_ratio.to_f
          500.times do
            candidate = offset(current, step, 'inward')
            area = signed_area(candidate).abs
            break if area >= previous_area - EPSILON

            loops << candidate
            current = candidate
            previous_area = area
          rescue ParameterError
            break
          end
          loops.reverse
        end

        def signed_area(points)
          Array(points).each_with_index.sum do |point, index|
            following = points[(index + 1) % points.length]
            point[0].to_f * following[1].to_f - following[0].to_f * point[1].to_f
          end / 2.0
        end

        def path_length(points, closed = true)
          list = Array(points)
          limit = closed ? list.length : list.length - 1
          (0...limit).sum do |index|
            a = list[index]
            b = list[(index + 1) % list.length]
            Math.hypot(b[0] - a[0], b[1] - a[1])
          end
        end

        def bounds(points)
          xs = points.map { |point| point[0].to_f }
          ys = points.map { |point| point[1].to_f }
          { 'min_x' => xs.min, 'min_y' => ys.min, 'max_x' => xs.max, 'max_y' => ys.max,
            'width' => xs.max - xs.min, 'height' => ys.max - ys.min }
        end

        def self_intersecting?(points)
          count = points.length
          (0...count).any? do |first|
            a1 = points[first]
            a2 = points[(first + 1) % count]
            (first + 1...count).any? do |second|
              next false if second == first || second == (first + 1) % count
              next false if (second + 1) % count == first

              b1 = points[second]
              b2 = points[(second + 1) % count]
              segments_cross?(a1, a2, b1, b2)
            end
          end
        end

        def arc_points(start_point, end_point, bulge, tolerance)
          dx = end_point[0] - start_point[0]
          dy = end_point[1] - start_point[1]
          chord = Math.hypot(dx, dy)
          return [] if chord <= EPSILON

          theta = 4.0 * Math.atan(bulge)
          radius = chord * (1.0 + bulge * bulge) / (4.0 * bulge.abs)
          center_offset = chord * (1.0 - bulge * bulge) / (4.0 * bulge)
          midpoint = [(start_point[0] + end_point[0]) / 2.0, (start_point[1] + end_point[1]) / 2.0]
          center = [midpoint[0] - dy / chord * center_offset, midpoint[1] + dx / chord * center_offset]
          start_angle = Math.atan2(start_point[1] - center[1], start_point[0] - center[0])
          error = [tolerance.to_f, radius * 0.5].min
          max_angle = 2.0 * Math.acos([[1.0 - error / radius, -1.0].max, 1.0].min)
          # Never let the fixed five-degree ceiling weaken the caller's chord
          # tolerance.  The smaller angle produces the safer tessellation.
          segments = [(theta.abs / [max_angle, Math::PI / 36.0].min).ceil, 2].max
          (1...segments).map do |step|
            angle = start_angle + theta * step.to_f / segments
            [center[0] + Math.cos(angle) * radius, center[1] + Math.sin(angle) * radius]
          end
        end

        def line_intersection(point_a, vector_a, point_b, vector_b)
          determinant = vector_a[0] * vector_b[1] - vector_a[1] * vector_b[0]
          return nil if determinant.abs <= EPSILON

          dx = point_b[0] - point_a[0]
          dy = point_b[1] - point_a[1]
          factor = (dx * vector_b[1] - dy * vector_b[0]) / determinant
          [point_a[0] + factor * vector_a[0], point_a[1] + factor * vector_a[1]]
        end

        def segments_cross?(a1, a2, b1, b2)
          o1 = orientation(a1, a2, b1)
          o2 = orientation(a1, a2, b2)
          o3 = orientation(b1, b2, a1)
          o4 = orientation(b1, b2, a2)
          o1 * o2 < -EPSILON && o3 * o4 < -EPSILON
        end

        def orientation(a, b, c)
          (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        end

        def compact_polygon(points)
          result = []
          Array(points).each { |point| result << point unless same_point?(result.last, point) }
          result.pop if result.length > 1 && same_point?(result.first, result.last)
          result
        end

        def same_point?(first, second)
          return false unless first && second

          (first[0].to_f - second[0].to_f).abs <= EPSILON &&
            (first[1].to_f - second[1].to_f).abs <= EPSILON
        end

        def round(value)
          (value.to_f * 1000.0).round / 1000.0
        end
      end
    end
  end
end
