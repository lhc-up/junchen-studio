# frozen_string_literal: true

module OceanBoard
  module Joinery
    class ParameterError < StandardError; end
    class ConnectionError < ParameterError; end

    module Core
      DEFAULTS = {
        'length' => 600.0,
        'width' => 300.0,
        'thickness' => 18.0,
        'cutter_diameter' => 4.0,
        'fit_clearance' => 0.0,
        'min_wall' => 4.0
      }.freeze
      TYPES = %w[open_tenon half_hidden_tenon hidden_tenon through_slot blind_slot stopped_slot].freeze
      JOINT_TYPES = %w[open half_hidden hidden].freeze
      JOINT_SYSTEMS = %w[rectilinear dovetail interlocking_slot].freeze
      # 兼容旧版本输入，但模型与 DXF 始终输出净尺寸直角轮廓；刀具补偿交给 CAM。
      LEGACY_RELIEF_STYLES = %w[none dogbone t_bone].freeze
      SIDES = %w[x_min x_max y_min y_max].freeze
      MANUAL_TENON_SIDES = (SIDES + %w[x_both y_both]).freeze
      MANUAL_TENON_POSITION_DIRECTIONS = %w[toward_min toward_max centered].freeze
      RESIZE_ANCHORS = %w[min center max].freeze

      module_function

      def number(value, label)
        result = Float(value)
        raise ParameterError, "#{label}必须是有限数值" unless result.finite?
        result
      rescue ArgumentError, TypeError
        raise ParameterError, "#{label}必须是数值"
      end

      def positive(value, label)
        result = number(value, label)
        raise ParameterError, "#{label}必须大于0" unless result.positive?
        result
      end

      def integer(value, label)
        result = Integer(value)
        raise ParameterError, "#{label}必须大于或等于1" if result < 1
        result
      rescue ArgumentError, TypeError
        raise ParameterError, "#{label}必须是整数"
      end

      def validate_board(input)
        p = DEFAULTS.merge(stringify_keys(input))
        %w[length width thickness cutter_diameter min_wall].each { |key| p[key] = positive(p[key], key) }
        # Model-side clearance was removed in v1.40.11. Keep the field only as
        # a fixed schema value for existing serializers; production CAD owns
        # the machining allowance.
        p['fit_clearance'] = 0.0
        raise ParameterError, '刀具直径不得大于板件长度或宽度' if p['cutter_diameter'] > [p['length'], p['width']].min
        raise ParameterError, '最小壁厚必须小于板厚的一半' if p['min_wall'] * 2.0 >= p['thickness']
        p
      end

      # Production CAD consumes the measured, finished board geometry. The
      # generator-only min_wall/thickness relationship must not reject a real
      # featureless panel merely because an old/default min_wall attribute is
      # still present (for example an 8 mm blank panel with min_wall = 4 mm).
      # Profile closure, plate topology and machining-feature depth remain
      # fail-closed in their geometry/feature owners downstream.
      def validate_production_board(input)
        p = DEFAULTS.merge(stringify_keys(input))
        %w[length width thickness cutter_diameter min_wall].each { |key| p[key] = positive(p[key], key) }
        p['fit_clearance'] = 0.0
        raise ParameterError, '刀具直径不得大于板件长度或宽度' if p['cutter_diameter'] > [p['length'], p['width']].min

        p
      end

      def resize_board(current, input)
        existing = validate_board(current)
        requested = stringify_keys(input)
        dimensions = {}
        %w[length width thickness].each do |key|
          dimensions[key] = requested[key] if requested.key?(key)
        end
        validate_board(existing.merge(dimensions))
      end

      def resize_anchor_shift(old_board, new_board, anchor)
        mode = anchor.to_s
        raise ParameterError, '尺寸基点必须是局部原点、中心或最大角' unless RESIZE_ANCHORS.include?(mode)
        ratio = { 'min' => 0.0, 'center' => 0.5, 'max' => 1.0 }.fetch(mode)
        %w[length width thickness].map do |key|
          (old_board[key].to_f - new_board[key].to_f) * ratio
        end
      end

      def build_feature(type, input, board)
        type = type.to_s
        raise ParameterError, '不支持的加工类型' unless TYPES.include?(type)
        p = stringify_keys(input)
        feature = if type.end_with?('tenon')
                    validate_tenon(type, p, board)
                  else
                    validate_slot(type, p, board)
                  end
        feature['type'] = type
        feature
      end

      def build_manual_features(type, input, board)
        normalized = stringify_keys(input)
        sides = type.to_s.end_with?('_tenon') ? manual_tenon_sides(normalized['side']) : [nil]
        sides.map do |side|
          values = side ? normalized.merge('side' => side) : normalized
          if side
            edge_specs = normalized['edge_specs'].is_a?(Hash) ? normalized['edge_specs'] : {}
            edge = edge_specs[side] || edge_specs[side.to_sym]
            edge = stringify_keys(edge) if edge.is_a?(Hash)
            values = values.merge(
              'edge_outer' => edge['outer'], 'edge_u_min' => edge['u_min'],
              'edge_u_max' => edge['u_max'], 'edge_span' => edge['span'] || edge['u_limit'],
              'profile_edge_uuid' => edge['profile_edge_uuid']
            ) if edge
            if normalized['layout'].to_s == 'edge_offset'
              raise ParameterError, '所选方向没有可参数定位的真实直线端面' unless edge

              placement = manual_tenon_edge_placement(
                edge, normalized['position'], normalized['width'], normalized['position_direction']
              )
              values = values.merge(
                'centers' => [placement['center']], 'count' => 1, 'margin' => 0.0,
                'position' => placement['position'],
                'position_direction' => placement['direction'],
                'placement_start' => placement['start'], 'placement_end' => placement['end']
              )
            end
            if truthy?(normalized['auto_size'])
              values = values.merge(
                manual_tenon_auto_parameters(board, side, edge, normalized['count'])
              )
            end
          end
          build_feature(type, values, board)
        end
      end

      def validate_joint(input, tenon_board, mortise_board, contact_span, contact_height)
        p = stringify_keys(input)
        joint_type = (p['joint_type'] || 'half_hidden').to_s
        raise ParameterError, '榫卯类型必须是明榫、半暗榫或传统暗榫' unless JOINT_TYPES.include?(joint_type)
        requested_depth = positive(p.fetch('depth', 12.0), '榫卯深度')
        depth = joint_type == 'open' ? mortise_board['thickness'] : requested_depth
        nominal_width = positive(p.fetch('width', 30.0), '榫头宽度')
        count = integer(p.fetch('count', 1), '榫头数量')
        edge_flush = %w[open half_hidden].include?(joint_type) && truthy?(p['edge_flush'])
        margin = edge_flush ? 0.0 : positive(p.fetch('margin', tenon_board['min_wall']), '端部余量')
        default_margin = edge_flush ? 0.0 : margin
        start_margin = nonnegative(p.fetch('start_margin', default_margin), '前端余量')
        end_margin = nonnegative(p.fetch('end_margin', default_margin), '后端余量')
        clearance = 0.0
        requested_relief = (p['relief_style'] || 'none').to_s
        raise ParameterError, '旧刀补参数无法识别' unless LEGACY_RELIEF_STYLES.include?(requested_relief)
        relief_style = 'none'
        raise ParameterError, '总配合间隙不得小于0' if clearance.negative?
        raise ParameterError, '榫头宽度小于刀具直径，无法加工' if nominal_width < tenon_board['cutter_diameter']
        raise ParameterError, '卯孔宽度小于刀具直径，无法加工' if nominal_width + clearance < mortise_board['cutter_diameter']
        raise ParameterError, '榫卯深度大于卯板厚度' if depth > mortise_board['thickness']
        if joint_type != 'open' && depth > mortise_board['thickness'] - mortise_board['min_wall']
          raise ParameterError, '盲卯深度必须给卯板保留底部壁厚'
        end
        span = positive(contact_span, '接合区长度')
        automatic = truthy?(p['auto_size'])
        widths = nil
        gaps = nil
        if %w[open half_hidden].include?(joint_type)
          if edge_flush && automatic
            # The recommended tenon width is authoritative. Any remainder from
            # the real contact span is distributed only through the internal
            # complementary gaps; start/end remain exactly flush. This lets a
            # drawer use a real 65.00 mm tenon on a 454 mm edge without creating
            # a fragile end shoulder: 4 x 65 + 3 x 64.666666... = 454.
            pattern = controlled_edge_flush_pattern(
              span, nominal_width, count, start_margin, end_margin
            )
            widths = pattern['widths']
            gaps = pattern['gaps']
            centers = pattern['centers']
          else
            centers = alternating_centers_between(span, nominal_width, count, start_margin, end_margin)
          end
        else
          centers = equal_centers(span, nominal_width, count, margin)
        end
        height = positive(contact_height, '接合区高度')
        z_inset = 0.0
        if joint_type == 'hidden'
          # 恢复最早版传统暗榫：榫头在板厚中居中，上下各保留最小壁厚。
          # 18mm 板、默认 4mm 壁厚时，实际榫头厚度为 10mm（4 + 10 + 4）。
          z_inset = tenon_board['min_wall']
          height -= 2.0 * z_inset
          raise ParameterError, '接合区高度不足以保留传统暗榫上下壁' unless height.positive?
        end
        {
          'joint_type' => joint_type, 'depth' => depth, 'nominal_width' => nominal_width,
          'mortise_width' => nominal_width + clearance, 'count' => count,
          'margin' => margin, 'start_margin' => start_margin, 'end_margin' => end_margin,
          'clearance' => clearance, 'centers' => centers,
          'widths' => widths, 'gaps' => gaps,
          'height' => height, 'z_inset' => z_inset,
          'joint_style' => if joint_type == 'open'
                             'alternating_finger'
                           elsif joint_type == 'half_hidden'
                             'half_blind_tab_slot'
                           else
                             'traditional_blind_tenon'
                           end,
          'end_style' => if edge_flush
                           'edge_flush'
                         else
                           'shouldered'
                         end,
          'relief_style' => relief_style,
          'cutter_diameter' => [tenon_board['cutter_diameter'], mortise_board['cutter_diameter']].max
        }
      end

      def recommend_joint(contact_span, tenon_board, mortise_board, joint_type = 'half_hidden')
        return recommend_finger_joint(contact_span, tenon_board, mortise_board) if joint_type.to_s == 'open'

        if joint_type.to_s == 'half_hidden'
          return recommend_finger_joint(contact_span, tenon_board, mortise_board).merge(
            'joint_style' => 'half_blind_tab_slot',
            'basis' => '完全复用明榫宽度、数量、端距和交错位置；互补卯位改为盲卯'
          )
        end

        recommend_traditional_hidden_joint(contact_span, tenon_board, mortise_board)
      end

      # 抽屉的有效接合边由 Drawer 先扣除两端对称结构带。剩余长度严格按
      # “榫-空-榫”交替等分，避免短抽屉退化成整边一根榫，也避免长边因
      # 整毫米取整而出现榫宽、空位不一致。
      def recommend_drawer_edge_joint(contact_span, tenon_board, mortise_board, joint_type)
        return recommend_traditional_hidden_joint(contact_span, tenon_board, mortise_board) if joint_type.to_s == 'hidden'

        span = positive(contact_span, '抽屉接合边长度')
        cutter = [tenon_board['cutter_diameter'], mortise_board['cutter_diameter']].max
        min_width = [tenon_board['thickness'].to_f, mortise_board['thickness'].to_f,
                     tenon_board['min_wall'].to_f * 2.0, mortise_board['min_wall'].to_f * 2.0,
                     cutter * 3.0, 12.0].max
        raise ParameterError, '抽屉扣除两端结构带后过短，无法生成强度足够的均分榫卯' if span < min_width
        # Keep segments shop-readable without forcing a 1 mm design rounding.
        # Short edges prefer two tenons when physically possible; long edges
        # add count only as needed to keep every equal segment near 75 mm.
        desired_count = [(((span / 75.0) + 1.0) / 2.0).ceil, 2].max
        max_count = [(((span / min_width) + 1.0) / 2.0).floor, 1].max
        count = [[desired_count, max_count].min, 20].min
        width = span / (2.0 * count - 1.0)
        {
          'contact_span' => span, 'width' => width, 'count' => count,
          'margin' => 0.0, 'start_margin' => 0.0, 'end_margin' => 0.0,
          'joint_style' => joint_type.to_s == 'open' ? 'drawer_edge_finger' : 'drawer_edge_half_blind',
          'end_style' => joint_type.to_s == 'open' ? 'edge_flush' : 'blind_edge_flush',
          'basis' => "抽屉两端结构带之间按#{2 * count - 1}个等宽榫/空区间均分，生成#{count}个榫"
        }
      end

      # 最早版传统暗榫的独立宽度与数量规则。它不复用后来的 CNC 半暗榫指接尺寸。
      def recommend_traditional_hidden_joint(contact_span, tenon_board, mortise_board)
        span = positive(contact_span, '接合区长度')
        cutter = [tenon_board['cutter_diameter'], mortise_board['cutter_diameter']].max
        min_width = [30.0, cutter * 2.0, tenon_board['thickness'] * 1.5].max
        max_width = [72.0, tenon_board['thickness'] * 4.0].min
        margin = [[span * 0.05, 8.0].max, 24.0].min
        count = [[(span / 250.0).ceil, 1].max, 3].min
        loop do
          usable = span - 2.0 * margin
          max_for_count = (usable - margin * (count - 1)) / count.to_f
          break if count == 1 || max_for_count >= min_width
          count -= 1
        end
        usable = span - 2.0 * margin
        max_for_count = (usable - margin * (count - 1)) / count.to_f
        raise ParameterError, '接合区太窄，无法保留传统暗榫安全端距和最小榫宽' if max_for_count < min_width
        desired_width = 18.0 + span * 0.12
        width = [[desired_width, min_width].max, max_width, max_for_count].min
        {
          'width' => (width * 10.0).round / 10.0,
          'count' => count,
          'margin' => (margin * 10.0).round / 10.0,
          'contact_span' => (span * 10.0).round / 10.0,
          'joint_style' => 'traditional_blind_tenon',
          'basis' => '旧版等间距居中暗榫；每250mm一级，最多3榫，榫宽上限72mm'
        }
      end

      # 共用竖隔板采用左右层板对插：18mm 隔板时每侧进入 8mm，中央留 2mm。
      # 其他厚度按同一规则缩放，并保留至少 2mm 的装配间隙。
      def shared_divider_tenon_depth(divider_board)
        thickness = positive(divider_board['thickness'], '竖隔板厚度')
        center_gap = [2.0, divider_board['fit_clearance'].to_f * 2.0].max
        depth = (thickness - center_gap) / 2.0
        raise ParameterError, '竖隔板太薄，无法生成双向对插榫' if depth < divider_board['cutter_diameter'].to_f / 2.0
        (depth * 10.0).floor / 10.0
      end

      def manual_tenon_sides(value)
        side = (value || 'x_max').to_s
        raise ParameterError, '加工边必须是左右两端、上下两端或任一单边' unless MANUAL_TENON_SIDES.include?(side)
        return %w[x_min x_max] if side == 'x_both'
        return %w[y_min y_max] if side == 'y_both'

        [side]
      end

      # 单板自动榫采用“榫-空-榫”的对称交替布局，首尾永远是榫。
      # 优先使用最少的 2..3 个榫，使等分宽度不超过 120mm；超长边最多放宽到 180mm，
      # 避免为了追求小榫宽而生成过多接头。202mm 接合边因此得到 67.3/67.4/67.3mm。
      def manual_tenon_auto_parameters(board, side, edge = nil, requested_count = nil)
        expanded = manual_tenon_sides(side)
        edge = stringify_keys(edge) if edge.is_a?(Hash)
        span = if edge
                 positive(edge['span'] || edge['u_limit'], '真实直线端面长度')
               else
                 expanded.first.start_with?('x_') ? board['width'].to_f : board['length'].to_f
               end
        count = if requested_count.nil? || requested_count.to_s.empty?
                  (2..3).find { |candidate| span / (2 * candidate - 1).to_f <= 120.0 } || 3
                else
                  integer(requested_count, '榫头数量')
                end
        raise ParameterError, '自动均分榫头数量必须是1至20个' unless count.between?(1, 20)

        # n个榫和n-1个空位严格等分同一条真实直线端面。
        # 500mm / (2*3-1) = 100mm，所得节奏为100榫/100空/100榫/100空/100榫。
        width = span / (2 * count - 1).to_f
        minimum = [board['thickness'].to_f * 2.0, board['cutter_diameter'].to_f * 3.0, 36.0].max
        raise ParameterError, '接合边太短，无法生成强度足够的两端自动榫' if width < minimum

        {
          'width' => width,
          'count' => count,
          'margin' => 0.0,
          'auto_size' => true,
          'layout' => 'alternating_end_tabs',
          'source_span' => (span * 10.0).round / 10.0,
          'edge_outer' => edge && edge['outer'],
          'edge_u_min' => edge && edge['u_min'],
          'edge_u_max' => edge && edge['u_max'],
          'edge_span' => span,
          'profile_edge_uuid' => edge && edge['profile_edge_uuid'],
          'basis' => '真实最外侧直线端面；首尾为榫；n个榫与n-1个空位严格等宽'
        }
      end

      # CNC 明榫采用 A/B 交错箱形指接。榫片随接合宽度变宽，同时最多只放 3 片，
      # 避免海洋板边缘被切成过密、过弱的小齿。
      def recommend_finger_joint(contact_span, tenon_board, mortise_board)
        span = positive(contact_span, '接合区长度')
        cutter = [tenon_board['cutter_diameter'], mortise_board['cutter_diameter']].max
        # Automatic interior joints must keep a full structural shoulder at
        # both ends. The former 2%/6mm rule produced 6.6mm slivers on a common
        # 332mm shelf edge: technically drawable, but visually fragile and too
        # close to the 3mm cutter-relief envelope. Use at least one board
        # thickness (and three cutter diameters) so the generated joinery is
        # symmetric, robust and directly machinable. Edge-flush perimeter and
        # drawer rules remain separate and intentionally keep zero margins.
        margin = [tenon_board['thickness'].to_f, mortise_board['thickness'].to_f,
                  cutter * 3.0, 18.0].max
        count = [[(span / 250.0).ceil, 1].max, 3].min
        min_width = [tenon_board['thickness'] * 2.0, cutter * 3.0, 36.0].max
        desired_width = 45.0 + span * 0.12
        usable = span - 2.0 * margin
        min_gap = [cutter * 2.0, 12.0].max
        max_width = count == 1 ? usable : (usable - (count - 1) * min_gap) / count.to_f
        raise ParameterError, '接合区太窄，无法生成CNC明榫指接' if max_width < min_width
        width = [[desired_width, min_width].max, 120.0, max_width].min
        width = (width * 10.0).round / 10.0
        {
          'width' => width, 'count' => count, 'margin' => (margin * 10.0).round / 10.0,
          'contact_span' => (span * 10.0).round / 10.0,
          'joint_style' => 'alternating_finger',
          'basis' => 'A/B交错箱形指接；榫片随接合宽度增大；最多3片'
        }
      end

      def validate_tenon(type, p, board)
        side = (p['side'] || 'x_max').to_s
        raise ParameterError, '榫头边必须是x_min、x_max、y_min或y_max' unless SIDES.include?(side)
        layout = p['layout'].to_s
        positioned = %w[positioned edge_offset].include?(layout)
        nominal = positive(p['width'], '榫宽')
        projection = positive(p['projection'], '榫长')
        clearance = 0.0
        actual = nominal - clearance
        raise ParameterError, '扣除配合间隙后的榫宽必须大于0' unless actual.positive?
        raise ParameterError, '榫宽小于刀具直径，无法加工' if actual < board['cutter_diameter']
        raise ParameterError, '榫头伸出长度小于刀具半径，无法加工' if projection < board['cutter_diameter'] / 2.0
        count = positioned ? Array(p['centers']).length : integer(p.fetch('count', 1), '榫头数量')
        raise ParameterError, '定位加榫至少需要一个有效位置' if positioned && count.zero?
        raise ParameterError, '定位加榫一次最多支持20个位置' if positioned && count > 20
        auto_end_tabs = truthy?(p['auto_size']) && p['layout'].to_s == 'alternating_end_tabs'
        margin = if auto_end_tabs || positioned
                   nonnegative(p.fetch('margin', 0.0), '端部余量')
                 else
                   positive(p.fetch('margin', board['min_wall']), '端部余量')
                 end
        available = if p['edge_span'].nil?
                      side.start_with?('x_') ? board['width'].to_f : board['length'].to_f
                    else
                      positive(p['edge_span'], '真实直线端面长度')
                    end
        edge_u_min = p['edge_u_min'].nil? ? 0.0 : number(p['edge_u_min'], '真实端面起点')
        centers = if positioned
                    positioned_tenon_centers(p['centers'], available, edge_u_min, actual)
                  elsif auto_end_tabs
                     pattern = controlled_edge_flush_pattern(available, nominal, count, 0.0, 0.0)
                     actual = nominal
                     pattern['centers'].map { |center| center + edge_u_min }
                   else
                     equal_centers(available, actual, count, margin).map { |center| center + edge_u_min }
                   end
        if type == 'hidden_tenon'
          z_height = positive(p.fetch('height', board['thickness'] - 2.0 * board['min_wall']), '传统暗榫厚度')
          z_offset = (board['thickness'] - z_height) / 2.0
          raise ParameterError, '传统暗榫上下壁厚不足' if z_offset < board['min_wall']
        else
          z_height = board['thickness']
          z_offset = 0.0
        end
        {
          'side' => side, 'nominal_width' => nominal, 'actual_width' => actual,
          'projection' => projection, 'count' => count, 'margin' => margin,
          'centers' => centers, 'z_offset' => z_offset, 'z_height' => z_height,
          'clearance' => clearance, 'cutter_diameter' => board['cutter_diameter'],
          'joint_type' => if type == 'hidden_tenon'
                            'hidden'
                          elsif type == 'half_hidden_tenon'
                            'half_hidden'
                          else
                            'open'
                          end,
          'joint_style' => if type == 'hidden_tenon'
                             'traditional_blind_tenon'
                           elsif type == 'half_hidden_tenon'
                             'half_blind_tab_slot'
                           else
                             'manual_open_tenon'
                           end,
           'machining_mode' => 'profile_cut',
           'auto_size' => auto_end_tabs, 'layout' => layout,
           'source_span' => p['source_span'].to_f,
           'edge_outer' => p['edge_outer'], 'edge_u_min' => edge_u_min,
           'edge_u_max' => p['edge_u_max'], 'edge_span' => available,
           'profile_edge_uuid' => p['profile_edge_uuid'].to_s,
           'edge_position' => p['position'], 'position_direction' => p['position_direction'],
           'placement_start' => p['placement_start'], 'placement_end' => p['placement_end'],
           'basis' => if layout == 'edge_offset'
                        '真实端面参数定位；位置从端面起点量取并按指定方向展开'
                      elsif positioned
                        '模型点击定位；中心按真实直线端面局部坐标保存'
                      else
                        p['basis'].to_s
                      end
        }
      end

      def manual_tenon_edge_placement(edge, position, width, direction)
        values = stringify_keys(edge || {})
        u_min = number(values.fetch('u_min', 0.0), '真实端面起点')
        span = positive(values['span'] || values['u_limit'], '真实直线端面长度')
        u_max = values['u_max'].nil? ? u_min + span : number(values['u_max'], '真实端面终点')
        unless (u_max - u_min - span).abs <= 1.0e-4
          raise ParameterError, '真实端面起点、终点和长度不一致'
        end

        offset = nonnegative(position, '沿边定位值')
        nominal_width = positive(width, '榫宽')
        mode = direction.to_s
        unless MANUAL_TENON_POSITION_DIRECTIONS.include?(mode)
          raise ParameterError, '展开方向必须是向起点、向终点或以定位值居中'
        end

        reference = u_min + offset
        start_position, end_position = case mode
                                       when 'toward_min'
                                         [reference - nominal_width, reference]
                                       when 'toward_max'
                                         [reference, reference + nominal_width]
                                       else
                                         [reference - nominal_width / 2.0, reference + nominal_width / 2.0]
                                       end
        tolerance = 1.0e-6
        if start_position < u_min - tolerance || end_position > u_max + tolerance
          raise ParameterError,
                "定位榫区间#{(start_position - u_min).round(3)}..#{(end_position - u_min).round(3)}mm超出真实端面0..#{span.round(3)}mm"
        end

        {
          'position' => offset.round(6), 'direction' => mode,
          'start' => start_position.round(6), 'end' => end_position.round(6),
          'center' => ((start_position + end_position) / 2.0).round(6)
        }
      end

      def positioned_tenon_centers(values, available, edge_u_min, width)
        half = width.to_f / 2.0
        minimum = edge_u_min.to_f + half
        maximum = edge_u_min.to_f + available.to_f - half
        raise ParameterError, '当前真实直线边短于一个完整榫宽' if maximum < minimum

        centers = Array(values).map { |value| number(value, '定位榫头中心') }.sort
        centers.each do |center|
          unless center.between?(minimum - 1.0e-6, maximum + 1.0e-6)
            raise ParameterError, "定位榫头必须离真实边端至少#{half.round(1)}mm"
          end
        end
        centers.each_cons(2) do |first, second|
          raise ParameterError, '定位榫头互相重叠，请重新取点' if second - first < width.to_f - 1.0e-6
        end
        centers.map { |center| center.round(6) }
      end

      def validate_slot(type, p, board)
        nominal = positive(p['width'], '槽宽')
        clearance = 0.0
        requested_relief = (p['relief_style'] || 'none').to_s
        raise ParameterError, '旧刀补参数无法识别' unless LEGACY_RELIEF_STYLES.include?(requested_relief)
        relief_style = 'none'
        raise ParameterError, '总配合间隙不得小于0' if clearance.negative?
        actual = nominal + clearance
        raise ParameterError, '槽宽小于刀具直径，无法加工' if actual < board['cutter_diameter']
        length = positive(p['length'], '槽长')
        count = integer(p.fetch('count', 1), '槽数量')
        x = number(p.fetch('x', board['length'] / 2.0), '槽中心X')
        margin = positive(p.fetch('margin', board['min_wall']), '边距')
        centers = equal_centers(board['width'], actual, count, margin)
        depth = type == 'through_slot' ? board['thickness'] : positive(p.fetch('depth', board['thickness'] / 2.0), '槽深')
        raise ParameterError, '暗槽或止槽必须保留底部壁厚' if type != 'through_slot' && depth > board['thickness'] - board['min_wall']
        raise ParameterError, '槽深不得超过板厚' if depth > board['thickness']
        half = length / 2.0
        raise ParameterError, '槽在X方向越界或壁厚不足' if x - half < margin || x + half > board['length'] - margin
        if type == 'stopped_slot'
          stop_margin = positive(p.fetch('stop_margin', margin), '止槽端部余量')
          raise ParameterError, '止槽端部余量不足' if x - half < stop_margin || x + half > board['length'] - stop_margin
        end
        {
          'nominal_width' => nominal, 'actual_width' => actual, 'length' => length,
          'depth' => depth, 'count' => count, 'x' => x, 'margin' => margin,
          'centers' => centers, 'clearance' => clearance,
          'stop_margin' => p.fetch('stop_margin', margin).to_f,
          'relief_style' => relief_style, 'cutter_diameter' => board['cutter_diameter'],
          'machining_mode' => type == 'through_slot' ? 'through_cut' : 'blind_pocket'
        }
      end

      def equal_centers(span, item_width, count, margin)
        usable = span - 2.0 * margin
        required = item_width * count
        raise ParameterError, '数量、宽度和边距导致特征越界' if required > usable
        return [span / 2.0] if count == 1
        gap = (usable - required) / (count - 1).to_f
        raise ParameterError, '相邻特征间壁厚不足' if gap < margin
        first = margin + item_width / 2.0
        Array.new(count) { |index| first + index * (item_width + gap) }
      end

      def alternating_centers(span, item_width, count, margin)
        alternating_centers_between(span, item_width, count, margin, margin)
      end

      def alternating_centers_between(span, item_width, count, start_margin, end_margin)
        usable = span - start_margin - end_margin
        required = item_width * count
        raise ParameterError, '明榫数量、宽度和端距导致特征越界' if required > usable
        return [start_margin + usable / 2.0] if count == 1
        gap = (usable - required) / (count - 1).to_f
        raise ParameterError, '明榫片之间没有足够的互补缺口' if gap < item_width * 0.65
        first = start_margin + item_width / 2.0
        Array.new(count) { |index| first + index * (item_width + gap) }
      end

      # One canonical source for an automatic edge-flush pattern. The chosen
      # tenon width stays exact and the remaining span is shared symmetrically
      # by internal gaps. Widths, gaps and centers travel together so matching
      # mortises never infer a different value.
      def controlled_edge_flush_pattern(span, requested_width, count, start_margin = 0.0, end_margin = 0.0)
        usable = span.to_f - start_margin.to_f - end_margin.to_f
        raise ParameterError, '首尾无小肩榫卯没有可用接合长度' unless usable.positive?

        resolved_count = count.to_i
        width = requested_width.to_f
        width = usable if resolved_count == 1
        raise ParameterError, '首尾无小肩榫卯的榫宽无效' unless width.positive?
        required = width * resolved_count
        raise ParameterError, '首尾无小肩榫卯的榫宽和数量超过接合边' if required > usable + 0.000001

        gaps = if resolved_count == 1
                 []
               else
                 gap = (usable - required) / (resolved_count - 1).to_f
                 raise ParameterError, '首尾无小肩榫卯的内部空位过窄，请减小榫宽或数量' if gap < width * 0.65
                 Array.new(resolved_count - 1, gap)
               end

        cursor = start_margin.to_f
        centers = Array.new(resolved_count) do |index|
          center = cursor + width / 2.0
          cursor += width
          cursor += gaps[index] if index < gaps.length
          center
        end
        {
          'width' => width,
          'widths' => Array.new(resolved_count, width),
          'gaps' => gaps,
          'centers' => centers
        }
      end

      def nonnegative(value, label)
        result = number(value, label)
        raise ParameterError, "#{label}不得小于0" if result.negative?
        result
      end

      def truthy?(value)
        value == true || value.to_s == 'true'
      end

      def stringify_keys(hash)
        result = {}
        hash.each { |key, value| result[key.to_s] = value }
        result
      end
    end
  end
end
