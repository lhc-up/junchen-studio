# frozen_string_literal: true

require_relative '../core' unless defined?(OceanBoard::Joinery::Core)
require_relative 'prepared_job_compiler' unless defined?(OceanBoard::Joinery::Cam::PreparedJobCompiler)

module OceanBoard
  module Joinery
    module Cam
      module ExternalDxfImporter
        CLOSED_LAYERS = /\A(?:SHEET|PROFILE|THROUGH_CUT|POCKET_D\d+_\d+|TENON_POCKET_D\d+_\d+|HINGE_CUP_D\d+_\d+|BEVEL_45_D\d+_\d+|DOVETAIL.*)\z/.freeze
        POCKET_LAYER = /\A(?:POCKET|TENON_POCKET|HINGE_CUP)_D\d+_\d+\z/.freeze
        TOLERANCE = 0.01

        module_function

        def import(path, options, machine_profile)
          raise ParameterError, '请选择存在的DXF文件' unless File.file?(path.to_s)

          values = Core.stringify_keys(options || {})
          thickness = Core.positive(values['thickness'], '外部图板厚')
          fallback_width = Core.positive(values['sheet_width'], '外部图原料板宽度')
          fallback_height = Core.positive(values['sheet_height'], '外部图原料板长度')
          entities = parse(File.binread(path.to_s))
          unknown = entities.map { |entity| entity['layer'] }.uniq.reject { |layer| CLOSED_LAYERS.match?(layer) }
          unless unknown.empty?
            raise ParameterError, "外部DXF存在未映射图层：#{unknown.join('、')}；请先改为标准加工图层"
          end

          loops = entities.flat_map { |entity| entity_loops(entity) }
          sheets = loops.select { |loop| loop['layer'] == 'SHEET' }
          sheets = [{ 'layer' => 'SHEET', 'points' => [[0, 0], [fallback_width, 0], [fallback_width, fallback_height], [0, fallback_height]], 'bulges' => [0, 0, 0, 0] }] if sheets.empty?
          profiles = loops.select { |loop| loop['layer'] == 'PROFILE' }
          raise ParameterError, '外部DXF没有PROFILE闭合外轮廓' if profiles.empty?

          preview = preview_from_loops(sheets, profiles, loops, thickness)
          prepared = PreparedJobCompiler.compile(preview, machine_profile)
          {
            'prepared_job' => prepared,
            'source_name' => File.basename(path.to_s),
            'entity_count' => entities.length,
            'profile_count' => profiles.length,
            'sheet_count' => sheets.length,
            'layers' => loops.map { |loop| loop['layer'] }.uniq.sort
          }
        end

        def parse(content)
          text = content.to_s.force_encoding(Encoding::BINARY).encode('UTF-8', invalid: :replace, undef: :replace)
          lines = text.gsub("\r\n", "\n").gsub("\r", "\n").split("\n")
          pairs = lines.each_slice(2).map { |code, value| [code.to_s.strip.to_i, value.to_s.strip] }
          entities = []
          index = 0
          while index < pairs.length
            code, value = pairs[index]
            unless code.zero?
              index += 1
              next
            end
            type = value.upcase
            case type
            when 'POLYLINE'
              entity, index = parse_polyline(pairs, index + 1)
              entities << entity if entity
            when 'LWPOLYLINE', 'CIRCLE', 'ARC', 'LINE'
              body, index = entity_body(pairs, index + 1)
              entities << parse_simple(type, body)
            else
              index += 1
            end
          end
          stitch_line_entities(entities)
        end

        def parse_polyline(pairs, index)
          header, index = entity_body(pairs, index)
          layer = value_for(header, 8, '0').upcase
          closed = value_for(header, 70, '0').to_i.anybits?(1)
          points = []
          bulges = []
          while index < pairs.length
            code, value = pairs[index]
            break if code.zero? && value.upcase == 'SEQEND'
            unless code.zero? && value.upcase == 'VERTEX'
              index += 1
              next
            end
            body, index = entity_body(pairs, index + 1)
            points << [value_for(body, 10, '0').to_f, value_for(body, 20, '0').to_f]
            bulges << value_for(body, 42, '0').to_f
          end
          index += 1 if index < pairs.length
          [{ 'type' => 'POLYLINE', 'layer' => layer, 'closed' => closed, 'points' => points, 'bulges' => bulges }, index]
        end

        def parse_simple(type, body)
          layer = value_for(body, 8, '0').upcase
          case type
          when 'LWPOLYLINE'
            points = []
            bulges = []
            current = nil
            body.each do |code, value|
              if code == 10
                points << current if current
                current = [value.to_f, 0.0]
                bulges << 0.0
              elsif code == 20 && current
                current[1] = value.to_f
              elsif code == 42 && current
                bulges[-1] = value.to_f
              end
            end
            points << current if current
            { 'type' => type, 'layer' => layer, 'closed' => value_for(body, 70, '0').to_i.anybits?(1), 'points' => points, 'bulges' => bulges }
          when 'CIRCLE'
            center = [value_for(body, 10, '0').to_f, value_for(body, 20, '0').to_f]
            { 'type' => type, 'layer' => layer, 'center' => center, 'radius' => value_for(body, 40, '0').to_f }
          when 'ARC'
            { 'type' => type, 'layer' => layer,
              'center' => [value_for(body, 10, '0').to_f, value_for(body, 20, '0').to_f],
              'radius' => value_for(body, 40, '0').to_f,
              'start_angle' => value_for(body, 50, '0').to_f,
              'end_angle' => value_for(body, 51, '0').to_f }
          when 'LINE'
            { 'type' => type, 'layer' => layer,
              'points' => [[value_for(body, 10, '0').to_f, value_for(body, 20, '0').to_f],
                           [value_for(body, 11, '0').to_f, value_for(body, 21, '0').to_f]] }
          end
        end

        def entity_body(pairs, index)
          body = []
          while index < pairs.length && !pairs[index][0].zero?
            body << pairs[index]
            index += 1
          end
          [body, index]
        end

        def entity_loops(entity)
          case entity['type']
          when 'POLYLINE', 'LWPOLYLINE'
            raise ParameterError, "图层#{entity['layer']}存在未闭合轮廓" unless entity['closed']
            [{ 'layer' => entity['layer'], 'points' => entity['points'], 'bulges' => entity['bulges'] }]
          when 'CIRCLE'
            radius = Core.positive(entity['radius'], "#{entity['layer']}圆半径")
            points = 72.times.map do |index|
              angle = Math::PI * 2.0 * index / 72.0
              [entity['center'][0] + Math.cos(angle) * radius, entity['center'][1] + Math.sin(angle) * radius]
            end
            [{ 'layer' => entity['layer'], 'points' => points, 'bulges' => Array.new(points.length, 0.0) }]
          else
            []
          end
        end

        def stitch_line_entities(entities)
          direct = entities.reject { |entity| %w[LINE ARC].include?(entity['type']) }
          segments_by_layer = Hash.new { |hash, key| hash[key] = [] }
          entities.each do |entity|
            case entity['type']
            when 'LINE'
              segments_by_layer[entity['layer']] << entity['points']
            when 'ARC'
              arc = arc_polyline(entity)
              arc.each_cons(2) { |first, second| segments_by_layer[entity['layer']] << [first, second] }
            end
          end
          segments_by_layer.each do |layer, segments|
            stitch_segments(segments, layer).each do |points|
              direct << { 'type' => 'POLYLINE', 'layer' => layer, 'closed' => true,
                          'points' => points, 'bulges' => Array.new(points.length, 0.0) }
            end
          end
          direct
        end

        def stitch_segments(segments, layer)
          remaining = segments.map { |segment| segment.map(&:dup) }
          loops = []
          until remaining.empty?
            first = remaining.shift
            chain = [first[0], first[1]]
            until near?(chain.last, chain.first)
              index = remaining.index { |segment| near?(segment[0], chain.last) || near?(segment[1], chain.last) }
              raise ParameterError, "图层#{layer}存在无法闭合的线段" unless index
              segment = remaining.delete_at(index)
              chain << (near?(segment[0], chain.last) ? segment[1] : segment[0])
            end
            chain.pop
            loops << chain
          end
          loops
        end

        def arc_polyline(entity)
          radius = Core.positive(entity['radius'], "#{entity['layer']}圆弧半径")
          start_angle = entity['start_angle'] * Math::PI / 180.0
          finish = entity['end_angle'] * Math::PI / 180.0
          finish += Math::PI * 2.0 while finish <= start_angle
          segments = [((finish - start_angle) / (Math::PI / 36.0)).ceil, 2].max
          (0..segments).map do |index|
            angle = start_angle + (finish - start_angle) * index.to_f / segments
            [entity['center'][0] + Math.cos(angle) * radius, entity['center'][1] + Math.sin(angle) * radius]
          end
        end

        def preview_from_loops(sheet_loops, profiles, all_loops, thickness)
          sheets = sheet_loops.each_with_index.map do |loop, index|
            bounds = bounds(loop['points'])
            { 'index' => index + 1, 'x' => bounds['min_x'], 'y' => bounds['min_y'],
              'width' => bounds['width'], 'height' => bounds['height'], 'thickness' => thickness }
          end
          parts = profiles.each_with_index.map do |profile, index|
            center = centroid(profile['points'])
            sheet = sheets.find { |candidate| inside_bounds?(center, candidate) }
            raise ParameterError, "PROFILE轮廓#{index + 1}不在任何原料板框内" unless sheet
            cuts = all_loops.reject { |loop| %w[SHEET PROFILE].include?(loop['layer']) }.select do |loop|
              point_in_polygon?(centroid(loop['points']), profile['points'])
            end.map do |loop|
              { 'layer' => loop['layer'], 'points' => loop['points'], 'bulges' => loop['bulges'] }
            end
            reject_ambiguous_nested_pockets!(cuts, index + 1)
            { 'id' => "EXT#{index + 1}", 'display_number' => "外部#{index + 1}", 'sheet' => sheet['index'],
              'board' => { 'thickness' => thickness }, 'profile' => profile['points'],
              'profile_bulges' => profile['bulges'], 'cuts' => cuts }
          end
          assigned_cuts = parts.sum { |part| part['cuts'].length }
          source_cuts = all_loops.count { |loop| !%w[SHEET PROFILE].include?(loop['layer']) }
          raise ParameterError, '存在不属于任何板件的通孔或铣槽' unless assigned_cuts == source_cuts

          { 'sheets' => sheets, 'parts' => parts }
        end

        def bounds(points)
          xs = points.map { |point| point[0] }
          ys = points.map { |point| point[1] }
          { 'min_x' => xs.min, 'min_y' => ys.min, 'max_x' => xs.max, 'max_y' => ys.max,
            'width' => xs.max - xs.min, 'height' => ys.max - ys.min }
        end

        def centroid(points)
          [points.sum { |point| point[0] } / points.length.to_f,
           points.sum { |point| point[1] } / points.length.to_f]
        end

        def inside_bounds?(point, sheet)
          point[0] >= sheet['x'] - TOLERANCE && point[0] <= sheet['x'] + sheet['width'] + TOLERANCE &&
            point[1] >= sheet['y'] - TOLERANCE && point[1] <= sheet['y'] + sheet['height'] + TOLERANCE
        end

        def point_in_polygon?(point, polygon)
          inside = false
          previous = polygon.length - 1
          polygon.each_with_index do |current, index|
            first = polygon[index]
            second = polygon[previous]
            crossing = (first[1] > point[1]) != (second[1] > point[1]) &&
                       point[0] < (second[0] - first[0]) * (point[1] - first[1]) /
                       ((second[1] - first[1]).abs < TOLERANCE ? TOLERANCE : second[1] - first[1]) + first[0]
            inside = !inside if crossing
            previous = index
          end
          inside
        end

        def reject_ambiguous_nested_pockets!(cuts, part_number)
          cuts.select { |cut| POCKET_LAYER.match?(cut['layer']) }.group_by { |cut| cut['layer'] }.each do |layer, grouped|
            grouped.combination(2).each do |first, second|
              outer, inner = [first, second].sort_by { |cut| -polygon_area(cut['points']).abs }
              next unless inner['points'].all? { |point| point_in_polygon?(point, outer['points']) }

              raise ParameterError,
                    "外部DXF板件#{part_number}的#{layer}存在嵌套轮廓，无法确认内圈是保留岛还是重复铣槽；已阻止NC生成"
            end
          end
        end

        def polygon_area(points)
          points.each_with_index.sum do |point, index|
            following = points[(index + 1) % points.length]
            point[0].to_f * following[1].to_f - following[0].to_f * point[1].to_f
          end / 2.0
        end

        def near?(first, second)
          Math.hypot(first[0] - second[0], first[1] - second[1]) <= TOLERANCE
        end

        def value_for(body, code, fallback)
          pair = body.find { |entry| entry[0] == code }
          pair ? pair[1] : fallback
        end
      end
    end
  end
end
