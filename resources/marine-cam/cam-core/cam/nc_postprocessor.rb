# frozen_string_literal: true

require 'digest'
require_relative '../core' unless defined?(OceanBoard::Joinery::Core)
require_relative 'machine_profile' unless defined?(OceanBoard::Joinery::Cam::MachineProfile)

module OceanBoard
  module Joinery
    module Cam
      module NcPostprocessor
        module_function

        def build_files(toolpath_job, machine_profile, basename: '海洋板加工')
          source = Core.stringify_keys(toolpath_job || {})
          profile = MachineProfile.build(machine_profile || {})
          raise ParameterError, Array(source['blocking_errors']).join('；') unless source['nc_export_allowed']
          if source['machine_profile'] && source['machine_profile'] != profile
            raise ParameterError, 'NC机床参数与已生成刀路不一致，请重新生成刀路'
          end

          Array(source['jobs']).map do |job|
            sheet = Core.stringify_keys(job)
            raise ParameterError, Array(sheet['blocking_errors']).join('；') unless sheet['nc_export_allowed']

            content = build_sheet(sheet, profile)
            {
              'sheet_index' => sheet['sheet_index'],
              'filename' => "#{safe_name(basename)}-板#{sheet['sheet_index']}#{profile['file_extension']}",
              'content' => content,
              'sha256' => Digest::SHA256.hexdigest(content),
              'line_count' => content.lines.count,
              'path_count' => sheet['path_count'],
              'estimated_seconds' => sheet['estimated_seconds']
            }
          end
        end

        def build_sheet(job, profile)
          lines = []
          if profile['program_header_mode'] == 'standard'
            lines.concat(profile['header_lines'])
            lines << 'G21G90G94G17G40G49G80'
            lines << profile['work_offset'] unless profile['work_offset'] == 'controller_current'
          end
          active_tool = nil
          last_feed = nil
          Array(job['movements']).each do |raw|
            movement = Core.stringify_keys(raw)
            case movement['kind']
            when 'tool_change'
              lines.concat(MachineProfile.tool_stop_lines(profile)) if active_tool
              tool = Core.stringify_keys(movement.fetch('tool'))
              active_tool = tool['controller_number']
              lines.concat(MachineProfile.tool_start_lines(profile, active_tool))
              last_feed = nil
            when 'rapid'
              lines << coordinate_line('G00', movement.fetch('to'), nil)
            when 'plunge'
              feed = Core.positive(movement['feed'], '下刀进给')
              lines << coordinate_line('G01', movement.fetch('to'), feed)
              last_feed = feed
            when 'cut'
              feed = Core.positive(movement['feed'], '切削进给')
              lines << coordinate_line('G01', movement.fetch('to'), last_feed == feed ? nil : feed)
              last_feed = feed
            else
              raise ParameterError, "未知刀路动作#{movement['kind']}"
            end
          end
          lines.concat(MachineProfile.tool_stop_lines(profile)) if active_tool
          lines.concat(profile['program_header_mode'] == 'none' ? profile['footer_lines'].reject { |line| line == '%' } : profile['footer_lines'])
          validate_lines!(lines, profile)
          lines.join("\r\n") + "\r\n"
        end

        def coordinate_line(code, point, feed)
          coordinates = Array(point)
          raise ParameterError, 'NC坐标必须包含X/Y/Z' unless coordinates.length == 3

          values = coordinates.map { |value| Float(value) }
          raise ParameterError, 'NC坐标存在非有限值' unless values.all?(&:finite?)

          line = format('%sX%.3fY%.3fZ%.3f', code, values[0], values[1], values[2])
          line += format('F%.0f', feed) if feed
          line
        rescue ArgumentError, TypeError
          raise ParameterError, 'NC坐标格式无效'
        end

        def validate_lines!(lines, profile)
          raise ParameterError, 'NC程序没有M30结束指令' unless lines.include?('M30')
          raise ParameterError, 'NC程序在M30后仍有指令' unless lines.reject { |line| line == '%' }.last == 'M30'
          if profile['program_header_mode'] == 'standard' && !lines.any? { |line| line.include?('G90') }
            raise ParameterError, 'NC程序没有G90绝对坐标'
          end
          raise ParameterError, 'NC程序没有刀具调用' unless lines.any? { |line| line.match?(/\AT\d+\z/) }
          raise ParameterError, 'NC程序包含非法数值' if lines.any? { |line| line.match?(/nan|inf/i) }
        end

        def safe_name(value)
          text = value.to_s.strip.gsub(/[<>:"\x2f\\|?*\x00-\x1f]/, '_')
          text.empty? ? '海洋板加工' : text[0, 60]
        end
      end
    end
  end
end
