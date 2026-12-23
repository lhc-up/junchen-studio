# frozen_string_literal: true

require_relative '../core' unless defined?(OceanBoard::Joinery::Core)
require_relative 'machine_profile' unless defined?(OceanBoard::Joinery::Cam::MachineProfile)
require_relative 'polygon_toolpath' unless defined?(OceanBoard::Joinery::Cam::PolygonToolpath)

module OceanBoard
  module Joinery
    module Cam
      module ToolpathPlanner
        SUPPORTED_OPERATIONS = %w[profile_cut through_cut pocket tenon_pocket hinge_cup].freeze

        module_function

        def plan(prepared_job, machine_profile)
          source = Core.stringify_keys(prepared_job || {})
          profile = MachineProfile.build(machine_profile || {})
          jobs = Array(source['jobs']).map { |job| plan_sheet(Core.stringify_keys(job), profile) }
          {
            'schema' => 'toolpath_job/v1',
            'source_hash' => source['source_hash'],
            'machine_profile_id' => profile['id'],
            'machine_profile' => profile,
            'verification_state' => profile['verification_state'],
            'production_audit' => Core.stringify_keys(source['production_audit'] || {}),
            'jobs' => jobs,
            'nc_export_allowed' => jobs.all? { |job| job['nc_export_allowed'] },
            'blocking_errors' => jobs.flat_map { |job| job['blocking_errors'] }.uniq
          }
        end

        def plan_sheet(job, profile)
          errors = Array(job['blocking_errors']).map(&:to_s)
          sheet_width = Core.positive(job['sheet_width'], '原料板宽度')
          sheet_height = Core.positive(job['sheet_height'], '原料板长度')
          operations = Array(job['operations']).map { |operation| Core.stringify_keys(operation) }
          operations.each_with_index { |operation, index| operation['sequence'] = index + 1 }
          stock_top = (Array(job['sheet_thicknesses']) + operations.map { |operation| operation['stock_thickness'] }).compact.map(&:to_f).max
          if stock_top && profile['safe_z'] <= stock_top + profile['approach_clearance']
            raise ParameterError, '安全高度必须高于板材顶面加接近高度，才能安全跨槽快移'
          end
          paths = []
          operations.each do |operation|
            unless SUPPORTED_OPERATIONS.include?(operation['operation'])
              errors << "#{operation['layer']}尚无经过验证的刀路规划器"
              next
            end
            begin
              paths.concat(plan_operation(operation, profile, sheet_width, sheet_height))
            rescue ParameterError => error
              errors << "板件#{operation['display_number'] || operation['part_id']} #{operation['layer']}：#{error.message}"
            end
          end
          ordered = order_paths(paths)
          movements = build_movements(ordered, profile)
          cut_length = movements.select { |move| move['kind'] == 'cut' }.sum { |move| segment_length(move) }
          rapid_length = movements.select { |move| move['kind'] == 'rapid' }.sum { |move| segment_length(move) }
          seconds = cut_length / profile['cut_feed'] * 60.0 +
                    rapid_length / profile['rapid_feed'] * 60.0 +
                    movements.select { |move| move['kind'] == 'plunge' }.sum { |move| segment_length(move) } /
                    profile['plunge_feed'] * 60.0
          {
            'sheet_index' => job['sheet_index'],
            'sheet_width' => sheet_width,
            'sheet_height' => sheet_height,
            'origin' => profile['origin'],
            'work_offset' => profile['work_offset'],
            'sheet_thicknesses' => job['sheet_thicknesses'],
            'paths' => ordered,
            'movements' => movements,
            'path_count' => ordered.length,
            'movement_count' => movements.length,
            'cut_length' => round(cut_length),
            'estimated_seconds' => round(seconds),
            'tool_numbers' => ordered.map { |path| path.dig('tool', 'controller_number') }.uniq,
            'blocking_errors' => errors.uniq,
            'nc_export_allowed' => errors.empty? && !ordered.empty?
          }
        end

        def plan_operation(operation, profile, sheet_width, sheet_height)
          unless Array(operation['inner_profiles']).empty?
            raise ParameterError, '带保留岛的复合铣槽已保留在CAD，但当前NC刀路尚未通过实机验证'
          end

          stock = Core.positive(operation['stock_thickness'], '板厚')
          target = Core.number(operation['target_z'], '目标深度Z')
          raise ParameterError, '目标深度高于板材顶面' if target >= stock
          raise ParameterError, '专用刀具尚未确认' if operation['requires_special_tool']

          polygon = PolygonToolpath.tessellate(
            operation['tool_center_source_points'] || operation['local_points'],
            operation['tool_center_source_bulges'] || operation['bulges'],
            profile['curve_tolerance']
          )
          tool = select_tool(operation, polygon, profile)
          radius = tool['diameter'] / 2.0
          loops = case operation['operation']
                  when 'profile_cut'
                    [PolygonToolpath.offset(polygon, radius, 'outward')]
                  when 'through_cut'
                    [PolygonToolpath.offset(polygon, radius, 'inward')]
                   else
                     PolygonToolpath.pocket_loops(polygon, radius, profile['stepover_ratio'])
                   end
          raise ParameterError, '刀径大于加工区域，无法形成刀心线' if loops.empty?
          loops = apply_dogbone_centers(loops, polygon, operation, tool)
          loops.each { |loop| validate_inside_sheet!(loop, sheet_width, sheet_height) }
          rectangular_pocket = %w[pocket tenon_pocket hinge_cup].include?(operation['operation']) &&
                               Array(operation['dogbone_markers']).empty? &&
                               Array(operation['tool_center_source_bulges'] || operation['bulges']).all? { |bulge| bulge.to_f.zero? } &&
                               rectangle_bounds(polygon) && loops.all? { |loop| rectangle_bounds(loop) }
          safe_rectangle = if rectangular_pocket
                             bounds = rectangle_bounds(polygon)
                             [bounds[0] + radius, bounds[1] + radius,
                              bounds[2] - radius, bounds[3] - radius]
                           end

          depths(stock, target, profile['max_stepdown']).flat_map do |depth|
            loops.map.with_index do |local_loop, loop_index|
              machine_loop = local_loop.map do |point|
                MachineProfile.machine_xy(profile, point[0], point[1], sheet_width, sheet_height).map do |value|
                  round(value)
                end
              end
              dogbone_centers = Array(operation['dogbone_markers']).map { |marker| marker.fetch('center') }
              machine_dogbone_centers = dogbone_centers.map do |point|
                MachineProfile.machine_xy(profile, point[0], point[1], sheet_width, sheet_height).map do |value|
                  round(value)
                end
              end
              {
                'part_id' => operation['part_id'],
                'display_number' => operation['display_number'],
                'source_feature_uuids' => operation['source_feature_uuids'],
                'layer' => operation['layer'],
                'operation' => operation['operation'],
                'depth_z' => depth,
                'stock_thickness' => stock,
                'loop_index' => loop_index,
                'operation_sequence' => operation['sequence'],
                'link_rectangle' => safe_rectangle && [
                  *MachineProfile.machine_xy(profile, safe_rectangle[0], safe_rectangle[1], sheet_width, sheet_height),
                  *MachineProfile.machine_xy(profile, safe_rectangle[2], safe_rectangle[3], sheet_width, sheet_height)
                ],
                'tool' => tool,
                'source_point_count' => Array(operation['local_points']).length,
                'source_arc_count' => Array(operation['bulges']).count { |value| value.to_f.abs > 0.000001 },
                'tessellated_point_count' => polygon.length,
                'dogbone_count' => dogbone_centers.length,
                'dogbone_center_points' => dogbone_centers,
                'machine_dogbone_center_points' => machine_dogbone_centers,
                'local_points' => local_loop.map(&:dup),
                'machine_points' => machine_loop
              }
            end
          end
        end

        def select_tool(operation, polygon, profile)
          assignment = profile.fetch('operation_tools').fetch(operation.fetch('operation'))
          tools = profile.fetch('active_tools').select { |tool| tool['enabled'] && tool['kind'] == 'flat_end_mill' }
          raise ParameterError, '没有启用可用于轮廓/铣槽的平底刀' if tools.empty?

          dogbone_radii = Array(operation['dogbone_markers']).map { |marker| marker.fetch('radius').to_f.round(3) }.uniq
          if dogbone_radii.length > 1
            raise ParameterError, '同一道加工轮廓包含不同半径小耳朵，无法使用一把刀安全加工'
          end
          selected = if assignment.to_s != 'auto_largest_fitting'
                       tools.find { |tool| tool['slot'] == assignment.to_i }
                     elsif dogbone_radii.length == 1
                       required_diameter = dogbone_radii.first * 2.0
                       tools.find { |tool| (tool['diameter'] - required_diameter).abs <= 0.001 }
                     else
                       span = PolygonToolpath.bounds(polygon).values_at('width', 'height').min
                       tools.select { |tool| tool['diameter'] < span - 0.01 }.max_by { |tool| tool['diameter'] }
                     end
          if dogbone_radii.length == 1 && assignment.to_s == 'auto_largest_fitting' && !selected
            raise ParameterError, "小耳朵需要直径#{format_number(dogbone_radii.first * 2.0)}mm刀具，当前刀库没有匹配刀径"
          end
          raise ParameterError, '没有刀具能进入该加工区域' unless selected

          selected
        end

        def apply_dogbone_centers(loops, source_polygon, operation, tool)
          markers = Array(operation['dogbone_markers'])
          return loops if markers.empty?

          tool_radius = tool.fetch('diameter').to_f / 2.0
          markers.each do |marker|
            radius = marker.fetch('radius').to_f
            unless (radius - tool_radius).abs <= 0.001
              raise ParameterError,
                    "小耳朵半径#{format_number(radius)}mm与刀具半径#{format_number(tool_radius)}mm不一致"
            end
          end
          target_index = %w[pocket tenon_pocket hinge_cup].include?(operation['operation']) ? loops.length - 1 : 0
          target = loops.fetch(target_index)
          unless target.length == source_polygon.length
            raise ParameterError, '小耳朵基础轮廓与刀具补偿点数不一致，已阻止NC输出'
          end

          centers_by_index = Hash.new { |hash, key| hash[key] = [] }
          markers.each do |marker|
            corner = marker.fetch('corner')
            source_index = source_polygon.index do |point|
              Math.hypot(point[0] - corner[0], point[1] - corner[1]) <= 0.001
            end
            raise ParameterError, '冻结CAD小耳朵凹角未进入刀心基础轮廓' unless source_index

            centers_by_index[source_index] << marker.fetch('center').map { |value| round(value) }
          end
          decorated = []
          target.each_with_index do |point, index|
            decorated << point
            centers_by_index[index].each do |center|
              decorated << center
              decorated << point
            end
          end
          result = loops.dup
          result[target_index] = decorated
          result
        end

        def validate_inside_sheet!(points, width, height)
          outside = points.any? do |point|
            point[0] < -0.001 || point[1] < -0.001 ||
              point[0] > width + 0.001 || point[1] > height + 0.001
          end
          raise ParameterError, '刀具半径补偿后的刀心线超出原料板' if outside
        end

        def depths(stock_top, target_z, stepdown)
          values = []
          current = stock_top.to_f
          while current - target_z > stepdown + 0.0001
            current -= stepdown
            values << round(current)
          end
          values << round(target_z) if values.empty? || (values.last - target_z).abs > 0.0001
          values
        end

        def order_paths(paths)
          internal, profiles = paths.partition { |path| path['operation'] != 'profile_cut' }
          [internal, profiles].flat_map do |group|
            group.group_by { |path| path.dig('tool', 'slot') }.sort_by(&:first).flat_map(&:last)
          end
        end

        def build_movements(paths, profile)
          movements = []
          current = [0.0, 0.0, profile['safe_z']]
          active_tool = nil
          paths.each_with_index do |path, path_index|
            tool = path.fetch('tool')
            start = path.fetch('machine_points').first
            previous_path = path_index.positive? ? paths[path_index - 1] : nil
            depth_drop = previous_path && previous_path['depth_z'].to_f - path['depth_z'].to_f
            continuous = previous_path && active_tool == tool['slot'] &&
                         previous_path['operation_sequence'] == path['operation_sequence'] &&
                         previous_path['loop_index'] == path['loop_index'] &&
                         depth_drop >= -0.0001 && depth_drop <= profile['max_stepdown'] + 0.001 &&
                         same_xy?(current, start)
            link = if previous_path && !continuous && active_tool == tool['slot'] &&
                      previous_path['operation_sequence'] == path['operation_sequence'] &&
                      previous_path['depth_z'] == path['depth_z'] &&
                      previous_path['link_rectangle'] && path['link_rectangle']
                     rectangle_link(current, path, tool, profile)
                   end
            continuous = true if link
            unless continuous || current[2] == profile['safe_z']
              raised = [current[0], current[1], profile['safe_z']]
              movements << move('rapid', current, raised, tool, path_index, profile['rapid_feed'])
              current = raised
            end
            if active_tool != tool['slot']
              movements << {
                'kind' => 'tool_change', 'tool' => tool, 'path_index' => path_index,
                'from' => current.dup, 'to' => current.dup
              }
              active_tool = tool['slot']
            end
            unless continuous
              safe = [start[0], start[1], profile['safe_z']]
              movements << move('rapid', current, safe, tool, path_index, profile['rapid_feed']) unless same_xyz?(current, safe)
              approach_z = [path['stock_thickness'] + profile['approach_clearance'], profile['safe_z']].min
              approach = [start[0], start[1], round(approach_z)]
              movements << move('rapid', safe, approach, tool, path_index, profile['rapid_feed']) unless same_xyz?(safe, approach)
              current = approach
            end
            if link
              movements << move('cut', current, link, tool, path_index, profile['cut_feed'])
              current = link
            end
            start = path.fetch('machine_points').first
            cutting_start = [start[0], start[1], path['depth_z']]
            movements << move('plunge', current, cutting_start, tool, path_index, profile['plunge_feed']) unless same_xyz?(current, cutting_start)
            previous = cutting_start
            path.fetch('machine_points')[1..].to_a.each do |point|
              following = [point[0], point[1], path['depth_z']]
              movements << move('cut', previous, following, tool, path_index, profile['cut_feed'])
              previous = following
            end
            movements << move('cut', previous, cutting_start, tool, path_index, profile['cut_feed'])
            current = cutting_start
          end
          if paths.any? && current[2] != profile['safe_z']
            raised = [current[0], current[1], profile['safe_z']]
            movements << move('rapid', current, raised, paths.last.fetch('tool'), paths.length - 1, profile['rapid_feed'])
          end
          movements.each_with_index { |movement, index| movement['sequence'] = index + 1 }
          movements
        end

        def move(kind, from, to, tool, path_index, feed)
          {
            'kind' => kind, 'from' => from.map { |value| round(value) },
            'to' => to.map { |value| round(value) }, 'tool' => tool,
            'path_index' => path_index, 'feed' => feed
          }
        end

        def same_xyz?(first, second)
          first.zip(second).all? { |left, right| (left.to_f - right.to_f).abs <= 0.0001 }
        end

        def same_xy?(first, second)
          first[0, 2].zip(second).all? { |left, right| (left.to_f - right.to_f).abs <= 0.0001 }
        end

        def rectangle_bounds(points)
          return nil unless points.length == 4

          bounds = PolygonToolpath.bounds(points)
          values = bounds.values_at('min_x', 'min_y', 'max_x', 'max_y')
          return nil unless values[2] - values[0] > 0.001 && values[3] - values[1] > 0.001

          corners = [[values[0], values[1]], [values[0], values[3]],
                     [values[2], values[1]], [values[2], values[3]]]
          return nil unless corners.all? { |corner| points.count { |point| same_xy?(point, corner) } == 1 }
          return nil unless points.each_with_index.all? do |point, index|
            following = points[(index + 1) % 4]
            (point[0] - following[0]).abs <= 0.0001 || (point[1] - following[1]).abs <= 0.0001
          end

          values
        end

        def rectangle_link(current, path, tool, profile)
          points = path.fetch('machine_points')
          bounds = rectangle_bounds(points)
          return nil unless bounds

          safe = path['link_rectangle']
          safe_x = [safe[0], safe[2]].minmax
          safe_y = [safe[1], safe[3]].minmax
          return nil unless current[0].between?(*safe_x) && current[1].between?(*safe_y)

          candidates = points.each_with_index.map do |point, index|
            following = points[(index + 1) % points.length]
            candidate = if (point[0] - following[0]).abs <= 0.0001
                          minimum, maximum = [point[1], following[1]].minmax
                          [point[0], [[current[1], minimum].max, maximum].min]
                        else
                          minimum, maximum = [point[0], following[0]].minmax
                          [[[current[0], minimum].max, maximum].min, point[1]]
                        end
            [Math.hypot(current[0] - candidate[0], current[1] - candidate[1]), index, candidate]
          end
          distance, index, target = candidates.min_by(&:first)
          return nil unless distance <= tool.fetch('diameter') * profile.fetch('stepover_ratio') + 0.002
          return nil unless target[0].between?(*safe_x) && target[1].between?(*safe_y)

          local = path.fetch('local_points')
          local_target = [target[0] + local[0][0] - points[0][0], target[1] + local[0][1] - points[0][1]]
          unless same_xy?(target, points[index])
            points.insert(index + 1, target)
            local.insert(index + 1, local_target)
            index += 1
          end
          path['machine_points'] = points.rotate(index)
          path['local_points'] = local.rotate(index)
          [target[0], target[1], current[2]]
        end

        def segment_length(move)
          from = move.fetch('from')
          to = move.fetch('to')
          Math.sqrt((to[0] - from[0])**2 + (to[1] - from[1])**2 + (to[2] - from[2])**2)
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
