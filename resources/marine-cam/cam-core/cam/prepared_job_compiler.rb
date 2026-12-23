# frozen_string_literal: true

require 'digest'
require 'json'
require_relative '../core' unless defined?(OceanBoard::Joinery::Core)
require_relative '../production_exporter' unless defined?(OceanBoard::Joinery::ProductionExporter)
require_relative 'machine_profile' unless defined?(OceanBoard::Joinery::Cam::MachineProfile)

module OceanBoard
  module Joinery
    module Cam
      module PreparedJobCompiler
        DEPTH_LAYER = /\A(POCKET|TENON_POCKET|HINGE_CUP|BEVEL_45)_D(\d+)_(\d+)\z/.freeze
        DOVETAIL_LAYER = /\ADOVETAIL/.freeze
        SIMPLE_LAYERS = %w[PROFILE THROUGH_CUT].freeze

        module_function

        def compile(preview, machine_profile = MachineProfile.generic_atc_v1)
          raise ParameterError, 'CAM缺少生产排版任务' unless preview.is_a?(Hash)

          source = Core.stringify_keys(preview)
          sheets = Array(source['sheets'])
          parts = Array(source['parts'])
          raise ParameterError, 'CAM任务没有原料板' if sheets.empty?
          raise ParameterError, 'CAM任务没有板件' if parts.empty?

          sheet_ids = sheets.map { |sheet| Integer(sheet['index']) }
          raise ParameterError, '原料板编号不得重复' unless sheet_ids.uniq.length == sheet_ids.length

          jobs = sheets.sort_by { |sheet| Integer(sheet['index']) }.map do |sheet|
            compile_sheet(sheet, parts, machine_profile)
          end
          missing = parts.reject { |part| sheet_ids.include?(Integer(part['sheet'])) }
          unless missing.empty?
            raise ParameterError, "板件#{missing.map { |part| part['id'] }.join('、')}没有对应原料板"
          end

          {
            'schema' => 'prepared_manufacturing_job/v1',
            'machine_profile_id' => machine_profile.fetch('id'),
            'verification_state' => machine_profile.fetch('verification_state'),
            'output_scope' => 'one_nc_per_sheet',
            'jobs' => jobs,
            'production_audit' => production_audit(source, parts, sheets),
            'source_hash' => Digest::SHA256.hexdigest(canonical_json(source))
          }
        rescue KeyError, ArgumentError, TypeError => e
          raise e if e.is_a?(ParameterError)

          raise ParameterError, "CAM生产任务字段无效：#{e.message}"
        end

        def production_audit(source, parts, sheets)
          {
            'part_count' => Integer(source.fetch('part_count', parts.length)),
            'sheet_count' => Integer(source.fetch('sheet_count', sheets.length)),
            'dogbone_count' => Integer(source.fetch('dogbone_count', 0)),
            'mortise_count' => Integer(source.fetch('mortise_count', 0)),
            'mortise_allowance_verified_count' => Integer(source.fetch('mortise_allowance_verified_count', 0))
          }
        end

        def compile_sheet(sheet, all_parts, machine_profile)
          index = Integer(sheet.fetch('index'))
          width = Core.positive(sheet.fetch('width'), "第#{index}张原料板宽度")
          height = Core.positive(sheet.fetch('height'), "第#{index}张原料板长度")
          sheet_thickness = canonical_thickness(sheet.fetch('thickness'), "第#{index}张原料板厚度")
          raise ParameterError, "第#{index}张原料板厚度必须大于0" unless sheet_thickness.positive?
          rule = sheet['stock_thickness_rule']
          unless rule.nil? || rule == 'standard_mm_v1'
            raise ParameterError, "第#{index}张原料板厚度规格规则未知：#{rule}"
          end
          sheet_x = Core.number(sheet.fetch('x', 0.0), "第#{index}张原料板排版X")
          sheet_y = Core.number(sheet.fetch('y', 0.0), "第#{index}张原料板排版Y")
          parts = all_parts.select { |part| Integer(part.fetch('sheet')) == index }
          raise ParameterError, "第#{index}张原料板没有板件" if parts.empty?

          part_thicknesses = parts.map do |part|
            board = Core.stringify_keys(part.fetch('board'))
            measured = Core.positive(board.fetch('thickness'), "板件#{part['id']}厚度")
            rule ? ProductionExporter.stock_thickness(measured) : canonical_thickness(measured, "板件#{part['id']}厚度")
          end.uniq.sort
          unless part_thicknesses == [sheet_thickness]
            values = ([sheet_thickness] + part_thicknesses).uniq.sort
            raise ParameterError,
                  "第#{index}张原料板混入多种板厚：#{values.map { |value| format_number(value) }.join('、')}mm"
          end

          blocking_errors = []
          operations = parts.flat_map do |part|
            compile_part(
              part, sheet_x, sheet_y, width, height, sheet_thickness, machine_profile, blocking_errors
            )
          end
          thicknesses = [sheet_thickness]
          operations = operations.each_with_index.sort_by do |operation, original_index|
            [operation_priority(operation.fetch('operation')), original_index]
          end.map(&:first)
          operations.each_with_index { |operation, sequence| operation['sequence'] = sequence + 1 }
          {
            'sheet_index' => index,
            'sheet_width' => width,
            'sheet_height' => height,
            'sheet_thicknesses' => thicknesses,
            'origin' => machine_profile.fetch('origin'),
            'work_offset' => machine_profile.fetch('work_offset'),
            'z_zero' => machine_profile.fetch('z_zero'),
            'output_file_count' => 1,
            'operations' => operations,
            'blocking_errors' => blocking_errors.uniq,
            'nc_export_allowed' => blocking_errors.empty?,
            'verification_state' => machine_profile.fetch('verification_state')
          }
        end

        def compile_part(part, sheet_x, sheet_y, sheet_width, sheet_height, thickness,
                         machine_profile, blocking_errors)
          id = part.fetch('id').to_s
          raise ParameterError, 'CAM板件缺少稳定ID' if id.empty?

          profile_points = normalize_points(part.fetch('profile'), "板件#{id}外轮廓")
          profile_bulges = normalize_bulges(part.fetch('profile_bulges', []), profile_points.length, id, 'PROFILE')
          profile_dogbones = reconcile_dogbones(
            profile_points, profile_bulges, part.fetch('profile_dogbone_count', 0),
            part['profile_dogbone_radius'], "板件#{id}外轮廓", part['profile_dogbone_arc_indices']
          )
          operations = [build_operation(
            id, part['display_number'], 'PROFILE', profile_points,
            profile_bulges, thickness,
            sheet_x, sheet_y, sheet_width, sheet_height, machine_profile, blocking_errors, [],
            profile_dogbones
          )]
          Array(part['cuts']).each do |raw_cut|
            cut = Core.stringify_keys(raw_cut)
            layer = cut.fetch('layer').to_s
            points = normalize_points(cut.fetch('points'), "板件#{id}的#{layer}")
            bulges = normalize_bulges(cut.fetch('bulges', []), points.length, id, layer)
            dogbones = reconcile_dogbones(
              points, bulges, cut.fetch('dogbone_count', 0), cut['dogbone_radius'],
              "板件#{id}的#{layer}", cut['dogbone_arc_indices']
            )
            operation = build_operation(
              id, part['display_number'], layer, points, bulges, thickness,
              sheet_x, sheet_y, sheet_width, sheet_height, machine_profile, blocking_errors,
              Array(cut['feature_uuids'] || cut['feature_uuid']).map(&:to_s).reject(&:empty?).uniq,
              dogbones
            )
            operation['inner_profiles'] = Array(cut['inner_profiles']).map do |profile_points|
              normalize_points(profile_points, "板件#{id}的#{layer}保留岛").map do |point|
                [round(point[0] - sheet_x), round(point[1] - sheet_y)]
              end
            end
            operations << operation
          end
          operations
        end

        def build_operation(part_id, display_number, layer, points, bulges, thickness,
                            sheet_x, sheet_y, sheet_width, sheet_height, machine_profile, blocking_errors,
                            source_feature_uuids, dogbone_geometry = nil)
          semantics = layer_semantics(layer, thickness, machine_profile)
          if semantics['blocking_error']
            blocking_errors << "板件#{display_number || part_id}：#{semantics['blocking_error']}"
          end
          local_points = points.map { |point| [round(point[0] - sheet_x), round(point[1] - sheet_y)] }
          validate_inside_sheet!(part_id, layer, local_points, sheet_width, sheet_height)
          machine_points = local_points.map do |point|
            MachineProfile.machine_xy(machine_profile, point[0], point[1], sheet_width, sheet_height).map do |value|
              round(value)
            end
          end
          normalized_bulges = normalize_bulges(bulges, points.length, part_id, layer)
          dogbone_geometry ||= { 'base_points' => points, 'base_bulges' => normalized_bulges, 'markers' => [] }
          source_points = dogbone_geometry.fetch('base_points').map do |point|
            [round(point[0] - sheet_x), round(point[1] - sheet_y)]
          end
          source_bulges = dogbone_geometry.fetch('base_bulges').map { |value| round(value) }
          dogbone_markers = dogbone_geometry.fetch('markers').map do |marker|
            {
              'center' => [round(marker.dig('center', 0) - sheet_x), round(marker.dig('center', 1) - sheet_y)],
              'corner' => [round(marker.dig('corner', 0) - sheet_x), round(marker.dig('corner', 1) - sheet_y)],
              'radius' => round(marker.fetch('radius'))
            }
          end
          machine_bulges = if MachineProfile.reverses_winding?(machine_profile)
                              normalized_bulges.map { |bulge| round(-bulge) }
                            else
                              normalized_bulges.dup
                            end
          {
            'part_id' => part_id,
            'display_number' => display_number,
            'source_feature_uuids' => source_feature_uuids,
            'layer' => layer,
            'operation' => semantics.fetch('operation'),
            'stock_thickness' => thickness,
            'depth_from_top' => semantics.fetch('depth_from_top'),
            'target_z' => semantics.fetch('target_z'),
            'requires_special_tool' => semantics.fetch('requires_special_tool'),
            'local_points' => local_points,
            'machine_points' => machine_points,
            'bulges' => normalized_bulges,
            'machine_bulges' => machine_bulges,
            'tool_center_source_points' => source_points,
            'tool_center_source_bulges' => source_bulges,
            'dogbone_markers' => dogbone_markers
          }
        end

        # Frozen arc indices are CAD's semantic proof; matching radius alone does not identify a relief.
        def reconcile_dogbones(points, bulges, raw_count, raw_radius, label, raw_indices = nil)
          expected = Integer(raw_count || 0)
          raise ParameterError, "#{label}小耳朵数量无效" if expected.negative?
          if raw_indices.nil?
            raise ParameterError, "#{label}缺少小耳朵圆弧索引，已阻止NC输出" if expected.positive?
            raw_indices = []
          end
          raise ParameterError, "#{label}小耳朵圆弧索引无效" unless raw_indices.is_a?(Array)
          indices = raw_indices.map { |index| Integer(index) }
          unless indices.length == expected && indices.uniq.length == expected &&
                 indices.all? { |index| index >= 0 && index < points.length }
            raise ParameterError, "#{label}小耳朵圆弧索引与声明数量不一致"
          end
          return { 'base_points' => points, 'base_bulges' => bulges, 'markers' => [] } if expected.zero?

          radius = canonical_thickness(raw_radius, "#{label}小耳朵半径")
          candidates = indices.map do |index|
            bulge = bulges[index].to_f
            raise ParameterError, "#{label}第#{index}段不是小耳朵圆弧" if bulge.abs <= 0.000001

            following = points[(index + 1) % points.length]
            chord = Math.hypot(following[0] - points[index][0], following[1] - points[index][1])
            measured = chord * (1.0 + bulge * bulge) / (4.0 * bulge.abs)
            unless (measured - radius).abs <= 0.001
              raise ParameterError, "#{label}第#{index}段小耳朵圆弧半径与声明不一致"
            end

            center = arc_center(points[index], following, bulge)
            corner = relief_corner(points[(index - 1) % points.length], points[index],
                                   following, points[(index + 2) % points.length], label)
            corner_radius = Math.hypot(corner[0] - center[0], corner[1] - center[1])
            start_angle = Math.atan2(points[index][1] - center[1], points[index][0] - center[0])
            corner_angle = Math.atan2(corner[1] - center[1], corner[0] - center[0])
            sweep = 4.0 * Math.atan(bulge)
            corner_sweep = sweep.positive? ? (corner_angle - start_angle) % (2.0 * Math::PI) :
                                             (start_angle - corner_angle) % (2.0 * Math::PI)
            if (corner_radius - radius).abs > 0.005 || corner_sweep > sweep.abs + 0.001
              raise ParameterError, "#{label}第#{index}段小耳朵圆弧未经过原内角"
            end
            {
              'start_index' => index, 'end_index' => (index + 1) % points.length,
              'center' => center.map { |value| round(value) },
              'corner' => corner.map { |value| round(value) }, 'radius' => radius
            }
          end
          starts = candidates.map { |entry| entry['start_index'] }
          if candidates.any? { |entry| starts.include?(entry['end_index']) }
            raise ParameterError, "#{label}包含相邻小耳朵圆弧，无法形成唯一刀心线"
          end

          marker_by_start = candidates.to_h { |entry| [entry['start_index'], entry] }
          skipped_ends = candidates.map { |entry| entry['end_index'] }
          base_points = []
          base_bulges = []
          points.each_index do |index|
            next if skipped_ends.include?(index)

            marker = marker_by_start[index]
            base_points << (marker ? marker['corner'] : points[index])
            base_bulges << (marker ? bulges[marker['end_index']] : bulges[index])
          end
          if base_points.length < 3
            raise ParameterError, "#{label}移除小耳朵圆弧后不足3个轮廓点"
          end

          { 'base_points' => base_points, 'base_bulges' => base_bulges, 'markers' => candidates }
        rescue ArgumentError, TypeError
          raise ParameterError, "#{label}小耳朵语义无效"
        end

        def arc_center(start_point, end_point, bulge)
          dx = end_point[0] - start_point[0]
          dy = end_point[1] - start_point[1]
          chord = Math.hypot(dx, dy)
          raise ParameterError, '小耳朵圆弧弦长为0' if chord <= 0.000001

          midpoint = [(start_point[0] + end_point[0]) / 2.0, (start_point[1] + end_point[1]) / 2.0]
          offset = chord * (1.0 - bulge * bulge) / (4.0 * bulge)
          [midpoint[0] - dy / chord * offset, midpoint[1] + dx / chord * offset]
        end

        def relief_corner(previous, first, last, following, label)
          incoming = [first[0] - previous[0], first[1] - previous[1]]
          outgoing = [following[0] - last[0], following[1] - last[1]]
          cross = incoming[0] * outgoing[1] - incoming[1] * outgoing[0]
          if cross.abs <= 0.000001 * Math.hypot(*incoming) * Math.hypot(*outgoing)
            raise ParameterError, "#{label}小耳朵两侧直线无法恢复原内角"
          end
          between = [last[0] - first[0], last[1] - first[1]]
          reach = (between[0] * outgoing[1] - between[1] * outgoing[0]) / cross
          retreat = (incoming[0] * between[1] - incoming[1] * between[0]) / cross
          if reach < -0.001 || retreat < -0.001
            raise ParameterError, "#{label}小耳朵圆弧与原内角不相接"
          end
          [first[0] + incoming[0] * reach, first[1] + incoming[1] * reach]
        end

        def canonical_thickness(value, label)
          round(Core.positive(value, label))
        end

        def layer_semantics(layer, thickness, machine_profile)
          if layer == 'PROFILE'
            return cutting_semantics('profile_cut', thickness, machine_profile)
          end
          if layer == 'THROUGH_CUT'
            return cutting_semantics('through_cut', thickness, machine_profile)
          end
          if (match = DEPTH_LAYER.match(layer))
            family = match[1]
            depth = match[2].to_f + match[3].to_f / (10**match[3].length)
            raise ParameterError, "#{layer}深度必须大于0" unless depth.positive?
            if depth >= thickness
              raise ParameterError, "#{layer}深度#{format_number(depth)}mm达到或超过#{format_number(thickness)}mm板厚；请改为贯穿加工层"
            end
            special = %w[BEVEL_45].include?(family)
            operation = {
              'POCKET' => 'pocket', 'TENON_POCKET' => 'tenon_pocket',
              'HINGE_CUP' => 'hinge_cup', 'BEVEL_45' => 'bevel_45'
            }.fetch(family)
            return {
              'operation' => operation,
              'depth_from_top' => depth,
              'target_z' => round(thickness - depth),
              'requires_special_tool' => special,
              'blocking_error' => (special ? '45°专用刀具及进退刀尚未确认，已阻止NC输出' : nil)
            }
          end
          if DOVETAIL_LAYER.match?(layer)
            return {
              'operation' => 'dovetail', 'depth_from_top' => nil, 'target_z' => nil,
              'requires_special_tool' => true,
              'blocking_error' => '燕尾刀角度、口径及安全进退刀尚未确认，已阻止NC输出'
            }
          end

          raise ParameterError, "未知加工层#{layer}，已阻止NC输出以避免漏加工"
        end

        def cutting_semantics(operation, thickness, machine_profile)
          target_z = Core.number(machine_profile.fetch('through_cut_z'), '切透终点Z')
          {
            'operation' => operation,
            'depth_from_top' => round(thickness - target_z),
            'target_z' => round(target_z),
            'requires_special_tool' => false,
            'blocking_error' => nil
          }
        end

        def normalize_points(raw, label)
          points = Array(raw).map do |point|
            raise ParameterError, "#{label}存在无效坐标" unless point.is_a?(Array) && point.length >= 2

            [Core.number(point[0], "#{label} X"), Core.number(point[1], "#{label} Y")]
          end
          raise ParameterError, "#{label}至少需要3个点" if points.length < 3

          points
        end

        def normalize_bulges(raw, point_count, part_id, layer)
          values = Array(raw)
          values = Array.new(point_count, 0.0) if values.empty?
          unless values.length == point_count
            raise ParameterError, "板件#{part_id}的#{layer}圆弧数量与轮廓点数不一致"
          end

          values.map { |value| round(Core.number(value, "板件#{part_id}的#{layer}圆弧")) }
        end

        def validate_inside_sheet!(part_id, layer, points, width, height)
          outside = points.any? do |point|
            point[0] < -0.001 || point[1] < -0.001 || point[0] > width + 0.001 || point[1] > height + 0.001
          end
          raise ParameterError, "板件#{part_id}的#{layer}超出第所在原料板边界" if outside
        end

        def operation_priority(operation)
          case operation
          when 'pocket', 'tenon_pocket', 'hinge_cup', 'bevel_45', 'dovetail' then 10
          when 'through_cut' then 20
          when 'profile_cut' then 30
          else 99
          end
        end

        def canonical_json(value)
          JSON.generate(canonical_value(value))
        end

        def canonical_value(value)
          case value
          when Hash
            value.keys.map(&:to_s).sort.each_with_object({}) do |key, result|
              original = value.key?(key) ? key : value.keys.find { |candidate| candidate.to_s == key }
              result[key] = canonical_value(value[original])
            end
          when Array then value.map { |item| canonical_value(item) }
          else value
          end
        end

        def round(value)
          (value.to_f * 1000.0).round / 1000.0
        end

        def format_number(value)
          format('%.3f', value).sub(/\.?0+\z/, '')
        end
      end
    end
  end
end
