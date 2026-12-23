# frozen_string_literal: true

module OceanBoard
  module Joinery
    # Parameterized through-cut patterns attached to an existing board.
    # This deliberately does not reuse Pegboard.rebuild because that method owns
    # the complete board definition and would discard existing joinery features.
    module PanelPattern
      SHAPE_LABELS = {
        'circle' => '圆孔阵列',
        'rectangle' => '矩形孔阵列',
        'diamond' => '菱形孔阵列',
        'slot_h' => '横向长圆拉手孔',
        'slot_v' => '纵向长圆拉手孔',
        'arch' => '拱形开口'
      }.freeze

      DEFAULTS = {
        'shape' => 'circle',
        'size_x' => 8.0,
        'size_y' => 8.0,
        'center_x' => 0.0,
        'center_y' => 0.0,
        'offset_x' => 0.0,
        'offset_y' => 0.0,
        'columns' => 1,
        'rows' => 1,
        'excluded_columns' => [].freeze,
        'excluded_rows' => [].freeze,
        'spacing_x' => 20.0,
        'spacing_y' => 20.0,
        'edge_clearance' => 5.0
      }.freeze

      MAX_CUTOUTS = 2500
      module_function

      def normalize(raw, board)
        input = {}
        raw.each { |key, value| input[key.to_s] = value }
        params = DEFAULTS.merge(input)
        params['shape'] = params['shape'].to_s
        numeric_keys = %w[size_x size_y center_x center_y offset_x offset_y columns rows spacing_x spacing_y edge_clearance]
        begin
          numeric_keys.each { |key| params[key] = Float(params[key]) }
        rescue ArgumentError, TypeError
          raise ParameterError, '洞洞开孔参数中有无法识别的数字'
        end
        unless numeric_keys.all? { |key| params[key].finite? }
          raise ParameterError, '洞洞开孔参数必须是有限数字'
        end
        params['columns'] = integer_parameter(params['columns'], '列数')
        params['rows'] = integer_parameter(params['rows'], '行数')
        params['excluded_columns'] = index_list(params['excluded_columns'], params['columns'], '排除列')
        params['excluded_rows'] = index_list(params['excluded_rows'], params['rows'], '排除行')
        validate!(params, board)
        params
      end

      def integer_parameter(value, label)
        raise ParameterError, "#{label}必须是大于 0 的整数" unless value.positive? && value == value.round

        value.to_i
      end

      def index_list(value, maximum, label)
        values = case value
                 when nil then []
                 when Array then value
                 else value.to_s.split(/[\s,，;；]+/)
                 end
        values = values.reject { |item| item.to_s.strip.empty? }.map do |item|
          number = Float(item)
          unless number.finite? && number.positive? && number == number.round && number <= maximum
            raise ParameterError, "#{label}必须是 1 到 #{maximum} 的整数"
          end
          number.to_i
        rescue ArgumentError, TypeError
          raise ParameterError, "#{label}必须使用逗号分隔的整数"
        end
        values.uniq.sort
      end

      def validate!(params, board)
        raise ParameterError, '未知的洞洞开孔类型' unless SHAPE_LABELS.key?(params['shape'])
        raise ParameterError, '造型宽度和高度必须大于 0' unless params['size_x'].positive? && params['size_y'].positive?
        raise ParameterError, '边缘净距不能小于 0' if params['edge_clearance'].negative?
        raise ParameterError, '横向和纵向间距必须大于 0' unless params['spacing_x'].positive? && params['spacing_y'].positive?
        if %w[slot_h slot_v].include?(params['shape']) && long_dimension(params) < short_dimension(params)
          raise ParameterError, '长圆孔总长不能小于孔宽'
        end
        if params['shape'] == 'arch' && params['size_y'] < (params['size_x'] / 2.0)
          raise ParameterError, '拱形开口高度不能小于宽度的一半'
        end
        active_columns = active_indexes(params['columns'], params['excluded_columns'])
        active_rows = active_indexes(params['rows'], params['excluded_rows'])
        raise ParameterError, '排除后至少需要保留一个造型' if active_columns.empty? || active_rows.empty?

        count = active_columns.length * active_rows.length
        raise ParameterError, "造型数量为 #{count}，超过安全上限 #{MAX_CUTOUTS}" if count > MAX_CUTOUTS
        if adjacent_overlap?(active_columns, params['spacing_x'], extent_x(params))
          raise ParameterError, '横向间距不足，造型轮廓会重叠'
        end
        if adjacent_overlap?(active_rows, params['spacing_y'], extent_y(params))
          raise ParameterError, '纵向间距不足，造型轮廓会重叠'
        end

        contours(params).each do |points|
          xs = points.map(&:first)
          ys = points.map(&:last)
          clearance = params['edge_clearance']
          unless xs.min >= clearance && ys.min >= clearance &&
                 xs.max <= board['length'].to_f - clearance &&
                 ys.max <= board['width'].to_f - clearance
            raise ParameterError, '当前造型尺寸、位置或边缘净距超出所选板件'
          end
        end
        true
      end

      def long_dimension(params)
        params['shape'] == 'slot_v' ? params['size_y'] : params['size_x']
      end

      def short_dimension(params)
        params['shape'] == 'slot_v' ? params['size_x'] : params['size_y']
      end

      def extent_x(params)
        params['size_x']
      end

      def extent_y(params)
        params['shape'] == 'circle' ? params['size_x'] : params['size_y']
      end

      def active_indexes(count, excluded)
        (0...count).reject { |index| excluded.include?(index + 1) }
      end

      def adjacent_overlap?(indexes, spacing, extent)
        indexes.each_cons(2).any? { |left, right| ((right - left) * spacing) < extent }
      end

      def cutout_count(params)
        active_indexes(params['columns'], params.fetch('excluded_columns', [])).length *
          active_indexes(params['rows'], params.fetch('excluded_rows', [])).length
      end

      def build_feature(raw, board)
        {
          'type' => 'panel_cutout',
          'parameters' => normalize(raw, board),
          'depth' => board['thickness'].to_f
        }
      end

      def contours(feature_or_params, board = nil)
        params = feature_or_params['type'] == 'panel_cutout' ? feature_or_params.fetch('parameters') : feature_or_params
        params = normalize(params, board) if board
        centers(params).map { |center| contour(center, params) }
      end

      def centers(params)
        center_x = params['center_x'] + params.fetch('offset_x', 0.0)
        start_x = center_x - ((params['columns'] - 1) * params['spacing_x'] / 2.0)
        center_y = params['center_y'] + params.fetch('offset_y', 0.0)
        start_y = center_y - ((params['rows'] - 1) * params['spacing_y'] / 2.0)
        columns = active_indexes(params['columns'], params.fetch('excluded_columns', []))
        rows = active_indexes(params['rows'], params.fetch('excluded_rows', []))
        columns.map do |column|
          rows.map do |row|
            [start_x + (column * params['spacing_x']), start_y + (row * params['spacing_y'])]
          end
        end.flatten(1)
      end

      def contour(center, params)
        cx, cy = center
        case params['shape']
        when 'circle'
          regular_polygon(cx, cy, params['size_x'] / 2.0, circle_segments(params['size_x']), 0.0)
        when 'rectangle'
          rectangle(cx, cy, params['size_x'], params['size_y'])
        when 'diamond'
          [[cx, cy - params['size_y'] / 2.0], [cx + params['size_x'] / 2.0, cy],
           [cx, cy + params['size_y'] / 2.0], [cx - params['size_x'] / 2.0, cy]]
        when 'slot_h'
          obround(cx, cy, params['size_x'], params['size_y'], false)
        when 'slot_v'
          obround(cx, cy, params['size_y'], params['size_x'], true)
        when 'arch'
          arch(cx, cy, params['size_x'], params['size_y'])
        end
      end

      def rectangle(cx, cy, width, height)
        [[cx - width / 2.0, cy - height / 2.0], [cx + width / 2.0, cy - height / 2.0],
         [cx + width / 2.0, cy + height / 2.0], [cx - width / 2.0, cy + height / 2.0]]
      end

      def regular_polygon(cx, cy, radius, sides, start_angle)
        Array.new(sides) do |index|
          angle = start_angle + ((2.0 * Math::PI * index) / sides)
          [cx + (radius * Math.cos(angle)), cy + (radius * Math.sin(angle))]
        end
      end

      def obround(cx, cy, length, width, vertical)
        radius = width / 2.0
        half_straight = (length / 2.0) - radius
        points = []
        9.times do |index|
          angle = -Math::PI / 2.0 + (Math::PI * index / 8.0)
          points << [cx + half_straight + (radius * Math.cos(angle)), cy + (radius * Math.sin(angle))]
        end
        9.times do |index|
          angle = Math::PI / 2.0 + (Math::PI * index / 8.0)
          points << [cx - half_straight + (radius * Math.cos(angle)), cy + (radius * Math.sin(angle))]
        end
        return points unless vertical

        points.map { |x, y| [cx - (y - cy), cy + (x - cx)] }
      end

      def arch(cx, cy, width, height)
        radius = width / 2.0
        bottom = cy - height / 2.0
        top = cy + height / 2.0
        spring = top - radius
        points = [[cx - radius, bottom], [cx + radius, bottom]]
        17.times do |index|
          angle = Math::PI * index / 16.0
          points << [cx + (radius * Math.cos(angle)), spring + (radius * Math.sin(angle))]
        end
        points
      end

      def circle_segments(size_mm)
        return 24 if size_mm < 15.0
        return 32 if size_mm < 50.0

        48
      end
    end
  end
end
