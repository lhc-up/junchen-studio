# frozen_string_literal: true

require_relative 'core' unless defined?(OceanBoard::Joinery::Core)
require_relative 'board_profile' unless defined?(OceanBoard::Joinery::BoardProfile)

module OceanBoard
  module Joinery
    # A profile-owned, convex quarter-round operation for plugin boards.
    #
    # The operation accepts only a proven four-edge real rectangle. It never
    # derives a replacement from a bounding box, so an imported curve or an
    # irregular customer outline cannot silently be converted to a rectangle.
    # The four shortened straight segments retain their original owner UUIDs;
    # existing joinery therefore continues to resolve against the same edges.
    module RoundCorner
      CORNERS = %w[bottom_left bottom_right top_right top_left].freeze
      DEFAULT_SEGMENTS = 8
      EPSILON_MM = BoardProfile::EPSILON_MM
      module_function

      def build_feature(values, board, base_profile, uuid = nil)
        input = Core.stringify_keys(values || {})
        corners = Array(input['corners']).map(&:to_s).uniq
        invalid = corners - CORNERS
        raise ParameterError, '圆弧角位置无效' unless invalid.empty?
        raise ParameterError, '请至少选择一个需要圆弧化的板角' if corners.empty?

        radius = Core.positive(input.fetch('radius'), '圆弧角半径 R')
        segments = Integer(input.fetch('segments', DEFAULT_SEGMENTS))
        raise ParameterError, '圆弧分段数必须在 4 到 48 之间' unless segments.between?(4, 48)

        feature = {
          'type' => 'rounded_corners',
          'uuid' => uuid.to_s,
          'corners' => corners,
          'radius' => radius,
          'segments' => segments,
          'source' => 'selected_parametric_board'
        }
        apply(base_profile, board, feature)
        feature
      rescue ArgumentError, TypeError
        raise ParameterError, '圆弧角参数格式无效'
      end

      def apply(base_profile, board, raw_feature)
        profile = BoardProfile.normalize(base_profile)
        feature = Core.stringify_keys(raw_feature || {})
        corners = Array(feature['corners']).map(&:to_s).uniq
        raise ParameterError, '圆弧角特征没有有效角位' if corners.empty? || !(corners - CORNERS).empty?

        radius = Core.positive(feature.fetch('radius'), '圆弧角半径 R')
        segments = Integer(feature.fetch('segments', DEFAULT_SEGMENTS))
        length = Core.positive(board.fetch('length'), '板件长度')
        width = Core.positive(board.fetch('width'), '板件宽度')
        owners = rectangular_edge_owners(profile, length, width)
        validate_radius!(corners, radius, length, width)

        radii = CORNERS.to_h { |corner| [corner, corners.include?(corner) ? radius : 0.0] }
        result = []
        add_line(result, [radii['bottom_left'], 0.0], [length - radii['bottom_right'], 0.0], owners['bottom'])
        add_arc(result, 'bottom_right', [length - radii['bottom_right'], 0.0],
                [length, radii['bottom_right']], [length - radii['bottom_right'], radii['bottom_right']],
                radii['bottom_right'], segments, feature['uuid'])
        add_line(result, [length, radii['bottom_right']], [length, width - radii['top_right']], owners['right'])
        add_arc(result, 'top_right', [length, width - radii['top_right']],
                [length - radii['top_right'], width], [length - radii['top_right'], width - radii['top_right']],
                radii['top_right'], segments, feature['uuid'])
        add_line(result, [length - radii['top_right'], width], [radii['top_left'], width], owners['top'])
        add_arc(result, 'top_left', [radii['top_left'], width],
                [0.0, width - radii['top_left']], [radii['top_left'], width - radii['top_left']],
                radii['top_left'], segments, feature['uuid'])
        add_line(result, [0.0, width - radii['top_left']], [0.0, radii['bottom_left']], owners['left'])
        add_arc(result, 'bottom_left', [0.0, radii['bottom_left']],
                [radii['bottom_left'], 0.0], [radii['bottom_left'], radii['bottom_left']],
                radii['bottom_left'], segments, feature['uuid'])

        points = BoardProfile.points_from_segments(result)
        BoardProfile.normalize(profile.merge(
          'profile_uuid' => BoardProfile.profile_uuid(points),
          'source' => 'rounded_real_rectangle',
          'segments' => result
        ))
      rescue ArgumentError, TypeError, KeyError
        raise ParameterError, '圆弧角特征数据格式无效'
      end

      def rectangular_edge_owners(profile, length, width)
        segments = profile['segments']
        unless segments.length == 4 && segments.all? { |segment| segment['kind'] == 'line' }
          raise ParameterError, '圆弧角只加工真实四边矩形板；曲线板或异形板不会用包围框重建'
        end

        owners = {}
        segments.each do |segment|
          side = rectangle_side(segment, length, width)
          raise ParameterError, '板件基础轮廓不是可证明的四边矩形，已阻止理论矩形替换' unless side
          raise ParameterError, '板件基础轮廓存在重复边，无法安全添加圆弧角' if owners.key?(side)

          owners[side] = segment['owner_uuid']
        end
        unless owners.keys.sort == %w[bottom left right top]
          raise ParameterError, '板件基础轮廓缺少完整四边，无法安全添加圆弧角'
        end

        owners
      end

      def rectangle_side(segment, length, width)
        start_point = segment['start']; end_point = segment['end']
        return 'bottom' if full_horizontal?(start_point, end_point, 0.0, length)
        return 'top' if full_horizontal?(start_point, end_point, width, length)
        return 'left' if full_vertical?(start_point, end_point, 0.0, width)
        return 'right' if full_vertical?(start_point, end_point, length, width)

        nil
      end

      def full_horizontal?(first, second, y, length)
        near?(first[1], y) && near?(second[1], y) &&
          [first[0].to_f, second[0].to_f].minmax.zip([0.0, length]).all? { |a, b| near?(a, b) }
      end

      def full_vertical?(first, second, x, width)
        near?(first[0], x) && near?(second[0], x) &&
          [first[1].to_f, second[1].to_f].minmax.zip([0.0, width]).all? { |a, b| near?(a, b) }
      end

      def validate_radius!(corners, radius, length, width)
        sums = {
          '下边' => (%w[bottom_left bottom_right] & corners).length * radius,
          '上边' => (%w[top_left top_right] & corners).length * radius,
          '左边' => (%w[bottom_left top_left] & corners).length * radius,
          '右边' => (%w[bottom_right top_right] & corners).length * radius
        }
        limits = { '下边' => length, '上边' => length, '左边' => width, '右边' => width }
        invalid = sums.find { |side, sum| sum >= limits.fetch(side) - EPSILON_MM }
        return unless invalid

        side, sum = invalid
        raise ParameterError, "#{side}圆弧半径合计 #{sum.round(3)}mm 已占满板边，请减小 R 值或减少角位"
      end

      def add_line(result, first, second, owner_uuid)
        return if BoardProfile.same_point?(first, second)

        result << BoardProfile.make_line(first, second, result.length, owner_uuid)
      end

      def add_arc(result, corner, first, second, center, radius, segments, feature_uuid)
        return if radius <= EPSILON_MM

        start_angle = Math.atan2(first[1] - center[1], first[0] - center[0])
        sweep = Math::PI / 2.0
        samples = (0..segments).map do |index|
          angle = start_angle + sweep * index / segments.to_f
          [(center[0] + radius * Math.cos(angle)).round(6),
           (center[1] + radius * Math.sin(angle)).round(6)]
        end
        uuid_seed = feature_uuid.to_s.empty? ? "rounded-corner:#{corner}" : "#{feature_uuid}:#{corner}"
        result << {
          'uuid' => uuid_seed,
          'owner_uuid' => uuid_seed,
          'kind' => 'arc',
          'start' => BoardProfile.normalize_point(first),
          'end' => BoardProfile.normalize_point(second),
          'center' => BoardProfile.normalize_point(center),
          'radius' => radius,
          'sweep' => sweep,
          'segments' => segments,
          'points' => samples
        }
      end

      def near?(first, second)
        (first.to_f - second.to_f).abs <= EPSILON_MM
      end
    end
  end
end
