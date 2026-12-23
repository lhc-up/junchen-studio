# frozen_string_literal: true

module OceanBoard
  module Joinery
    # Resolves one orthogonal material region from all additions and cuts at
    # once.  This is the shared topology kernel for legacy generated boards and
    # v3 stored rectangular profiles: feature order can never create a
    # backtracking shoulder or an overlapping perimeter edge.
    module RectilinearRegion
      EPSILON_MM = BoardProfile::EPSILON_MM
      module_function

      def trace(base_rectangle, additions = [], subtractions = [])
        base = normalize_rectangle(base_rectangle, '板件基体')
        positive = Array(additions).map { |value| normalize_rectangle(value, '榫头') }
        negative = Array(subtractions).map { |value| normalize_rectangle(value, '贯穿卯口') }
        rectangles = [base] + positive + negative
        xs = rectangles.flat_map { |rectangle| [rectangle['x0'], rectangle['x1']] }.uniq.sort
        ys = rectangles.flat_map { |rectangle| [rectangle['y0'], rectangle['y1']] }.uniq.sort
        filled = filled_cells(xs, ys, base, positive, negative)
        raise ParameterError, '净轮廓计算失败：没有可用板件区域' if filled.empty?

        verify_connected_material!(filled)
        edges = boundary_edges(filled, xs, ys)
        points = stitch_single_boundary(edges)
        points = simplify_collinear(points)
        verify_simple_loop!(points)
        points
      end

      def normalize_rectangle(value, label = '矩形')
        source = Core.stringify_keys(value || {})
        raw_x0 = finite_number(source.fetch('x0'), "#{label}x0")
        raw_x1 = finite_number(source.fetch('x1'), "#{label}x1")
        raw_y0 = finite_number(source.fetch('y0'), "#{label}y0")
        raw_y1 = finite_number(source.fetch('y1'), "#{label}y1")
        x0, x1 = [raw_x0, raw_x1].minmax
        y0, y1 = [raw_y0, raw_y1].minmax
        if x1 - x0 <= EPSILON_MM || y1 - y0 <= EPSILON_MM
          raise ParameterError, "#{label}尺寸无效"
        end
        { 'x0' => x0.round(6), 'x1' => x1.round(6),
          'y0' => y0.round(6), 'y1' => y1.round(6) }
      rescue KeyError
        raise ParameterError, "#{label}缺少边界坐标"
      end

      def filled_cells(xs, ys, base, additions, subtractions)
        filled = {}
        (0...(xs.length - 1)).each do |xi|
          (0...(ys.length - 1)).each do |yi|
            x = (xs[xi] + xs[xi + 1]) / 2.0
            y = (ys[yi] + ys[yi + 1]) / 2.0
            material = inside_rectangle?(x, y, base) ||
              additions.any? { |rectangle| inside_rectangle?(x, y, rectangle) }
            material &&= !subtractions.any? { |rectangle| inside_rectangle?(x, y, rectangle) }
            filled[[xi, yi]] = true if material
          end
        end
        filled
      end

      def verify_connected_material!(filled)
        remaining = filled.keys.each_with_object({}) { |cell, memo| memo[cell] = true }
        components = 0
        until remaining.empty?
          components += 1
          raise ParameterError, '净轮廓计算失败：榫头或板件区域彼此断开' if components > 1

          queue = [remaining.keys.first]
          until queue.empty?
            xi, yi = queue.shift
            next unless remaining.delete([xi, yi])

            queue << [xi - 1, yi]
            queue << [xi + 1, yi]
            queue << [xi, yi - 1]
            queue << [xi, yi + 1]
          end
        end
      end

      def boundary_edges(filled, xs, ys)
        filled.each_key.flat_map do |xi, yi|
          x0 = xs[xi]; x1 = xs[xi + 1]
          y0 = ys[yi]; y1 = ys[yi + 1]
          edges = []
          edges << [[x0, y0], [x1, y0]] unless filled[[xi, yi - 1]]
          edges << [[x1, y0], [x1, y1]] unless filled[[xi + 1, yi]]
          edges << [[x1, y1], [x0, y1]] unless filled[[xi, yi + 1]]
          edges << [[x0, y1], [x0, y0]] unless filled[[xi - 1, yi]]
          edges
        end
      end

      # Boundary edges are emitted counter-clockwise around each filled cell.
      # A valid single material region therefore has exactly one incoming and
      # one outgoing edge at every boundary vertex.  Degree four means a
      # diagonal pinch point, which SketchUp cannot turn into one simple face.
      def stitch_single_boundary(edges)
        outgoing = Hash.new { |hash, key| hash[key] = [] }
        incoming = Hash.new { |hash, key| hash[key] = [] }
        edges.each do |raw_from, raw_to|
          from = normalize_point(raw_from)
          to = normalize_point(raw_to)
          next if from == to
          outgoing[from] << to unless outgoing[from].include?(to)
          incoming[to] << from unless incoming[to].include?(from)
        end
        vertices = (outgoing.keys + incoming.keys).uniq
        invalid = vertices.find { |point| outgoing[point].length != 1 || incoming[point].length != 1 }
        raise ParameterError, '净轮廓计算失败：边界存在分叉、夹点或重合边' if invalid

        start = vertices.min
        points = []
        current = start
        loop do
          raise ParameterError, '净轮廓计算失败：边界重复经过同一顶点' if points.include?(current)
          points << current
          current = outgoing.fetch(current).first
          break if current == start
          raise ParameterError, '净轮廓计算失败：边界不连续' if points.length > vertices.length
        end
        raise ParameterError, '净轮廓计算失败：存在内孔或第二条独立边界' unless points.length == vertices.length
        points
      end

      # Production allowance and coplanar-pocket union may intentionally
      # produce more than one loop. Keep the generic loop stitcher beside the
      # strict board-outline stitcher so every cell boundary uses one shared
      # normalized edge representation without weakening board validation.
      def stitch_boundary_loops(edges)
        adjacency = Hash.new { |hash, key| hash[key] = [] }
        unused = {}
        Array(edges).each do |raw_from, raw_to|
          from = normalize_point(raw_from)
          to = normalize_point(raw_to)
          next if from == to
          adjacency[from] << to unless adjacency[from].include?(to)
          adjacency[to] << from unless adjacency[to].include?(from)
          unused[edge_key(from, to)] = true
        end
        loops = []
        until unused.empty?
          start, current = unused.keys.first
          previous = start
          points = [start]
          loop do
            points << current
            unused.delete(edge_key(previous, current))
            break if current == start
            candidates = adjacency[current].select { |candidate| unused[edge_key(current, candidate)] }
            raise ParameterError, '净轮廓计算失败：边界不连续' if candidates.empty?
            following = candidates.find { |candidate| candidate != previous } || candidates.first
            previous, current = current, following
          end
          points.pop if points.last == points.first
          loops << points if points.length >= 4
        end
        loops
      end

      def simplify_collinear(points)
        result = points.dup
        loop do
          reduced = result.each_with_index.reject do |point, index|
            previous = result[(index - 1) % result.length]
            following = result[(index + 1) % result.length]
            cross(previous, point, following).abs <= EPSILON_MM &&
              forward?(previous, point, following)
          end.map(&:first)
          break if reduced.length == result.length
          result = reduced
        end
        raise ParameterError, '净轮廓计算失败：有效顶点不足' if result.length < 4
        result
      end

      def verify_simple_loop!(points)
        normalized = points.map { |point| normalize_point(point) }
        raise ParameterError, '净轮廓计算失败：轮廓包含重复顶点' unless normalized.uniq.length == normalized.length

        segments = normalized.each_index.map do |index|
          [normalized[index], normalized[(index + 1) % normalized.length]]
        end
        segments.each_with_index do |(first_a, first_b), first_index|
          raise ParameterError, '净轮廓计算失败：轮廓包含斜边' unless orthogonal?(first_a, first_b)
          segments.each_with_index do |(second_a, second_b), second_index|
            next if second_index <= first_index
            next if adjacent_segments?(first_index, second_index, segments.length)
            next unless segments_intersect?(first_a, first_b, second_a, second_b)

            raise ParameterError, '净轮廓计算失败：轮廓包含自交或重合线段'
          end
        end
        area = polygon_area(normalized)
        raise ParameterError, '净轮廓计算失败：轮廓面积为零' if area.abs <= EPSILON_MM
        normalized.reverse! if area.negative?
        normalized
      end

      def inside_rectangle?(x, y, rectangle)
        x > rectangle['x0'] + EPSILON_MM && x < rectangle['x1'] - EPSILON_MM &&
          y > rectangle['y0'] + EPSILON_MM && y < rectangle['y1'] - EPSILON_MM
      end

      def normalize_point(point)
        [point[0].to_f.round(6), point[1].to_f.round(6)]
      end

      def edge_key(first, second)
        (first <=> second) <= 0 ? [first, second] : [second, first]
      end

      def finite_number(value, label)
        number = Float(value)
        raise ParameterError, "#{label}必须是有限数值" unless number.finite?
        number
      rescue ArgumentError, TypeError
        raise ParameterError, "#{label}必须是数值"
      end

      def cross(first, middle, last)
        (middle[0] - first[0]) * (last[1] - middle[1]) -
          (middle[1] - first[1]) * (last[0] - middle[0])
      end

      def forward?(first, middle, last)
        (middle[0] - first[0]) * (last[0] - middle[0]) +
          (middle[1] - first[1]) * (last[1] - middle[1]) > 0.0
      end

      def orthogonal?(first, second)
        x_same = (first[0] - second[0]).abs <= EPSILON_MM
        y_same = (first[1] - second[1]).abs <= EPSILON_MM
        x_same ^ y_same
      end

      def adjacent_segments?(first, second, length)
        (first - second).abs == 1 || (first.zero? && second == length - 1)
      end

      def segments_intersect?(a, b, c, d)
        a_vertical = (a[0] - b[0]).abs <= EPSILON_MM
        c_vertical = (c[0] - d[0]).abs <= EPSILON_MM
        if a_vertical == c_vertical
          coordinate_a = a_vertical ? a[0] : a[1]
          coordinate_c = c_vertical ? c[0] : c[1]
          return false if (coordinate_a - coordinate_c).abs > EPSILON_MM
          a_values = a_vertical ? [a[1], b[1]].minmax : [a[0], b[0]].minmax
          c_values = c_vertical ? [c[1], d[1]].minmax : [c[0], d[0]].minmax
          return [a_values[1], c_values[1]].min >= [a_values[0], c_values[0]].max - EPSILON_MM
        end

        vertical_a, vertical_b = a_vertical ? [a, b] : [c, d]
        horizontal_a, horizontal_b = a_vertical ? [c, d] : [a, b]
        x = vertical_a[0]
        y = horizontal_a[1]
        x_range = [horizontal_a[0], horizontal_b[0]].minmax
        y_range = [vertical_a[1], vertical_b[1]].minmax
        x >= x_range[0] - EPSILON_MM && x <= x_range[1] + EPSILON_MM &&
          y >= y_range[0] - EPSILON_MM && y <= y_range[1] + EPSILON_MM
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
