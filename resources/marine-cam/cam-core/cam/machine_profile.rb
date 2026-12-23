# frozen_string_literal: true

require_relative '../core' unless defined?(OceanBoard::Joinery::Core)

module OceanBoard
  module Joinery
    module Cam
      module MachineProfile
        ORIGINS = %w[bottom_left bottom_right top_left top_right].freeze
        VERIFICATION_STATE = 'reference_format_matched_trial_cut_pending'
        DEFAULT_ACTIVE_TOOLS = [
          { 'slot' => 1, 'controller_number' => 1, 'name' => '1号刀位', 'kind' => 'flat_end_mill', 'diameter' => 4.0 },
          { 'slot' => 2, 'controller_number' => 2, 'name' => '2号刀位', 'kind' => 'flat_end_mill', 'diameter' => 6.0 },
          { 'slot' => 3, 'controller_number' => 3, 'name' => '3号刀位', 'kind' => 'flat_end_mill', 'diameter' => 8.0 },
          { 'slot' => 4, 'controller_number' => 4, 'name' => '4号刀位', 'kind' => 'flat_end_mill', 'diameter' => 10.0 }
        ].freeze
        DEFAULTS = {
          'id' => 'generic_atc_v2',
          'name' => '四刀自动换刀（通用参数/待控制器确认）',
          'machine_name' => '',
          'machine_family' => '通用可配置',
          'controller' => '待确认具体控制器',
          'verification_state' => VERIFICATION_STATE,
          'postprocessor_version' => 2,
          'encoding' => 'ASCII',
          'line_ending' => 'CRLF',
          'file_extension' => '.nc',
          'work_offset' => 'G56',
          'program_header_mode' => 'standard',
          'origin' => 'bottom_right',
          'z_zero' => 'spoilboard',
          'z_positive_direction' => 'up',
          'safe_z' => 45.0,
          'approach_clearance' => 2.0,
          'through_cut_z' => -0.3,
          'spindle_rpm' => 18_000,
          'plunge_feed' => 2_000.0,
          'cut_feed' => 8_000.0,
          'rapid_feed' => 8_000.0,
          'max_stepdown' => 5.0,
          'stepover_ratio' => 0.4,
          'curve_tolerance' => 0.1,
          'magazine_capacity' => 4,
          'automatic_tool_change' => true,
          'supports_arcs' => true,
          'output_scope' => 'one_nc_per_sheet',
          'active_tools' => DEFAULT_ACTIVE_TOOLS,
          'operation_tools' => {
            'profile_cut' => 1,
            'through_cut' => 1,
            'pocket' => 'auto_largest_fitting',
            'tenon_pocket' => 'auto_largest_fitting',
            'hinge_cup' => 'auto_largest_fitting'
          },
          'tool_diameter_presets' => [4.0, 6.0, 8.0, 10.0],
          'header_lines' => [],
          'tool_change_lines' => [],
          'tool_start_extra_lines' => [],
          'tool_stop_extra_lines' => [],
          'footer_lines' => ['M05', 'G49', 'M30']
        }.freeze
        REFERENCE_DEFAULTS = DEFAULTS.merge(
          'id' => 'reference_atc_v1',
          'name' => '历史上机参考格式（待本机试切）',
          'postprocessor_version' => 1,
          'header_lines' => [
            '%', 'M153', 'M141M143M145', 'M155', 'M24', 'M18', 'G04X1000', 'M20',
            'G0G17G40G49G80G90', 'G53Z0'
          ],
          'tool_change_lines' => [],
          'tool_start_extra_lines' => ['M25'],
          'tool_stop_extra_lines' => ['M24'],
          'footer_lines' => [
            'M24', 'M05', 'G53Z0', 'G49', 'G53 G0 Z0 X1761.0 Y3433.0 F8000',
            'M19', 'M21', 'M24', 'M30', '%'
          ]
        ).freeze

        module_function

        def generic_atc_v1(overrides = {})
          build(overrides)
        end

        def reference_atc_v1(overrides = {})
          build(Core.stringify_keys(overrides || {}).merge('id' => 'reference_atc_v1'))
        end

        def generic_instructions(overrides = {})
          values = Core.stringify_keys(overrides || {})
          %w[header_lines tool_change_lines tool_start_extra_lines tool_stop_extra_lines footer_lines].each do |key|
            values[key] = deep_copy(DEFAULTS.fetch(key))
          end
          values['id'] = DEFAULTS.fetch('id')
          values['name'] = DEFAULTS.fetch('name')
          values['postprocessor_version'] = DEFAULTS.fetch('postprocessor_version')
          build(values)
        end

        def build(overrides = {})
          incoming = Core.stringify_keys(overrides || {})
          legacy_saved = incoming['id'] == 'generic_atc_v1' && incoming['postprocessor_version'].to_i == 1
          profile = deep_copy(incoming['id'] == 'reference_atc_v1' || legacy_saved ? REFERENCE_DEFAULTS : DEFAULTS)
          incoming['id'] = 'reference_atc_v1' if legacy_saved
          incoming['header_lines'] = Array(incoming['header_lines']).reject { |line| line.to_s.match?(/\bG5[4-9]\b/i) } if legacy_saved
          incoming.each { |key, value| profile[key] = value }
          normalize!(profile)
          profile.freeze
        end

        def machine_xy(profile, local_x, local_y, sheet_width, sheet_height)
          x = Core.number(local_x, '大板局部X')
          y = Core.number(local_y, '大板局部Y')
          width = Core.positive(sheet_width, '原料板宽度')
          height = Core.positive(sheet_height, '原料板长度')
          case profile.fetch('origin')
          when 'bottom_left' then [x, y]
          when 'bottom_right' then [x - width, y]
          when 'top_left' then [x, y - height]
          when 'top_right' then [x - width, y - height]
          else
            raise ParameterError, '机床原点必须是左下、右下、左上或右上'
          end
        end

        def reverses_winding?(profile)
          %w[bottom_right top_left].include?(profile.fetch('origin'))
        end

        def tool_start_lines(profile, controller_number)
          number = Integer(controller_number)
          raise ParameterError, '控制器刀号必须大于0' unless number.positive?

          lines = ["T#{number}"] + profile.fetch('tool_change_lines')
          lines.concat(["M03 S#{profile.fetch('spindle_rpm')}", "G43 H#{number}"])
          lines.concat(profile.fetch('tool_start_extra_lines'))
          lines << format('G00Z%.3f', profile.fetch('safe_z'))
          lines
        rescue ArgumentError, TypeError
          raise ParameterError, '控制器刀号必须是整数'
        end

        def tool_stop_lines(profile)
          [format('G00Z%.3f', profile.fetch('safe_z'))] + profile.fetch('tool_stop_extra_lines') + ['M05']
        end

        def normalize!(profile)
          origin = profile['origin'].to_s
          unless ORIGINS.include?(origin)
            raise ParameterError, '机床原点必须是左下、右下、左上或右上'
          end
          profile['origin'] = origin
          profile['magazine_capacity'] = Core.integer(profile['magazine_capacity'], '刀库容量')
          profile['safe_z'] = Core.positive(profile['safe_z'], '安全高度')
          profile['approach_clearance'] = Core.positive(profile['approach_clearance'], '接近高度')
          profile['spindle_rpm'] = Core.integer(profile['spindle_rpm'], '主轴转速')
          profile['plunge_feed'] = Core.positive(profile['plunge_feed'], '下刀进给')
          profile['cut_feed'] = Core.positive(profile['cut_feed'], '平面切削进给')
          profile['rapid_feed'] = Core.positive(profile['rapid_feed'], '快速移动速度')
          profile['max_stepdown'] = Core.positive(profile['max_stepdown'], '每层吃刀')
          profile['stepover_ratio'] = Core.positive(profile['stepover_ratio'], '铣槽重叠率')
          raise ParameterError, '铣槽重叠率必须小于1' unless profile['stepover_ratio'] < 1.0
          profile['curve_tolerance'] = Core.positive(profile['curve_tolerance'], '圆弧离散误差')
          profile['through_cut_z'] = Core.number(profile['through_cut_z'], '切透终点Z')
          raise ParameterError, '切透终点Z必须位于垫板表面以下' unless profile['through_cut_z'].negative?
          raise ParameterError, '当前参考配置的Z零点必须是垫板/台面' unless profile['z_zero'].to_s == 'spoilboard'
          unless %w[G54 G55 G56 G57 G58 G59 controller_current].include?(profile['work_offset'].to_s)
            raise ParameterError, '工件坐标系必须是G54至G59或明确沿用控制器当前值'
          end
          unless %w[standard none].include?(profile['program_header_mode'])
            raise ParameterError, '程序头模式必须是standard或none'
          end

          tools = Array(profile['active_tools']).map { |tool| normalize_tool(tool) }
          if tools.length > profile['magazine_capacity']
            raise ParameterError, "当前刀库最多同时启用#{profile['magazine_capacity']}把刀"
          end
          numbers = tools.map { |tool| tool['controller_number'] }
          raise ParameterError, '控制器刀号不得重复' unless numbers.uniq.length == numbers.length
          slots = tools.map { |tool| tool['slot'] }
          expected_slots = (1..tools.length).to_a
          raise ParameterError, '刀位必须按1开始连续排列' unless slots.sort == expected_slots
          raise ParameterError, '刀位不得重复' unless slots.uniq.length == slots.length
          unless tools.any? { |tool| tool['enabled'] && tool['kind'] == 'flat_end_mill' }
            raise ParameterError, '至少启用一把平底刀'
          end

          profile['active_tools'] = tools.sort_by { |tool| tool['slot'] }.freeze
          assignments = Core.stringify_keys(profile['operation_tools'] || {})
          %w[profile_cut through_cut pocket tenon_pocket hinge_cup].each do |operation|
            value = assignments[operation]
            next if value.to_s == 'auto_largest_fitting'

            slot = Core.integer(value, "#{operation}刀位")
            unless tools.any? { |tool| tool['slot'] == slot && tool['enabled'] }
              raise ParameterError, "#{operation}指定的刀位#{slot}未启用"
            end
            assignments[operation] = slot
          end
          profile['operation_tools'] = assignments.freeze
          profile['tool_diameter_presets'] = Array(profile['tool_diameter_presets']).map do |diameter|
            Core.positive(diameter, '常用刀具直径')
          end.uniq.sort.freeze
          %w[header_lines tool_change_lines tool_start_extra_lines tool_stop_extra_lines footer_lines].each do |key|
            profile[key] = Array(profile[key]).map do |line|
              text = line.to_s.strip
              unless valid_program_line?(text, key, profile['id'] == 'reference_atc_v1')
                raise ParameterError, "#{key}包含非法指令或重复工件坐标系"
              end
              text
            end.freeze
          end
          unless profile['footer_lines'].count('M30') == 1 &&
                 profile['footer_lines'].reject { |line| line == '%' }.last == 'M30'
            raise ParameterError, '程序结束指令必须以单独一行M30收尾'
          end
          if profile['header_lines'].include?('%') || profile['footer_lines'].include?('%')
            unless profile['header_lines'].first == '%' && profile['header_lines'].count('%') == 1 &&
                   profile['footer_lines'].last == '%' && profile['footer_lines'].count('%') == 1
              raise ParameterError, '程序分隔符%必须同时位于程序首尾'
            end
          end
          profile
        end

        def valid_program_line?(line, section, reference)
          return %w[header_lines footer_lines].include?(section) if line == '%'
          return false unless line.ascii_only? && line.match?(/\A[\x20-\x7e]+\z/)

          compact = line.upcase.delete(' ')
          tokens = compact.scan(/[A-Z][+-]?(?:\d+(?:\.\d*)?|\.\d+)/)
          return false if tokens.empty? || tokens.join != compact

          codes = tokens.group_by { |token| token[0] }
          return false unless (codes.keys - %w[G M X Y Z F]).empty?
          return false if Array(codes['M']).any? do |token|
            next true unless token[1..].match?(/\A\d+\z/)
            number = token[1..].to_i
            [2, 97, 98, 99].include?(number) || (number == 30 && (section != 'footer_lines' || compact != 'M30'))
          end
          g_codes = Array(codes['G']).map { |token| token[1..].to_f }
          return false unless g_codes.all? { |number| number == number.to_i }
          return false if g_codes.any? { |number| (54..59).cover?(number) }
          allowed = if section == 'footer_lines'
                      [0, 49, 53, 90]
                    elsif section == 'header_lines' && reference
                      [0, 4, 17, 21, 40, 49, 53, 80, 90, 94]
                    else
                      []
                    end
          return false unless g_codes.all? { |number| allowed.include?(number.to_i) }
          if codes['X'] || codes['Y'] || codes['Z'] || codes['F']
            return false unless (section == 'footer_lines' && (g_codes.include?(0.0) || g_codes.include?(53.0))) ||
                                (section == 'header_lines' && reference && (g_codes.include?(4.0) || g_codes.include?(53.0)))
          end

          true
        end

        def normalize_tool(raw)
          tool = Core.stringify_keys(raw || {})
          slot = Core.integer(tool['slot'], '刀位顺序')
          raise ParameterError, '刀位顺序必须大于0' unless slot.positive?
          number = Core.integer(tool['controller_number'], '控制器刀号')
          raise ParameterError, '控制器刀号必须大于0' unless number.positive?
          enabled = tool.fetch('enabled', true)
          raise ParameterError, '刀位启用状态必须是布尔值' unless enabled == true || enabled == false
          {
            'slot' => slot,
            'controller_number' => number,
            'enabled' => enabled,
            'name' => tool['name'].to_s.empty? ? "#{slot}号刀位" : tool['name'].to_s,
            'kind' => tool['kind'].to_s.empty? ? 'flat_end_mill' : tool['kind'].to_s,
            'diameter' => Core.positive(tool['diameter'], '刀具直径')
          }.freeze
        end

        def deep_copy(value)
          Marshal.load(Marshal.dump(value))
        end
      end
    end
  end
end
