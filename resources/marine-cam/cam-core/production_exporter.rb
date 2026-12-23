# frozen_string_literal: true
require 'bigdecimal'

require_relative 'dxf_exporter' unless defined?(OceanBoard::Joinery::DxfExporter)
require_relative 'production_profile_processor' unless defined?(OceanBoard::Joinery::ProductionProfileProcessor)
require_relative 'production_source_adapter' unless defined?(OceanBoard::Joinery::ProductionSourceAdapter)
require_relative 'production_curve_smoother' unless defined?(OceanBoard::Joinery::ProductionCurveSmoother)

module OceanBoard
  module Joinery
    module ProductionExporter
      class PartIssues < ParameterError
        attr_reader :issues

        def initialize(issues)
          @issues = issues
          super(issues.map { |issue| issue['reason'] }.join('；'))
        end
      end

      DEFAULT_OPTIONS = {
        'sheet_width' => 1220.0,
        'sheet_height' => 2440.0,
        'stock_sheet_sizes' => {},
        'edge_margin' => 10.0,
        'part_gap' => 15.0,
        'mortise_side_allowance' => 0.16,
        'apply_mortise_allowance' => true,
        'cutter_diameter' => 6.0,
        'dogbone_radius' => 3.0,
        'dogbone' => true,
        'pocket_dogbone' => false,
        'smooth_curves' => true,
        'allow_rotation' => false,
        'nest_origin' => 'bottom_left',
        'part_rotation_overrides' => {},
        'manual_profile_dogbones' => {},
        'part_machining_overrides' => {},
        'layer_style_overrides' => {},
        'layer_visibility' => {},
        'include_sheet_frame' => true
      }.freeze
      RECTILINEAR_MALE_TENON_TYPES = %w[
        open_tenon half_hidden_tenon hidden_tenon paired_tenon
      ].freeze
      SHEET_DISPLAY_GAP = 100.0
      STOCK_THICKNESSES = [6, 10, 12, 15, 18, 20, 22].freeze
      DXF_TEXT_HEIGHT = 12.0
      DXF_SHEET_TEXT_HEIGHT = 30.0
      LAYER_COLORS = {
        'SHEET' => 8, 'PROFILE' => 1, 'THROUGH_CUT' => 5,
        'POCKET' => 3, 'TENON_POCKET' => 30, 'HINGE_CUP' => 4, 'BEVEL_45' => 6,
        'DOVETAIL' => 6, 'LABEL' => 7
      }.freeze
      # Prefer high-contrast hues first, then consume every remaining R12 ACI
      # hue/tone index without repetition. This keeps every practical scanned
      # depth layer distinct instead of special-casing a few nominal depths.
      DEPTH_LAYER_COLORS = (
        [2, 4, 6, 30, 3, 5, 200, 40, 120, 150, 220, 70,
         140, 180, 20, 100, 230, 60, 160, 210, 110, 240, 80, 190] +
        (10..249).to_a
      ).uniq.freeze

      module_function

      def preview(instances, options = {})
        raise ParameterError, '没有可预览的参数化板件' if instances.empty?

        parts = ProductionSourceAdapter.parts(instances)
        build_preview_from_parts(parts, options)
      end

      def build_preview_from_parts(parts, options = {})
        settings = normalize_options(options)
        issues = []
        prepared = parts.filter_map do |part|
          begin
            production_thickness(part)
            result = prepare_part(part, effective_part_settings(part, settings))
            stock = stock_thickness(part['board']['thickness'])
            part_settings = settings.merge(settings['stock_sheet_sizes'].fetch(stock_sheet_size_key(stock), {}))
            unless orientation_candidates(result, part_settings).any? do |width, height, _rotated, _forced|
                     orientation_fits_sheet?(width, height, part_settings)
                   end
              issues << part_issue(part, placement_error(result, part_settings))
            end
            result
          rescue ParameterError => e
            raise unless e.instance_of?(ParameterError)

            issues << part_issue(part, e.message)
            nil
          end
        end
        raise PartIssues, issues unless issues.empty?

        assign_display_numbers!(prepared)
        placements, sheets = nest(prepared, settings)
        preview_parts = []

        sheet_by_index = sheets.each_with_object({}) { |sheet, result| result[sheet['index']] = sheet }
        placements.each do |placement|
          geometry = placed_geometry(placement)
          preview_parts << geometry.merge(
            'id' => placement['part']['id'], 'name' => placement['part']['name'],
            'display_number' => placement['part']['display_number'],
            'sheet' => placement['sheet'], 'rotated' => placement['rotated'],
            'forced_rotation' => placement['forced_rotation'],
            'grain_axis_source' => placement['part'].fetch('grain_axis', 'x'),
            'grain_axis_final' => final_grain_axis(
              placement['part'].fetch('grain_axis', 'x'), placement['rotated']
            ),
            'rotation_degrees' => placement['rotated'] ? 90 : 0,
            'board' => placement['part']['board'],
            'nominal_thickness' => sheet_by_index.fetch(placement['sheet'])['nominal_thickness'],
            'source_audit' => placement['part']['source_audit'],
            'profile_audit' => placement['part']['profile_audit']
          )
        end
        verify_job_wide_mortise_allowance!(preview_parts, settings)

        layers = production_layers(prepared)
        legend_entries = production_legend_entries(sheets, layers, settings['layer_style_overrides'])

        summary = {
          'part_count' => prepared.length,
          'sheet_count' => sheets.length,
          'sheet_width' => settings['sheet_width'],
          'sheet_height' => settings['sheet_height'],
          'stock_sheet_sizes' => settings['stock_sheet_sizes'],
          'mortise_side_allowance' => settings['mortise_side_allowance'],
          'apply_mortise_allowance' => settings['apply_mortise_allowance'],
          'cutter_diameter' => settings['cutter_diameter'],
          'dogbone' => settings['dogbone'],
          'pocket_dogbone' => settings['pocket_dogbone'],
          'dogbone_radius' => settings['dogbone_radius'],
          'smooth_curves' => settings['smooth_curves'],
          'include_sheet_frame' => settings['include_sheet_frame'],
          'nest_origin' => settings['nest_origin'],
          'mortise_count' => preview_parts.sum do |part|
            part.fetch('mortise_allowance_coverage', {}).fetch('expected_count', 0).to_i
          end,
          'mortise_allowance_verified_count' => preview_parts.sum do |part|
            part.fetch('mortise_allowance_coverage', {}).fetch('verified_count', 0).to_i
          end,
          'male_tenon_count' => preview_parts.sum { |part| part.fetch('male_tenon_count', 0).to_i },
          'dogbone_count' => preview_parts.sum do |part|
            part.fetch('profile_dogbone_count', 0).to_i +
              part['cuts'].sum { |cut| cut.fetch('dogbone_count', 0).to_i }
          end,
          'rotated_count' => preview_parts.count { |part| part['rotated'] },
          'forced_rotation_count' => preview_parts.count { |part| part['forced_rotation'] },
          'total_part_area' => prepared.sum { |part| part['width'] * part['height'] }.round(2),
          'utilization' => utilization(prepared, sheets, settings),
          'sheets' => sheets,
          'thickness_groups' => sheets.map { |sheet| sheet['thickness'] }.uniq.sort,
          'nominal_thickness_groups' => sheets.map { |sheet| sheet['nominal_thickness'] }.uniq.sort,
          'thickness_summaries' => thickness_summaries(prepared, sheets, settings),
          'parts' => preview_parts,
          'layers' => layers,
          'legend_entries' => legend_entries,
          'layer_visibility' => settings['layer_visibility']
        }
        summary['dxf_compatibility'] = 'Server selectable DXF R12-2018'
        summary
      end

      # Compatibility for geometry-focused regression callers. The first
      # element is intentionally nil: v3.2.0 never compiles DXF bytes locally.
      def build_from_parts(parts, options = {})
        [nil, build_preview_from_parts(parts, options)]
      end

      # Server-only DXF compiler. It consumes the same preview geometry shown
      # by the complete production workbench, so the connected dogbone bulges,
      # part labels, sheet outlines, layer order and legend remain byte-for-byte
      # compatible with the established v3.1 production output.
      def build_server_dxf(preview, dxf_version = 'r12', export_profile = 'cad_exchange')
        version = normalize_dxf_version(dxf_version)
        profile = normalize_dxf_export_profile(export_profile)

        if version != 'r12'
          raise ParameterError, '现代 DXF 必须由服务器规范化转换，Ruby 生产核心只输出严格 R12 基准图'
        end
        include_legend = profile != 'jdpaint_521'
        sheet_export_enabled = preview.fetch('include_sheet_frame', true) &&
                               export_layer_visible?(preview, 'SHEET')
        mixed_nominals = Array(preview['sheets']).group_by do |sheet|
          sheet['nominal_thickness'] || nominal_thickness(sheet['thickness'])
        end.select { |_nominal, group| group.map { |sheet| sheet['thickness'] }.uniq.length > 1 }
        entities = []
        Array(preview['sheets']).each do |sheet|
          if sheet_export_enabled
            entities << DxfExporter.lwpolyline(
              rectangle_points(sheet['x'], sheet['y'], sheet['width'], sheet['height']), 'SHEET'
            )
          end
          if export_layer_visible?(preview, 'LABEL')
            nominal = sheet['nominal_thickness'] || nominal_thickness(sheet['thickness'])
            actual = mixed_nominals.key?(nominal) ? " (实厚 #{format('%.3f', sheet['thickness'])} mm)" : ''
            entities << DxfExporter.codepage_text_entity(
              sheet['x'], sheet['y'] + sheet['height'] + 12.0,
              "SHEET #{sheet['index']}  T#{format_dimension(nominal)} mm#{actual}  " \
              "#{format_dimension(sheet['width'])} x #{format_dimension(sheet['height'])}",
              'LABEL', nil, DXF_SHEET_TEXT_HEIGHT
            )
          end
        end
        Array(preview['parts']).each do |part|
          profile_points = part['profile']
          profile_bulges = part['profile_bulges']
          raise ParameterError, "板件#{part['id']}缺少外轮廓" unless profile_points

          entities << DxfExporter.lwpolyline(profile_points, 'PROFILE', profile_bulges)
          Array(part['cuts']).each do |cut|
            next unless export_layer_visible?(preview, cut['layer'])

            points = cut['points']
            bulges = cut['bulges']
            raise ParameterError, "板件#{part['id']}缺少#{cut['layer']}刀路" unless points

            entities << DxfExporter.lwpolyline(points, cut['layer'], bulges)
            Array(cut['inner_profiles']).each do |inner_profile|
              entities << DxfExporter.lwpolyline(inner_profile, cut['layer'])
            end
          end
          if export_layer_visible?(preview, 'LABEL')
            board = part.fetch('board')
            label = "PART #{part['display_number'] || part['id']}  #{format_dimension(board['length'])}x#{format_dimension(board['width'])}  " \
                    "T#{part['nominal_thickness'] || nominal_thickness(board['thickness'])}  SHEET #{part['sheet']}"
            origin = part['origin']
            label += "  SRC #{origin.fetch('code')}" if origin
            label += " #{origin.fetch('name')}" if origin && profile == 'cad_exchange'
            text_method = origin && profile == 'cad_exchange' ? :codepage_text_entity : :text_entity
            entities << DxfExporter.public_send(text_method,
              part['x'] + 4.0, part['y'] + [part['height'] / 2.0, DXF_TEXT_HEIGHT].max,
              label, 'LABEL', nil, DXF_TEXT_HEIGHT
            )
          end
        end
        legend = Array(preview['legend_entries']).select do |entry|
          export_layer_visible?(preview, entry['layer'])
        end
        if include_legend && export_layer_visible?(preview, 'LABEL') && !legend.empty?
          entities << DxfExporter.codepage_text_entity(
            legend.first['x'], Array(preview['sheets']).map { |sheet| sheet['y'] + sheet['height'] }.max || 0.0,
            '加工图层说明 / MACHINING LAYERS', 'LABEL', 7, DXF_TEXT_HEIGHT
          )
          legend.each do |entry|
            layer = entry['layer']
            color = entry['color']
            entities << DxfExporter.lwpolyline(
              rectangle_points(entry['x'], entry['y'] - 2.0, 20.0, 4.0), 'LABEL', nil, color
            )
            entities << DxfExporter.codepage_text_entity(
              entry['x'] + 28.0, entry['y'] - 2.0,
              "#{entry['label']}  |  #{layer} [COLOR #{color}]", 'LABEL', color, DXF_TEXT_HEIGHT
            )
          end
        end
        layer_colors = Array(preview['legend_entries']).each_with_object({}) do |entry, result|
          result[entry['layer']] = entry['color']
        end
        exported_layers = Array(preview['layers']).select do |layer|
          next false unless export_layer_visible?(preview, layer)
          next false if layer == 'SHEET' && !sheet_export_enabled

          true
        end
        document = DxfExporter.jdp_versioned_document(
          entities.join, exported_layers, version: version,
          primary_font: 'simhei.ttf', big_font: '', layer_colors: layer_colors
        )
        encode_server_dxf(document, version)
      end

      def normalize_dxf_export_profile(value)
        profile = value.to_s.strip.downcase
        profile = 'cad_exchange' if profile.empty?
        return profile if %w[cad_exchange jdpaint_521].include?(profile)

        raise ParameterError, "不支持的 DXF 导出目标：#{value}"
      end

      def normalize_dxf_version(value)
        version = value.to_s.strip.downcase
        version = 'r12' if version.empty?
        return version if DxfExporter::DXF_VERSION_CODES.key?(version)

        raise ParameterError, "不支持的 DXF 版本：#{value}"
      end

      def encode_server_dxf(document, version = 'r12')
        case normalize_dxf_version(version)
        when 'r12'
          document.encode(Encoding::GBK)
        when '2000', '2004'
          DxfExporter.escaped_pre_utf8_document(document).encode(Encoding::US_ASCII)
        else
          document.encode(Encoding::UTF_8)
        end
      rescue Encoding::UndefinedConversionError, Encoding::InvalidByteSequenceError => e
        raise ParameterError, "生产DXF文字无法按所选版本编码，已阻止导出以避免CAD乱码：#{e.message}"
      end

      def normalize_options(options)
        incoming = Core.stringify_keys(options).select { |key, _value| DEFAULT_OPTIONS.key?(key) }
        values = DEFAULT_OPTIONS.merge(incoming)
        %w[sheet_width sheet_height cutter_diameter dogbone_radius].each do |key|
          values[key] = Core.positive(values[key], key)
        end
        values['part_gap'] = Core.number(values['part_gap'], '板件间距')
        raise ParameterError, '板件间距不得小于0' if values['part_gap'].negative?
        values['edge_margin'] = Core.number(values['edge_margin'], '板材四周留边')
        raise ParameterError, '板材四周留边不得小于0' if values['edge_margin'].negative?
        sizes = values['stock_sheet_sizes']
        raise ParameterError, '分厚度原料尺寸必须是对象' unless sizes.is_a?(Hash)
        values['stock_sheet_sizes'] = sizes.each_with_object({}) do |(thickness, dimensions), result|
          raw_key = thickness.to_s
          raise ParameterError, '分厚度原料板厚无效' unless raw_key.match?(/\A\d+(?:\.\d+)?\z/) && BigDecimal(raw_key).positive?
          key = stock_sheet_size_key(raw_key)
          raise ParameterError, "T#{key}原料尺寸重复" if result.key?(key)
          raw = Core.stringify_keys(dimensions) if dimensions.is_a?(Hash)
          raise ParameterError, "T#{key}原料尺寸必须包含宽和长" unless raw && raw.keys.sort == %w[sheet_height sheet_width]
          width = Core.positive(raw['sheet_width'], "T#{key}原料宽度")
          height = Core.positive(raw['sheet_height'], "T#{key}原料长度")
          if width <= 2.0 * values['edge_margin'] || height <= 2.0 * values['edge_margin']
            raise ParameterError, "T#{key}原料板边距过大，没有可排版区域"
          end
          result[key] = { 'sheet_width' => width, 'sheet_height' => height }
        end
        values['mortise_side_allowance'] = Core.number(values['mortise_side_allowance'], '卯位单边放量')
        raise ParameterError, '卯位单边放量不得小于0' if values['mortise_side_allowance'].negative?
        values['apply_mortise_allowance'] = values['apply_mortise_allowance'] == true ||
                                             values['apply_mortise_allowance'].to_s == 'true'
        values['dogbone'] = values['dogbone'] == true || values['dogbone'].to_s == 'true'
        values['pocket_dogbone'] = values['pocket_dogbone'] == true ||
                                   values['pocket_dogbone'].to_s == 'true'
        values['include_sheet_frame'] = values['include_sheet_frame'] == true ||
                                        values['include_sheet_frame'].to_s == 'true'
        values['smooth_curves'] = values['smooth_curves'] == true || values['smooth_curves'].to_s == 'true'
        values['allow_rotation'] = values['allow_rotation'] == true || values['allow_rotation'].to_s == 'true'
        values['nest_origin'] = normalize_nest_origin(values['nest_origin'])
        overrides = values['part_rotation_overrides']
        values['part_rotation_overrides'] = overrides.is_a?(Hash) ? overrides.each_with_object({}) do |(id, rotated), result|
          result[id.to_s] = rotated == true || rotated.to_s == 'true'
        end : {}
        manual = values['manual_profile_dogbones']
        values['manual_profile_dogbones'] = manual.is_a?(Hash) ? manual.each_with_object({}) do |(id, corners), result|
          result[id.to_s] = Array(corners).map(&:to_s).grep(/\A-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?\z/).uniq
        end : {}
        per_part = values['part_machining_overrides']
        values['part_machining_overrides'] = per_part.is_a?(Hash) ? per_part.each_with_object({}) do |(id, raw), result|
          key = id.to_s
          next unless key.match?(/\A[A-Za-z0-9_.:-]{1,128}\z/) && raw.is_a?(Hash)

          entry = Core.stringify_keys(raw)
          override = {}
          override['disable_dogbone'] = true if entry['disable_dogbone'] == true ||
                                                entry['disable_dogbone'].to_s == 'true'
          result[key] = override unless override.empty?
        end : {}
        values['layer_style_overrides'] = normalize_layer_style_overrides(values['layer_style_overrides'])
        values['layer_visibility'] = normalize_layer_visibility(values['layer_visibility'])
        minimum_dogbone_radius = values['cutter_diameter'] / 2.0
        if (values['dogbone'] || values['pocket_dogbone']) &&
           values['dogbone_radius'] + Geometry::EPSILON_MM < minimum_dogbone_radius
          raise ParameterError,
                "小耳朵半径不得小于刀具半径#{format_dimension(minimum_dogbone_radius)}mm"
        end
        usable_width = values['sheet_width'] - 2.0 * values['edge_margin']
        usable_height = values['sheet_height'] - 2.0 * values['edge_margin']
        raise ParameterError, '板材边距过大，没有可排版区域' unless usable_width.positive? && usable_height.positive?
        values
      end

      # Every physical occurrence remains an independent part. This only
      # creates a human-readable production number: the first occurrence of a
      # copied definition is N, equivalent copies are N.1, N.2, while source
      # UUIDs and nesting identities remain untouched.
      def assign_display_numbers!(parts)
        families = {}
        next_base = 0
        Array(parts).each do |part|
          signature = copy_number_signature(part)
          family = families[signature]
          unless family
            next_base += 1
            family = { 'base' => next_base, 'copy_index' => 0 }
            families[signature] = family
          end
          copy_index = family['copy_index']
          part['display_number'] = copy_index.zero? ? family['base'].to_s : "#{family['base']}.#{copy_index}"
          family['copy_index'] = copy_index + 1
        end
        parts
      end

      def copy_number_signature(part)
        family = part['copy_family_token'].to_s
        family = "unique:#{part['id']}" if family.empty?
        board = part.fetch('board')
        [
          family,
          %w[length width thickness].map { |key| board[key].to_f.round(6) },
          part.fetch('grain_axis', 'x').to_s,
          normalized_number_points(part['profile']),
          Array(part['profile_bulges']).map { |value| value.to_f.round(9) },
          Array(part['cuts']).map do |cut|
            [cut['layer'].to_s, cut['operation'].to_s,
             normalized_number_points(cut['points']),
             Array(cut['inner_profiles']).map { |profile| normalized_number_points(profile) },
             Array(cut['bulges']).map { |value| value.to_f.round(9) }]
          end.sort_by(&:inspect)
        ]
      end

      def normalized_number_points(points)
        Array(points).map { |point| [point[0].to_f.round(6), point[1].to_f.round(6)] }
      end

      def normalize_nest_origin(value)
        origin = value.to_s.strip
        return 'bottom_left' if origin.empty?
        return origin if %w[bottom_left bottom_right top_left top_right].include?(origin)

        raise ParameterError, '排版起点只能选择左下、右下、左上或右上'
      end

      # Per-part controls are a one-way safety override for the current CAD
      # session. A selected panel may suppress optional dogbones, but allowance
      # is a job-wide production contract: when the global switch is on, no
      # per-part/stale workbench override may silently bypass it. The source
      # part and SketchUp model remain untouched.
      def effective_part_settings(part, settings)
        override = settings.fetch('part_machining_overrides', {}).fetch(part['id'].to_s, {})
        settings.merge(
          'apply_mortise_allowance' => settings['apply_mortise_allowance'],
          'dogbone' => settings['dogbone'] && !override['disable_dogbone'],
          'pocket_dogbone' => settings['pocket_dogbone'] && !override['disable_dogbone'],
          'part_machining_override' => override.reject { |key, _value| key == 'disable_allowance' }
        )
      end

      def prepare_part(part, settings)
        prepared = DxfExporter.prepare_part(part)
        prepared['male_tenon_audit'] = rectilinear_male_tenon_audits(prepared)
        prepared['male_tenon_count'] = prepared['male_tenon_audit'].length
        processed = ProductionProfileProcessor.process(prepared, settings)
        prepared['profile'] = processed['profile']
        prepared['cuts'], prepared['profile_owned_cut_audit'] = remove_profile_owned_through_cuts(
          prepared['cuts'], prepared['profile']
        )
        prepared['cuts'] = prepared['cuts'].map do |cut|
          compensate_cut(
            cut, settings, prepared['profile'], processed['bounds'], prepared['id'], prepared['name']
          )
        end
        boundary_audits = processed['feature_audits'].filter_map do |entry|
          entry['allowance_audit']
        end
        interior_mortise_cuts = prepared['cuts'].select { |cut| cut['operation'] == 'mortise' }
        prepared['allowance_audit'] = boundary_audits + interior_mortise_cuts.filter_map do |cut|
          cut['allowance_audit']
        end
        prepared['mortise_allowance_coverage'] = validate_mortise_allowance_coverage!(
          prepared['id'], processed['feature_audits'].length + interior_mortise_cuts.length,
          prepared['allowance_audit'], settings
        )
        prepared['allowance_summary'] = allowance_summary(prepared['allowance_audit'])
        prepared['cuts'] = merge_coplanar_machining_regions(prepared['cuts'])
        prepared['cut_merge_audit'] = prepared['cuts'].filter_map { |cut| cut['merge_audit'] }
        prepared['profile_bulges'] = Array.new(prepared['profile'].length, 0.0)
        prepared['profile_dogbone_count'] = 0
        prepared['profile_dogbone_arc_indices'] = []
        if settings['dogbone'] || settings['pocket_dogbone']
          prepared['cuts'] = prepared['cuts'].map { |cut| dogbone_cut(cut, settings) }
        end
        if settings['dogbone']
          target_corners = processed['target_corners']
          begin
            profile = dogbone_profile(prepared['profile'], settings, target_corners)
          rescue ParameterError => e
            raise ParameterError, "板件#{prepared['id']}：#{e.message}"
          end
          prepared['profile'] = profile['points']
          prepared['profile_bulges'] = profile['bulges']
          prepared['profile_dogbone_count'] = profile['count']
          prepared['profile_dogbone_arc_indices'] = profile['dogbone_arc_indices']
          prepared['profile_dogbone_radius'] = profile['radius']
          missing = target_corners.keys - profile['applied_keys']
          unless missing.empty?
            markers = missing.flat_map { |key| target_corners[key] }.uniq
            detail = markers.map do |item|
              if item['feature_type'] == 'compiled_profile'
                corner = item['corner']
                "轮廓凹角#{format_dimension(corner[0])},#{format_dimension(corner[1])}"
              else
                "#{item['feature_uuid']}@#{item['rectangle_index'] + 1}"
              end
            end.join(', ')
            raise ParameterError, "板件#{prepared['id']}加工标记缺少狗骨：#{detail}"
          end
        end
        if settings['dogbone'] || settings['pocket_dogbone']
          prepared['cuts'].each do |cut|
            next unless cut['operation'] == 'mortise'
            next if cut.fetch('dogbone_count', 0) == cut.fetch('expected_dogbone_count', 0)

            raise ParameterError,
                  "板件#{prepared['id']}加工标记#{cut['feature_uuid'] || cut['feature_type']}缺少狗骨"
          end
        end
        smooth_production_curves!(prepared, settings)
        prepared['profile_source'] = processed['source']
        prepared['source_profile'] = processed['source_profile']
        prepared['dogbone_audit'] = processed['feature_audits']
        prepared['profile_audit'] = processed['profile_audit']
        prepared['expected_profile_dogbones'] = processed['expected_dogbones']
        xs = prepared['profile'].map(&:first)
        ys = prepared['profile'].map(&:last)
        prepared['min_x'] = xs.min; prepared['max_x'] = xs.max
        prepared['min_y'] = ys.min; prepared['max_y'] = ys.max
        prepared['width'] = prepared['max_x'] - prepared['min_x']
        prepared['height'] = prepared['max_y'] - prepared['min_y']
        # Retain the key for older HtmlDialog payload readers. Dogbone relief now
        # belongs to the machining contour itself and is never a detached circle.
        prepared['dogbones'] = []
        prepared['machining_override'] = settings.fetch('part_machining_override', {}).dup
        prepared['effective_apply_mortise_allowance'] = settings['apply_mortise_allowance']
        prepared['effective_dogbone'] = settings['dogbone']
        prepared['effective_pocket_dogbone'] = settings['pocket_dogbone']
        prepared
      end

      def smooth_production_curves!(prepared, settings)
        profile = ProductionCurveSmoother.smooth(
          prepared['profile'], prepared['profile_bulges'], enabled: settings['smooth_curves']
        )
        prepared['profile_bulges'] = profile['bulges']
        cut_arc_count = 0
        prepared['cuts'] = prepared['cuts'].map do |cut|
          smoothed = ProductionCurveSmoother.smooth(
            cut['points'], cut['bulges'], enabled: settings['smooth_curves']
          )
          cut_arc_count += smoothed['arc_count']
          cut.merge('bulges' => smoothed['bulges'])
        end
        prepared['curve_smoothing_audit'] = {
          'enabled' => settings['smooth_curves'],
          'profile_arc_count' => profile['arc_count'],
          'cut_arc_count' => cut_arc_count,
          'profile_arc_segment_count' => profile['arc_segment_count'],
          'cut_arc_segment_count' => prepared['cuts'].sum do |cut|
            Array(cut['bulges']).count { |value| value.to_f.abs > 0.000001 }
          end
        }
      end

      # Mortise allowance is a receiving-feature operation. Expanding a male
      # tenon would reduce rather than improve assembly clearance, so every
      # rectilinear male projection is recorded explicitly as nominal-size
      # output. The workbench exposes this audit to prevent a male tenon length
      # from being mistaken for an uncompensated mortise.
      def rectilinear_male_tenon_audits(part)
        board = part.fetch('board')
        Array(part['features']).each_with_index.flat_map do |feature, feature_index|
          next [] unless RECTILINEAR_MALE_TENON_TYPES.include?(feature['type'])

          rectangles = Geometry.profile_additions(board, [feature]).map do |rectangle|
            Geometry.normalize_rectangle(rectangle)
          end
          rectangles.each_with_index.map do |rectangle, rectangle_index|
            side = feature['side'].to_s
            along_edge = %w[x_min x_max].include?(side) ? 'y' : 'x'
            width = rectangle['x1'] - rectangle['x0']
            height = rectangle['y1'] - rectangle['y0']
            {
              'feature_uuid' => feature['uuid'] || "feature_#{feature_index + 1}",
              'feature_type' => feature['type'], 'rectangle_index' => rectangle_index,
              'side' => side, 'fit_axis' => along_edge,
              'nominal_size' => { 'x' => width.round(6), 'y' => height.round(6) },
              'nominal_fit_length' => (along_edge == 'x' ? width : height).round(6),
              'production_allowance_applied' => false,
              'reason' => 'male_tenon_keeps_nominal_size'
            }
          end
        end
      end

      # Edge mortises are represented by concave corners in the outer profile.
      # Each relief is embedded in that same closed contour; detached dogbone
      # circles would not describe a single CNC toolpath.
      def dogbone_profile(points, settings, target_corners = {})
        radius = settings['dogbone_radius'].to_f
        orientation = polygon_area(points).negative? ? -1.0 : 1.0
        concave = points.each_index.map do |index|
          previous = points[(index - 1) % points.length]
          corner = points[index]
          following = points[(index + 1) % points.length]
          incoming = [corner[0] - previous[0], corner[1] - previous[1]]
          outgoing = [following[0] - corner[0], following[1] - corner[1]]
          cross = incoming[0] * outgoing[1] - incoming[1] * outgoing[0]
          cross * orientation < -0.0001
        end
        relieved = points.each_index.map do |index|
          concave[index] && target_corners[profile_point_key(points[index])]
        end
        shoulders = points.each_index.map do |index|
          relieved[index] ? dogbone_shoulder_distance(points, index, radius) : 0.0
        end
        result = []
        bulges = []
        arc_indices = []
        count = 0
        points.each_with_index do |corner, index|
          previous = points[(index - 1) % points.length]
          following = points[(index + 1) % points.length]
          incoming = [corner[0] - previous[0], corner[1] - previous[1]]
          outgoing = [following[0] - corner[0], following[1] - corner[1]]
          unless relieved[index]
            result << corner.dup
            bulges << 0.0
            next
          end

          incoming_length = Math.sqrt(incoming[0]**2 + incoming[1]**2)
          outgoing_length = Math.sqrt(outgoing[0]**2 + outgoing[1]**2)
          # A segment needs one shoulder for each concave endpoint attached to
          # it. The previous implementation always reserved two shoulders on
          # both sides of every corner, so a valid 8 mm edge step was rejected
          # for a 6 mm cutter even though one 3 mm-radius ear fits there.
          shoulder = shoulders[index]
          incoming_required = shoulder + shoulders[(index - 1) % points.length]
          outgoing_required = shoulder + shoulders[(index + 1) % points.length]
          if incoming_length <= incoming_required || outgoing_length <= outgoing_required
            raise ParameterError,
                  "边缘卯位#{format_dimension(corner[0])},#{format_dimension(corner[1])}mm附近线段过短，" \
                  "无法容纳#{format_dimension(radius)}mm半径狗骨"
          end
          before = [corner[0] - incoming[0] / incoming_length * shoulder,
                    corner[1] - incoming[1] / incoming_length * shoulder]
          after = [corner[0] + outgoing[0] / outgoing_length * shoulder,
                   corner[1] + outgoing[1] / outgoing_length * shoulder]
          arc_indices << result.length
          result << before
          # Match the proven production drawing instead of guessing from the
          # global winding alone.  Of the two possible semicircles joining the
          # shoulder points, the valid relief is the one whose half-arc passes
          # through the original concave corner.  This makes the ear retract
          # into the board at every rotation and for irregular merged profiles.
          bulges << dogbone_bulge_through_corner(before, corner, after, radius)
          result << after
          bulges << 0.0
          count += 1
        end
        applied_keys = points.each_index.select { |index| relieved[index] }
                             .map { |index| profile_point_key(points[index]) }
        { 'points' => result, 'bulges' => bulges, 'count' => count, 'radius' => radius,
          'applied_keys' => applied_keys, 'dogbone_arc_indices' => arc_indices }
      end

      # DXF bulge +1/-1 represents the two possible 180-degree arcs sharing a
      # chord.  The reference factory DWG uses the arc passing through the
      # original square corner; the opposite arc points into the removed waste
      # and creates the outward-facing ear reported by the user.
      def dogbone_bulge_for_corner(start_point, corner, end_point)
        plus_midpoint = semicircle_midpoint(start_point, end_point, 1.0)
        minus_midpoint = semicircle_midpoint(start_point, end_point, -1.0)
        plus_distance = squared_distance(plus_midpoint, corner)
        minus_distance = squared_distance(minus_midpoint, corner)
        plus_distance <= minus_distance ? 1.0 : -1.0
      end

      def dogbone_shoulder_distance(points, index, radius)
        previous = points[(index - 1) % points.length]
        corner = points[index]
        following = points[(index + 1) % points.length]
        first = [previous[0] - corner[0], previous[1] - corner[1]]
        second = [following[0] - corner[0], following[1] - corner[1]]
        first_length = Math.sqrt(first[0]**2 + first[1]**2)
        second_length = Math.sqrt(second[0]**2 + second[1]**2)
        raise ParameterError, '小耳朵凹角包含零长度边' if first_length <= Geometry::EPSILON_MM || second_length <= Geometry::EPSILON_MM

        cosine = (first[0] * second[0] + first[1] * second[1]) / (first_length * second_length)
        angle = Math.acos([[cosine, -1.0].max, 1.0].min)
        shoulder = 2.0 * radius.to_f * Math.cos(angle / 2.0)
        if shoulder <= Geometry::EPSILON_MM
          raise ParameterError, '小耳朵凹角角度接近平角，无法形成有效刀具释放'
        end
        shoulder
      end

      # Build the unique circle through the two shoulder points and the original
      # corner. Choosing the sweep that actually passes the corner preserves the
      # proven 90-degree semicircle and also gives customer-confirmed angled
      # corners a true cutter-radius arc instead of a guessed square-ear bulge.
      def dogbone_bulge_through_corner(start_point, corner, end_point, expected_radius)
        center = circle_center(start_point, corner, end_point)
        measured_radius = Math.sqrt(squared_distance(center, corner))
        unless (measured_radius - expected_radius.to_f).abs <= 0.001
          raise ParameterError,
                "手动小耳朵半径校验失败：目标#{format_dimension(expected_radius)}mm，" \
                "实际#{format_dimension(measured_radius)}mm"
        end
        start_angle = Math.atan2(start_point[1] - center[1], start_point[0] - center[0])
        corner_angle = Math.atan2(corner[1] - center[1], corner[0] - center[0])
        end_angle = Math.atan2(end_point[1] - center[1], end_point[0] - center[0])
        ccw_sweep = normalized_angle(end_angle - start_angle)
        ccw_corner = normalized_angle(corner_angle - start_angle)
        sweep = ccw_corner <= ccw_sweep + 0.000001 ? ccw_sweep : -(2.0 * Math::PI - ccw_sweep)
        bulge = Math.tan(sweep / 4.0)
        raise ParameterError, '手动小耳朵圆弧角度无效' unless bulge.finite? && bulge.abs > 0.000001

        # Keep the established orthogonal DXF output byte-stable. Floating
        # point trigonometry can otherwise turn a true semicircle into
        # 0.9999999999999954 and break exact downstream audits.
        bulge = bulge.negative? ? -1.0 : 1.0 if (bulge.abs - 1.0).abs <= 0.0000001

        bulge
      end

      def circle_center(first, second, third)
        ax, ay = first.map(&:to_f)
        bx, by = second.map(&:to_f)
        cx, cy = third.map(&:to_f)
        denominator = 2.0 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
        raise ParameterError, '手动小耳朵三点共线，无法形成圆弧' if denominator.abs <= 0.0000001

        first_square = ax * ax + ay * ay
        second_square = bx * bx + by * by
        third_square = cx * cx + cy * cy
        [
          (first_square * (by - cy) + second_square * (cy - ay) + third_square * (ay - by)) / denominator,
          (first_square * (cx - bx) + second_square * (ax - cx) + third_square * (bx - ax)) / denominator
        ]
      end

      def normalized_angle(value)
        angle = value % (2.0 * Math::PI)
        angle.negative? ? angle + 2.0 * Math::PI : angle
      end

      def semicircle_midpoint(start_point, end_point, bulge)
        dx = end_point[0].to_f - start_point[0].to_f
        dy = end_point[1].to_f - start_point[1].to_f
        center_x = (start_point[0].to_f + end_point[0].to_f) / 2.0
        center_y = (start_point[1].to_f + end_point[1].to_f) / 2.0
        if bulge.to_f.positive?
          [center_x + dy / 2.0, center_y - dx / 2.0]
        else
          [center_x - dy / 2.0, center_y + dx / 2.0]
        end
      end

      def squared_distance(first, second)
        (first[0].to_f - second[0].to_f)**2 + (first[1].to_f - second[1].to_f)**2
      end

      def profile_point_key(point)
        [point[0].to_f.round(6), point[1].to_f.round(6)]
      end

      # A through opening whose interior already lies outside the finished panel
      # belongs to PROFILE. Keeping the same opening as an independent green
      # THROUGH_CUT creates a second toolpath over the red outline.
      def remove_profile_owned_through_cuts(cuts, profile)
        removed = []
        retained = Array(cuts).reject do |cut|
          owned = profile_owned_through_cut?(cut, profile)
          if owned
            removed << {
              'feature_uuid' => cut['feature_uuid'], 'feature_type' => cut['feature_type'],
              'operation' => cut['operation'], 'layer' => cut['layer'],
              'reason' => 'finished_profile_owns_boundary_cut'
            }
          end
          owned
        end
        [retained, removed]
      end

      def profile_owned_through_cut?(cut, profile)
        return false unless cut['layer'].to_s == 'THROUGH_CUT'

        points = Geometry.simplify_collinear(Array(cut['points']).map do |point|
          [point[0].to_f.round(6), point[1].to_f.round(6)]
        end)
        return false if points.length < 3

        center = polygon_centroid(points)
        return false if ProductionProfileProcessor.point_in_polygon?(center[0], center[1], profile)

        points.each_with_index.any? do |point, index|
          following = points[(index + 1) % points.length]
          profile.each_with_index.any? do |profile_point, profile_index|
            profile_following = profile[(profile_index + 1) % profile.length]
            collinear_overlap_length(point, following, profile_point, profile_following) > Geometry::EPSILON_MM
          end
        end
      end

      def polygon_centroid(points)
        twice_area = 0.0
        x_sum = 0.0
        y_sum = 0.0
        points.each_with_index do |point, index|
          following = points[(index + 1) % points.length]
          cross = point[0].to_f * following[1].to_f - following[0].to_f * point[1].to_f
          twice_area += cross
          x_sum += (point[0].to_f + following[0].to_f) * cross
          y_sum += (point[1].to_f + following[1].to_f) * cross
        end
        if twice_area.abs <= 0.000001
          return [points.sum { |point| point[0].to_f } / points.length.to_f,
                  points.sum { |point| point[1].to_f } / points.length.to_f]
        end

        [x_sum / (3.0 * twice_area), y_sum / (3.0 * twice_area)]
      end

      def collinear_overlap_length(first_start, first_end, second_start, second_end)
        first_horizontal = (first_start[1].to_f - first_end[1].to_f).abs <= Geometry::EPSILON_MM
        second_horizontal = (second_start[1].to_f - second_end[1].to_f).abs <= Geometry::EPSILON_MM
        if first_horizontal && second_horizontal &&
           (first_start[1].to_f - second_start[1].to_f).abs <= Geometry::EPSILON_MM
          return interval_overlap_length(first_start[0], first_end[0], second_start[0], second_end[0])
        end

        first_vertical = (first_start[0].to_f - first_end[0].to_f).abs <= Geometry::EPSILON_MM
        second_vertical = (second_start[0].to_f - second_end[0].to_f).abs <= Geometry::EPSILON_MM
        if first_vertical && second_vertical &&
           (first_start[0].to_f - second_start[0].to_f).abs <= Geometry::EPSILON_MM
          return interval_overlap_length(first_start[1], first_end[1], second_start[1], second_end[1])
        end

        0.0
      end

      def interval_overlap_length(first_start, first_end, second_start, second_end)
        first_low, first_high = [first_start.to_f, first_end.to_f].minmax
        second_low, second_high = [second_start.to_f, second_end.to_f].minmax
        [[first_high, second_high].min - [first_low, second_low].max, 0.0].max
      end

      def compensate_cut(cut, settings, board_profile = nil, board_bounds = nil, part_id = nil, part_name = nil)
        result = cut.dup
        result['points'] = cut['points'].map(&:dup)
        return result unless cut['operation'] == 'mortise'
        unless cut['points'].length == 4 && rectangular_points?(cut['points'])
          return compensate_profile_cut(cut, settings, part_id, part_name)
        end

        bounds = point_bounds(cut['points'])
        existing_x = cut.fetch('existing_clearance_x', 0.0).to_f
        existing_y = cut.fetch('existing_clearance_y', 0.0).to_f
        if settings['apply_mortise_allowance']
          target = settings['mortise_side_allowance'].to_f
          dx = [target - existing_x, 0.0].max
          dy = [target - existing_y, 0.0].max
        else
          dx = 0.0
          dy = 0.0
        end
        rectangle = {
          'x0' => bounds['x0'] - dx, 'x1' => bounds['x1'] + dx,
          'y0' => bounds['y0'] - dy, 'y1' => bounds['y1'] + dy
        }
        local_limits, local_open_coordinates = local_profile_limits(bounds, board_profile)
        open_sides = (Array(cut['open_sides']) + local_open_coordinates.keys).uniq
        if local_limits
          open_sides.each do |side|
            rectangle[side] = local_open_coordinates.fetch(side, local_limits[side])
          end
          rectangle['x0'] = [rectangle['x0'], local_limits['x0']].max unless open_sides.include?('x0')
          rectangle['x1'] = [rectangle['x1'], local_limits['x1']].min unless open_sides.include?('x1')
          rectangle['y0'] = [rectangle['y0'], local_limits['y0']].max unless open_sides.include?('y0')
          rectangle['y1'] = [rectangle['y1'], local_limits['y1']].min unless open_sides.include?('y1')
        elsif board_bounds
          open_sides.each { |side| rectangle[side] = board_bounds[side] if board_bounds.key?(side) }
        end
        ProductionProfileProcessor.ensure_total_dimension_allowance!(rectangle, bounds, open_sides, dx, dy)
        assert_rectangle_within_local_profile!(rectangle, local_limits, part_id, cut) if local_limits
        raise ParameterError, '卯位放量后轮廓无效，请检查补偿值' unless rectangle['x1'] > rectangle['x0'] && rectangle['y1'] > rectangle['y0']
        result['points'] = DxfExporter.rectangle_points(rectangle)
        result['open_sides'] = open_sides
        result['production_allowance'] = settings['apply_mortise_allowance'] ? settings['mortise_side_allowance'] : nil
        source_width = bounds['x1'] - bounds['x0']
        source_height = bounds['y1'] - bounds['y0']
        result_width = rectangle['x1'] - rectangle['x0']
        result_height = rectangle['y1'] - rectangle['y0']
        result['allowance_audit'] = {
          'part_id' => part_id, 'part_name' => part_name,
          'feature_uuid' => cut['feature_uuid'] || 'unidentified_feature',
          'feature_type' => cut['feature_type'], 'machining_layer' => cut['layer'],
          'processing_path' => 'interior_machining_cut',
          'open_sides' => open_sides.dup,
          'apply_mortise_allowance' => settings['apply_mortise_allowance'],
          'allowance_basis' => 'finished_source_contour',
          'deduct_existing_clearance' => true,
          'source_size' => { 'x' => source_width.round(6), 'y' => source_height.round(6) },
          'existing_side_allowance' => { 'x' => existing_x.round(6), 'y' => existing_y.round(6) },
          'existing_total_clearance' => {
            'x' => (existing_x * 2.0).round(6), 'y' => (existing_y * 2.0).round(6)
          },
          'target_side_allowance' => settings['mortise_side_allowance'].to_f.round(6),
          'requested_side_increment' => { 'x' => dx.round(6), 'y' => dy.round(6) },
          'required_dimension_increment' => {
            'x' => ProductionProfileProcessor.required_axis_dimension_increment(open_sides, 'x', dx).round(6),
            'y' => ProductionProfileProcessor.required_axis_dimension_increment(open_sides, 'y', dy).round(6)
          },
          'actual_side_increments' => {
            'x0' => (bounds['x0'] - rectangle['x0']).round(6),
            'x1' => (rectangle['x1'] - bounds['x1']).round(6),
            'y0' => (bounds['y0'] - rectangle['y0']).round(6),
            'y1' => (rectangle['y1'] - bounds['y1']).round(6)
          },
          'actual_dimension_increment' => {
            'x' => (result_width - source_width).round(6),
            'y' => (result_height - source_height).round(6)
          },
          'result_size' => { 'x' => result_width.round(6), 'y' => result_height.round(6) }
        }
        result
      end

      # Intersect the finished panel with horizontal/vertical scan lines through
      # the source mortise center. The containing material interval is the real
      # local board boundary even on stepped and irregular panels.
      def local_profile_limits(bounds, profile)
        return [nil, {}] unless profile && profile.length >= 3

        center_x = (bounds['x0'].to_f + bounds['x1'].to_f) / 2.0
        center_y = (bounds['y0'].to_f + bounds['y1'].to_f) / 2.0
        x_interval = profile_scan_intervals(profile, 'x', center_y).find do |low, high|
          center_x >= low - Geometry::EPSILON_MM && center_x <= high + Geometry::EPSILON_MM
        end
        y_interval = profile_scan_intervals(profile, 'y', center_x).find do |low, high|
          center_y >= low - Geometry::EPSILON_MM && center_y <= high + Geometry::EPSILON_MM
        end
        return [nil, {}] unless x_interval && y_interval

        limits = { 'x0' => x_interval[0], 'x1' => x_interval[1],
                   'y0' => y_interval[0], 'y1' => y_interval[1] }
        tolerance = [Geometry::EPSILON_MM * 10.0, 0.01].max
        open_coordinates = {}
        %w[x0 x1 y0 y1].each do |side|
          open_coordinates[side] = limits[side] if (bounds[side].to_f - limits[side].to_f).abs <= tolerance
        end
        [limits, open_coordinates]
      end

      def profile_scan_intervals(profile, axis, fixed_coordinate)
        intersections = []
        profile.each_with_index do |point, index|
          following = profile[(index + 1) % profile.length]
          if axis == 'x'
            low, high = [point[1].to_f, following[1].to_f].minmax
            next unless fixed_coordinate >= low && fixed_coordinate < high
            next if (following[1].to_f - point[1].to_f).abs <= Geometry::EPSILON_MM

            ratio = (fixed_coordinate - point[1].to_f) / (following[1].to_f - point[1].to_f)
            intersections << point[0].to_f + ratio * (following[0].to_f - point[0].to_f)
          else
            low, high = [point[0].to_f, following[0].to_f].minmax
            next unless fixed_coordinate >= low && fixed_coordinate < high
            next if (following[0].to_f - point[0].to_f).abs <= Geometry::EPSILON_MM

            ratio = (fixed_coordinate - point[0].to_f) / (following[0].to_f - point[0].to_f)
            intersections << point[1].to_f + ratio * (following[1].to_f - point[1].to_f)
          end
        end
        intersections.sort.each_slice(2).filter_map do |low, high|
          [low, high] if high
        end
      end

      def assert_rectangle_within_local_profile!(rectangle, limits, part_id, cut)
        overflow = %w[x0 y0].any? do |side|
          rectangle[side].to_f < limits[side].to_f - Geometry::EPSILON_MM
        end || %w[x1 y1].any? do |side|
          rectangle[side].to_f > limits[side].to_f + Geometry::EPSILON_MM
        end
        return unless overflow

        raise ParameterError,
              "板件#{part_id}卯位#{cut['feature_uuid'] || cut['feature_type']}放量后越过真实成品轮廓；" \
              '请减小放量或调整卯位与异形边的距离'
      end

      def compensate_profile_cut(cut, settings, part_id = nil, part_name = nil)
        source = Geometry.simplify_collinear(
          cut.fetch('points').map { |point| [point[0].to_f.round(6), point[1].to_f.round(6)] }
        )
        raise ParameterError, "板件#{part_id}盲槽轮廓不足三个有效顶点" if source.length < 3

        existing_x = cut.fetch('existing_clearance_x', 0.0).to_f
        existing_y = cut.fetch('existing_clearance_y', 0.0).to_f
        existing_normal = [existing_x, existing_y].max
        target = settings['mortise_side_allowance'].to_f
        delta = settings['apply_mortise_allowance'] ? [target - existing_normal, 0.0].max : 0.0
        result_points = delta > Geometry::EPSILON_MM ? offset_closed_profile(source, delta) : source.map(&:dup)
        source_bounds = point_bounds(source)
        result_bounds = point_bounds(result_points)
        edge_offsets = profile_edge_offsets(source, result_points)
        offset_verified = edge_offsets.all? { |value| (value - delta).abs <= 0.0001 }
        unless offset_verified
          raise ParameterError,
                "板件#{part_id}卯位#{cut['feature_uuid']}轮廓放量校验失败：" \
                "目标每边#{format_audit_dimension(delta)}mm，实测#{edge_offsets.map { |value| format_audit_dimension(value) }.join('/')}mm"
        end

        result = cut.dup
        result['points'] = result_points
        result['production_allowance'] = settings['apply_mortise_allowance'] ? delta : nil
        result['allowance_audit'] = {
          'part_id' => part_id, 'part_name' => part_name,
          'feature_uuid' => cut['feature_uuid'] || 'unidentified_feature',
          'feature_type' => cut['feature_type'], 'machining_layer' => cut['layer'],
          'processing_path' => 'interior_profile_machining_cut', 'open_sides' => [],
          'apply_mortise_allowance' => settings['apply_mortise_allowance'],
          'allowance_basis' => 'finished_source_profile_normal_offset',
          'deduct_existing_clearance' => true,
          'source_size' => {
            'x' => (source_bounds['x1'] - source_bounds['x0']).round(6),
            'y' => (source_bounds['y1'] - source_bounds['y0']).round(6)
          },
          'existing_side_allowance' => { 'x' => existing_x.round(6), 'y' => existing_y.round(6) },
          'existing_total_clearance' => {
            'x' => (existing_x * 2.0).round(6), 'y' => (existing_y * 2.0).round(6)
          },
          'target_side_allowance' => target.round(6),
          'requested_side_increment' => { 'x' => delta.round(6), 'y' => delta.round(6) },
          'required_dimension_increment' => { 'x' => (delta * 2.0).round(6), 'y' => (delta * 2.0).round(6) },
          'actual_side_increments' => {
            'x0' => (source_bounds['x0'] - result_bounds['x0']).round(6),
            'x1' => (result_bounds['x1'] - source_bounds['x1']).round(6),
            'y0' => (source_bounds['y0'] - result_bounds['y0']).round(6),
            'y1' => (result_bounds['y1'] - source_bounds['y1']).round(6)
          },
          'actual_dimension_increment' => {
            'x' => ((result_bounds['x1'] - result_bounds['x0']) -
                    (source_bounds['x1'] - source_bounds['x0'])).round(6),
            'y' => ((result_bounds['y1'] - result_bounds['y0']) -
                    (source_bounds['y1'] - source_bounds['y0'])).round(6)
          },
          'result_size' => {
            'x' => (result_bounds['x1'] - result_bounds['x0']).round(6),
            'y' => (result_bounds['y1'] - result_bounds['y0']).round(6)
          },
          'source_vertex_count' => source.length, 'result_vertex_count' => result_points.length,
          'profile_edge_offsets' => edge_offsets.map { |value| value.round(6) },
          'profile_offset_verified' => offset_verified
        }
        result
      end

      def offset_closed_profile(points, distance)
        area = polygon_area(points)
        raise ParameterError, '盲槽轮廓面积无效，无法放量' if area.abs < 0.01

        orientation = area.positive? ? 1.0 : -1.0
        result = points.each_index.map do |index|
          previous = points[(index - 1) % points.length]
          current = points[index]
          following = points[(index + 1) % points.length]
          incoming = unit_vector(previous, current)
          outgoing = unit_vector(current, following)
          normal_in = outward_normal(incoming, orientation)
          normal_out = outward_normal(outgoing, orientation)
          first = [current[0] + normal_in[0] * distance, current[1] + normal_in[1] * distance]
          second = [current[0] + normal_out[0] * distance, current[1] + normal_out[1] * distance]
          intersection = line_intersection(first, incoming, second, outgoing)
          miter = Math.sqrt(squared_distance(current, intersection))
          if miter > distance * 20.0 + Geometry::EPSILON_MM
            raise ParameterError, '盲槽轮廓含过尖夹角，当前放量会产生不可靠尖角；请简化槽轮廓'
          end
          intersection.map { |value| value.round(6) }
        end
        if polygon_area(result).abs < 0.01 || profile_self_intersecting?(result)
          raise ParameterError, '盲槽轮廓放量后发生自交或坍缩；请减小放量或扩大槽位局部尺寸'
        end
        result
      end

      def unit_vector(from, to)
        dx = to[0].to_f - from[0].to_f
        dy = to[1].to_f - from[1].to_f
        length = Math.sqrt(dx * dx + dy * dy)
        raise ParameterError, '盲槽轮廓包含零长度边' if length <= Geometry::EPSILON_MM

        [dx / length, dy / length]
      end

      def outward_normal(direction, orientation)
        orientation.positive? ? [direction[1], -direction[0]] : [-direction[1], direction[0]]
      end

      def line_intersection(first, first_direction, second, second_direction)
        denominator = vector_cross(first_direction, second_direction)
        raise ParameterError, '盲槽轮廓包含重合相邻边，无法计算放量' if denominator.abs <= 0.0000001

        delta = [second[0] - first[0], second[1] - first[1]]
        factor = vector_cross(delta, second_direction) / denominator
        [first[0] + first_direction[0] * factor, first[1] + first_direction[1] * factor]
      end

      def profile_edge_offsets(source, result)
        source.each_index.map do |index|
          from = source[index]
          to = source[(index + 1) % source.length]
          length = Math.sqrt(squared_distance(from, to))
          (vector_cross([to[0] - from[0], to[1] - from[1]],
                        [result[index][0] - from[0], result[index][1] - from[1]]).abs / length).round(6)
        end
      end

      def vector_cross(first, second)
        first[0] * second[1] - first[1] * second[0]
      end

      def profile_self_intersecting?(points)
        count = points.length
        count.times.any? do |index|
          count.times.any? do |other|
            next false if other == index || other == (index + 1) % count ||
                          (other + 1) % count == index

            profile_segments_intersect?(points[index], points[(index + 1) % count],
                                        points[other], points[(other + 1) % count])
          end
        end
      end

      def profile_segments_intersect?(a, b, c, d)
        first = vector_cross([b[0] - a[0], b[1] - a[1]], [c[0] - a[0], c[1] - a[1]])
        second = vector_cross([b[0] - a[0], b[1] - a[1]], [d[0] - a[0], d[1] - a[1]])
        third = vector_cross([d[0] - c[0], d[1] - c[1]], [a[0] - c[0], a[1] - c[1]])
        fourth = vector_cross([d[0] - c[0], d[1] - c[1]], [b[0] - c[0], b[1] - c[1]])
        first * second < -Geometry::EPSILON_MM && third * fourth < -Geometry::EPSILON_MM
      end

      def dogbone_cut(cut, settings)
        return cut unless cut['operation'] == 'mortise'
        pocket = cut['layer'].to_s.start_with?('POCKET_D')
        return cut if pocket && !settings['pocket_dogbone']
        return cut if !pocket && !settings['dogbone']

        open_sides = Array(cut['open_sides'])
        if open_sides.empty?
          return cut unless orthogonal_closed_cut?(cut['points']) || near_rectangular_closed_cut?(cut)

          return dogbone_closed_machining_region(cut, settings)
        end
        if cut['points'].length != 4 || !rectangular_points?(cut['points'])
          return cut unless orthogonal_closed_cut?(cut['points'])

          return dogbone_closed_machining_region(cut, settings)
        end

        bounds = point_bounds(cut['points'])
        diameter = settings['cutter_diameter'].to_f
        radius = settings['dogbone_radius'].to_f
        offset = radius / Math.sqrt(2.0)
        shoulder = 2.0 * offset
        width = bounds['x1'] - bounds['x0']
        height = bounds['y1'] - bounds['y0']
        corner_sides = [%w[x0 y0], %w[x1 y0], %w[x1 y1], %w[x0 y1]]
        relieved = corner_sides.map { |sides| (sides & open_sides).empty? }
        rectangle_points = DxfExporter.rectangle_points(bounds)
        result = cut.dup
        result_points = []
        bulges = []
        arc_indices = []
        rectangle_points.each_with_index do |corner, index|
          unless relieved[index]
            result_points << corner.dup
            bulges << 0.0
            next
          end

          previous = rectangle_points[(index - 1) % rectangle_points.length]
          following = rectangle_points[(index + 1) % rectangle_points.length]
          incoming = [corner[0] - previous[0], corner[1] - previous[1]]
          outgoing = [following[0] - corner[0], following[1] - corner[1]]
          incoming_length = Math.sqrt(incoming[0]**2 + incoming[1]**2)
          outgoing_length = Math.sqrt(outgoing[0]**2 + outgoing[1]**2)
          incoming_required = shoulder * (relieved[(index - 1) % relieved.length] ? 2.0 : 1.0)
          outgoing_required = shoulder * (relieved[(index + 1) % relieved.length] ? 2.0 : 1.0)
          if incoming_length <= incoming_required || outgoing_length <= outgoing_required
            raise ParameterError,
                  "Dogbone relief requires a larger mortise: #{format_dimension(width)}x#{format_dimension(height)}mm, cutter #{format_dimension(diameter)}mm"
          end

          before = [corner[0] - incoming[0] / incoming_length * shoulder,
                    corner[1] - incoming[1] / incoming_length * shoulder]
          after = [corner[0] + outgoing[0] / outgoing_length * shoulder,
                   corner[1] + outgoing[1] / outgoing_length * shoulder]
          arc_indices << result_points.length
          result_points << before
          bulges << dogbone_bulge_for_corner(before, corner, after)
          result_points << after
          bulges << 0.0
        end
        result['points'] = result_points
        result['bulges'] = bulges
        result['dogbone_count'] = relieved.count(true)
        result['dogbone_arc_indices'] = arc_indices
        result['expected_dogbone_count'] = relieved.count(true)
        result['dogbone_radius'] = radius
        result
      end

      # Closed through-cut rectangles that overlap or touch are one physical
      # machining region.  Dogbones therefore belong only to the convex
      # corners of the union boundary, never to the hidden corners of each
      # source rectangle.  This covers crosses, T joints and longer compound
      # slot networks with the same topology rule.
      def dogbone_closed_machining_region(cut, settings)
        points = Array(cut['points'])
        radius = settings['dogbone_radius'].to_f
        open_sides = Array(cut['open_sides'])
        return dogbone_closed_rectangle(cut, settings) if open_sides.empty? &&
                                                         points.length == 4 && rectangular_points?(points)

        orientation = polygon_area(points).negative? ? -1.0 : 1.0
        bounds = point_bounds(points)
        relieved = points.each_index.map do |index|
          previous = points[(index - 1) % points.length]
          corner = points[index]
          following = points[(index + 1) % points.length]
          incoming = [corner[0] - previous[0], corner[1] - previous[1]]
          outgoing = [following[0] - corner[0], following[1] - corner[1]]
          convex = vector_cross(incoming, outgoing) * orientation > Geometry::EPSILON_MM
          convex && open_sides.none? do |side|
            (corner[side[0] == 'x' ? 0 : 1].to_f - bounds[side].to_f).abs <= Geometry::EPSILON_MM
          end
        end
        shoulders = points.each_index.map do |index|
          relieved[index] ? dogbone_shoulder_distance(points, index, radius) : 0.0
        end
        result_points = []
        bulges = []
        arc_indices = []
        points.each_with_index do |corner, index|
          unless relieved[index]
            result_points << corner.dup
            bulges << 0.0
            next
          end

          previous = points[(index - 1) % points.length]
          following = points[(index + 1) % points.length]
          incoming = [corner[0] - previous[0], corner[1] - previous[1]]
          outgoing = [following[0] - corner[0], following[1] - corner[1]]
          incoming_length = Math.sqrt(incoming[0]**2 + incoming[1]**2)
          outgoing_length = Math.sqrt(outgoing[0]**2 + outgoing[1]**2)
          shoulder = shoulders[index]
          incoming_required = shoulder + shoulders[(index - 1) % points.length]
          outgoing_required = shoulder + shoulders[(index + 1) % points.length]
          if incoming_length <= incoming_required || outgoing_length <= outgoing_required
            raise ParameterError,
                  "加工区域#{format_dimension(corner[0])},#{format_dimension(corner[1])}mm附近线段过短，" \
                  "无法容纳#{format_dimension(radius)}mm半径小耳朵"
          end
          before = [corner[0] - incoming[0] / incoming_length * shoulder,
                    corner[1] - incoming[1] / incoming_length * shoulder]
          after = [corner[0] + outgoing[0] / outgoing_length * shoulder,
                   corner[1] + outgoing[1] / outgoing_length * shoulder]
          arc_indices << result_points.length
          result_points << before
          bulges << dogbone_bulge_through_corner(before, corner, after, radius)
          result_points << after
          bulges << 0.0
        end
        result = cut.dup
        result['points'] = result_points
        result['bulges'] = bulges
        result['dogbone_count'] = relieved.count(true)
        result['dogbone_arc_indices'] = arc_indices
        result['expected_dogbone_count'] = relieved.count(true)
        result['dogbone_radius'] = radius
        result
      end

      # Preserve the established point order for a simple rectangular mortise;
      # downstream DXF consumers and earlier verified files already rely on
      # this stable connected-polyline sequence.
      def dogbone_closed_rectangle(cut, settings)
        bounds = point_bounds(cut['points'])
        radius = settings['dogbone_radius'].to_f
        shoulder = Math.sqrt(2.0) * radius
        width = bounds['x1'] - bounds['x0']
        height = bounds['y1'] - bounds['y0']
        if width <= 2.0 * shoulder || height <= 2.0 * shoulder
          raise ParameterError,
                "Dogbone relief requires a larger mortise: #{format_dimension(width)}x#{format_dimension(height)}mm, radius #{format_dimension(radius)}mm"
        end
        result = cut.dup
        result['points'] = [
          [bounds['x0'] + shoulder, bounds['y0']],
          [bounds['x1'] - shoulder, bounds['y0']],
          [bounds['x1'], bounds['y0'] + shoulder],
          [bounds['x1'], bounds['y1'] - shoulder],
          [bounds['x1'] - shoulder, bounds['y1']],
          [bounds['x0'] + shoulder, bounds['y1']],
          [bounds['x0'], bounds['y1'] - shoulder],
          [bounds['x0'], bounds['y0'] + shoulder]
        ]
        corners = [
          [bounds['x1'], bounds['y0']], [bounds['x1'], bounds['y1']],
          [bounds['x0'], bounds['y1']], [bounds['x0'], bounds['y0']]
        ]
        bulges = Array.new(result['points'].length, 0.0)
        [1, 3, 5, 7].each_with_index do |point_index, corner_index|
          bulges[point_index] = dogbone_bulge_for_corner(
            result['points'][point_index], corners[corner_index],
            result['points'][(point_index + 1) % result['points'].length]
          )
        end
        result['bulges'] = bulges
        result['dogbone_count'] = 4
        result['dogbone_arc_indices'] = [1, 3, 5, 7]
        result['expected_dogbone_count'] = 4
        result['dogbone_radius'] = radius
        result
      end

      def orthogonal_closed_cut?(points)
        values = Array(points)
        return false if values.length < 4

        values.each_index.all? do |index|
          first = values[index]
          second = values[(index + 1) % values.length]
          horizontal = (first[1] - second[1]).abs <= Geometry::EPSILON_MM
          vertical = (first[0] - second[0]).abs <= Geometry::EPSILON_MM
          (horizontal || vertical) && profile_point_key(first) != profile_point_key(second)
        end
      end

      def near_rectangular_closed_cut?(cut)
        points = Array(cut['points'])
        return false unless points.length == 4 && Array(cut['inner_profiles']).empty?
        return false if Array(cut['bulges']).any? { |bulge| bulge.to_f.abs > Geometry::EPSILON_MM }
        return false if polygon_area(points).abs <= Geometry::EPSILON_MM || profile_self_intersecting?(points)

        points.each_index.all? do |index|
          previous = points[(index - 1) % 4]
          corner = points[index]
          following = points[(index + 1) % 4]
          first = [previous[0] - corner[0], previous[1] - corner[1]]
          second = [following[0] - corner[0], following[1] - corner[1]]
          first_length = Math.sqrt(first[0]**2 + first[1]**2)
          second_length = Math.sqrt(second[0]**2 + second[1]**2)
          # Allow sub-degree drafting skew without treating an arbitrary four-sided pocket as a rectangle.
          first_length > Geometry::EPSILON_MM && second_length > Geometry::EPSILON_MM &&
            (first[0] * second[0] + first[1] * second[1]).abs / (first_length * second_length) <= 0.01
        end
      end

      # Equal-depth rectangles describe physical machining regions in the one
      # unfolded production drawing, not independent source markers.  The
      # original SketchUp surface no longer splits otherwise identical paths.
      # Merge every connected component before dogbone generation so
      # crosses/T-joints have one boundary and one CNC path. Blind pockets
      # sharing the same depth and continuous open boundary also merge;
      # through cuts with open sides remain profile-owned.
      def merge_coplanar_machining_regions(cuts)
        candidates = cuts.each_index.select { |index| mergeable_machining_region_cut?(cuts[index]) }
        consumed = {}
        merged_by_index = {}
        candidates.each do |index|
          next if consumed[index]

          component = [index]
          consumed[index] = true
          loop do
            added = false
            candidates.each do |candidate|
              next if consumed[candidate]
              next unless component.any? do |member|
                machining_regions_merge_compatible?(cuts[member], cuts[candidate]) &&
                  rectangles_connected?(point_bounds(cuts[member]['points']), point_bounds(cuts[candidate]['points']))
              end

              component << candidate
              consumed[candidate] = true
              added = true
            end
            break unless added
          end
          next if component.length == 1

          merged_by_index[index] = union_machining_component(component.map { |member| cuts[member] })
          component.drop(1).each { |member| merged_by_index[member] = [] }
        end
        cuts.each_with_index.flat_map do |cut, index|
          merged_by_index.key?(index) ? merged_by_index[index] : [cut]
        end
      end

      def mergeable_machining_region_cut?(cut)
        layer = cut['layer'].to_s
        cut['operation'] == 'mortise' &&
          (layer.start_with?('POCKET_D') || layer == 'THROUGH_CUT') &&
          (Array(cut['open_sides']).empty? || layer.start_with?('POCKET_D')) &&
          cut['points'].length == 4 && rectangular_points?(cut['points'])
      end

      def machining_regions_merge_compatible?(first, second)
        return false unless first['layer'].to_s == second['layer'].to_s
        first_open = Array(first['open_sides']).map(&:to_s).sort
        second_open = Array(second['open_sides']).map(&:to_s).sort
        return false unless first_open == second_open
        return true if first_open.empty?

        first_bounds = point_bounds(first['points'])
        second_bounds = point_bounds(second['points'])
        first_open.all? do |side|
          (first_bounds.fetch(side) - second_bounds.fetch(side)).abs <= Geometry::EPSILON_MM
        end
      end

      def rectangular_points?(points)
        bounds = point_bounds(points)
        expected = DxfExporter.rectangle_points(bounds).map { |point| profile_point_key(point) }.sort
        points.map { |point| profile_point_key(point) }.sort == expected
      end

      def rectangles_connected?(first, second)
        overlap_x = [first['x1'], second['x1']].min - [first['x0'], second['x0']].max
        overlap_y = [first['y1'], second['y1']].min - [first['y0'], second['y0']].max
        (overlap_x > Geometry::EPSILON_MM && overlap_y >= -Geometry::EPSILON_MM) ||
          (overlap_y > Geometry::EPSILON_MM && overlap_x >= -Geometry::EPSILON_MM)
      end

      def union_machining_component(cuts)
        rectangles = cuts.map { |cut| Geometry.normalize_rectangle(point_bounds(cut['points'])) }
        xs = rectangles.flat_map { |rectangle| [rectangle['x0'], rectangle['x1']] }.uniq.sort
        ys = rectangles.flat_map { |rectangle| [rectangle['y0'], rectangle['y1']] }.uniq.sort
        filled = {}
        (0...(xs.length - 1)).each do |xi|
          (0...(ys.length - 1)).each do |yi|
            x = (xs[xi] + xs[xi + 1]) / 2.0
            y = (ys[yi] + ys[yi + 1]) / 2.0
            filled[[xi, yi]] = true if rectangles.any? { |rectangle| Geometry.inside_rectangle?(x, y, rectangle) }
          end
        end
        edges = []
        filled.each_key do |xi, yi|
          x0 = xs[xi]; x1 = xs[xi + 1]; y0 = ys[yi]; y1 = ys[yi + 1]
          edges << [[x0, y0], [x1, y0]] unless filled[[xi, yi - 1]]
          edges << [[x1, y0], [x1, y1]] unless filled[[xi + 1, yi]]
          edges << [[x1, y1], [x0, y1]] unless filled[[xi, yi + 1]]
          edges << [[x0, y1], [x0, y0]] unless filled[[xi - 1, yi]]
        end
        loops = Geometry.stitch_boundary_loops(edges).map { |loop| Geometry.simplify_collinear(loop) }
        raise ParameterError, '同层加工区域并集失败：没有闭合加工区域' if loops.empty?

        feature_uuids = cuts.map { |cut| cut['feature_uuid'] }.compact.uniq
        loops.map do |loop|
          cuts.first.merge(
            'points' => loop, 'bulges' => Array.new(loop.length, 0.0),
            'feature_uuid' => feature_uuids.join('+'), 'feature_uuids' => feature_uuids,
            'feature_types' => cuts.map { |cut| cut['feature_type'] }.compact.uniq,
            'source_cut_count' => cuts.length, 'merged_coplanar' => true,
            'merge_audit' => {
              'layer' => cuts.first['layer'], 'feature_uuids' => feature_uuids,
              'source_cut_count' => cuts.length, 'result_loop_count' => loops.length,
              'source_segment_count' => cuts.sum { |cut| cut['points'].length },
              'result_segment_count' => loops.sum(&:length)
            }
          )
        end
      end

      def allowance_summary(audits)
        records = Array(audits)
        effective = records.count do |audit|
          audit.fetch('actual_dimension_increment', {}).values.any? do |value|
            value.to_f.abs > Geometry::EPSILON_MM
          end
        end
        { 'record_count' => records.length, 'effective_count' => effective,
          'unchanged_count' => records.length - effective }
      end

      def validate_mortise_allowance_coverage!(part_id, expected_count, audits, settings)
        records = Array(audits)
        if records.length != expected_count
          raise ParameterError,
                "板件#{part_id}卯位放量审计不完整：应有#{expected_count}处，实际#{records.length}处"
        end

        verified = 0
        if settings['apply_mortise_allowance']
          records.each do |audit|
            target = audit['target_side_allowance'].to_f
            requested = audit.fetch('requested_side_increment', {})
            if audit['profile_offset_verified']
              offsets = Array(audit['profile_edge_offsets']).map(&:to_f)
              required = requested.fetch('x', 0.0).to_f
              if offsets.empty? || offsets.any? { |value| value + Geometry::EPSILON_MM < required }
                raise ParameterError,
                      "板件#{part_id}卯位#{audit['feature_uuid']}轮廓法向补量未达到#{format_audit_dimension(required)}mm"
              end
              audit['final_dimension_verified'] = true
              verified += 1
              next
            end
            actual = audit.fetch('actual_side_increments', {})
            actual_dimension = audit.fetch('actual_dimension_increment', {})
            open_sides = Array(audit['open_sides'])
            failures = %w[x0 x1 y0 y1].filter_map do |side|
              next if open_sides.include?(side)

              achieved = actual.fetch(side, 0.0).to_f
              axis = side[0]
              required = requested.fetch(axis, 0.0).to_f
              next if achieved + Geometry::EPSILON_MM >= required

              "#{side}=#{format_audit_dimension(achieved)}mm/应补#{format_audit_dimension(required)}mm"
            end
            %w[x y].each do |axis|
              required_increment = audit.fetch('required_dimension_increment', {}).fetch(axis, 0.0).to_f
              measured_increment = actual_dimension.fetch(axis, 0.0).to_f
              next if measured_increment + Geometry::EPSILON_MM >= required_increment

              failures << "#{axis.upcase}总增量=#{format_audit_dimension(measured_increment)}mm/应为#{format_audit_dimension(required_increment)}mm"
            end
            unless failures.empty?
              raise ParameterError,
                    "板件#{part_id}卯位#{audit['feature_uuid']}最终加工尺寸未达到目标每壁#{format_audit_dimension(target)}mm：" \
                    "#{failures.join('、')}；请扩大卯位与板边距离或调整榫卯结构"
            end
            audit['final_dimension_verified'] = true
            verified += 1
          end
        end
        {
          'expected_count' => expected_count,
          'audit_count' => records.length,
          'verified_count' => verified,
          'apply_mortise_allowance' => settings['apply_mortise_allowance'],
          'target_side_allowance' => settings['mortise_side_allowance'],
          'allowance_basis' => 'finished_source_contour',
          'deduct_existing_clearance' => true
        }
      end

      def verify_job_wide_mortise_allowance!(parts, settings)
        return unless settings['apply_mortise_allowance']

        failures = Array(parts).filter_map do |part|
          coverage = part.fetch('mortise_allowance_coverage', {})
          expected = coverage.fetch('expected_count', 0).to_i
          verified = coverage.fetch('verified_count', 0).to_i
          next if expected == verified

          "#{part['id']}=#{verified}/#{expected}"
        end
        return if failures.empty?

        raise ParameterError,
              "全局卯位放量开启，但存在未完成板件：#{failures.join('、')}；已阻止生成 CAD-DXF"
      end

      def nest(parts, settings)
        grouped = parts.group_by do |part|
          raw = part['board']['thickness']
          stock = stock_thickness(raw)
          [stock, stock.is_a?(Integer) ? stock : nominal_thickness(raw)]
        end
        placements = []
        sheets = []
        next_x = 0.0
        grouped.keys.sort.each do |thickness, nominal|
          group_settings = settings.merge(settings['stock_sheet_sizes'].fetch(stock_sheet_size_key(thickness), {}))
          group_placements, group_sheets = nest_same_thickness(grouped.fetch([thickness, nominal]), group_settings)
          sheet_offset = sheets.length
          x_offset = next_x
          group_sheets.each do |sheet|
            sheet['index'] += sheet_offset
            sheet['x'] += x_offset
            sheet['thickness'] = thickness
            sheet['nominal_thickness'] = nominal
            sheet['stock_thickness_rule'] = 'standard_mm_v1'
          end
          group_placements.each do |placement|
            placement['sheet'] += sheet_offset
            placement['x'] += x_offset
            placement['sheet_thickness'] = thickness
          end
          placements.concat(group_placements)
          sheets.concat(group_sheets)
          next_x += group_sheets.sum { |sheet| sheet['width'] + SHEET_DISPLAY_GAP }
        end
        [placements, sheets]
      end

      def stock_thickness(raw)
        value = Float(raw)
        raise ParameterError, '板厚必须大于0' unless value.finite? && value.positive?

        measured = value.round(6)
        STOCK_THICKNESSES.find { |standard| (measured - standard).abs <= 0.5 } ||
          (value * 1000.0).round / 1000.0
      rescue ArgumentError, TypeError
        raise ParameterError, '板厚必须是有效数字'
      end

      def stock_sheet_size_key(value)
        BigDecimal(value.to_s).to_s('F').sub(/(\.\d*?)0+\z/, '\\1').sub(/\.\z/, '')
      end

      def production_thickness(part)
        value = Float(part.fetch('board').fetch('thickness'))
        raise ParameterError, "板件#{part['id']}的厚度必须大于0" unless value.finite? && value.positive?

        (value * 1000.0).round / 1000.0
      rescue KeyError, ArgumentError, TypeError
        raise ParameterError, "板件#{part['id']}缺少有效厚度，已阻止混排"
      end

      def nominal_thickness(thickness)
        thickness.to_f.round(6).round
      end

      def part_issue(part, reason)
        { 'source_token' => part['source_token'], 'reason' => reason }
      end

      def nest_same_thickness(parts, settings)
        attempts = packing_strategies(parts).each_with_index.map do |strategy, index|
          placements, sheets = pack_parts(strategy['parts'], settings, strategy['heuristic'])
          [packing_result_score(placements, sheets, index), placements, sheets]
        end
        best = attempts.min_by(&:first)
        # A global descending order can still strand one difficult combination
        # on a sparse final sheet. Reinsert actual sheet clusters (sparsest first,
        # densest first and last-opened first) so their parts can claim space on
        # all existing sheets before easy fillers. This is deterministic local
        # search over the same MaxRects engine, not a shelf-packing patch.
        3.times do |round|
          rescue_attempts = repacking_strategies(best[1], best[2]).each_with_index.map do |strategy, index|
            placements, sheets = pack_parts(strategy['parts'], settings, strategy['heuristic'])
            [packing_result_score(placements, sheets, 100 + round * 20 + index), placements, sheets]
          end
          candidate = ([best] + rescue_attempts).min_by(&:first)
          break if candidate.equal?(best) || candidate.first == best.first

          best = candidate
        end
        placements = best[1]
        sheets = best[2]
        apply_nest_origin!(placements, sheets, settings['nest_origin'])
        [placements, sheets]
      end

      # Packing always runs in one canonical bottom-left coordinate system.
      # The requested factory origin is applied only after a collision-free
      # result is chosen, so changing the corner cannot alter sheet count,
      # rotation, gaps, machining geometry, dogbones or grain rules.
      def apply_nest_origin!(placements, sheets, origin)
        mirror_x = %w[bottom_right top_right].include?(origin)
        mirror_y = %w[top_left top_right].include?(origin)
        return placements unless mirror_x || mirror_y

        sheets_by_index = sheets.each_with_object({}) { |sheet, result| result[sheet['index']] = sheet }
        placements.each do |placement|
          sheet = sheets_by_index.fetch(placement['sheet'])
          local_x = placement['x'] - sheet['x']
          local_y = placement['y'] - sheet['y']
          if mirror_x
            placement['x'] = sheet['x'] + sheet['width'] - local_x - placement['placed_width']
          end
          if mirror_y
            placement['y'] = sheet['y'] + sheet['height'] - local_y - placement['placed_height']
          end
        end
        placements
      end

      def packing_strategies(parts)
        orders = [
          parts.sort_by { |part| [-part['width'] * part['height'], -[part['width'], part['height']].max, part['id'].to_s] },
          parts.sort_by { |part| [-[part['width'], part['height']].max, -part['width'] * part['height'], part['id'].to_s] },
          parts.sort_by { |part| [-part['height'], -part['width'], part['id'].to_s] },
          parts.sort_by { |part| [-(part['width'] + part['height']), -part['width'] * part['height'], part['id'].to_s] }
        ]
        orders.product(%i[short_side long_side area]).map do |ordered, heuristic|
          { 'parts' => ordered, 'heuristic' => heuristic }
        end
      end

      def repacking_strategies(placements, sheets)
        by_sheet = placements.group_by { |placement| placement['sheet'] }
        sheet_usage = sheets.map do |sheet|
          used = by_sheet.fetch(sheet['index'], []).sum do |placement|
            placement['placed_width'] * placement['placed_height']
          end
          [sheet['index'], used]
        end
        sheet_orders = [
          sheet_usage.sort_by { |index, used| [used, -index] },
          sheet_usage.sort_by { |index, used| [-used, index] },
          sheet_usage.sort_by { |index, _used| -index }
        ]
        part_orders = sheet_orders.flat_map do |sheet_order|
          [
            sheet_order.flat_map do |index, _used|
              by_sheet.fetch(index, []).sort_by do |placement|
                [-placement['placed_width'] * placement['placed_height'], placement['part']['id'].to_s]
              end.map { |placement| placement['part'] }
            end,
            sheet_order.flat_map do |index, _used|
              by_sheet.fetch(index, []).sort_by do |placement|
                [-[placement['placed_width'], placement['placed_height']].max,
                 -placement['placed_width'] * placement['placed_height'], placement['part']['id'].to_s]
              end.map { |placement| placement['part'] }
            end
          ]
        end
        part_orders.uniq { |order| order.map { |part| part['id'].to_s } }
                   .product(%i[short_side long_side area])
                   .map { |order, heuristic| { 'parts' => order, 'heuristic' => heuristic } }
      end

      def pack_parts(sorted, settings, heuristic = :short_side)
        sheets = []
        placements = []
        sorted.each do |part|
          candidate = best_candidate(part, sheets, settings, heuristic)
          unless candidate
            sheet = new_sheet(sheets.length + 1, settings)
            sheets << sheet
            candidate = best_candidate(part, [sheet], settings, heuristic)
          end
          raise ParameterError, placement_error(part, settings) unless candidate

          placement = {
            'part' => part, 'sheet' => candidate['sheet']['index'],
            'x' => candidate['sheet']['x'] + candidate['x'],
            'y' => candidate['sheet']['y'] + candidate['y'],
            'rotated' => candidate['rotated'],
            'forced_rotation' => candidate['forced_rotation'],
            'placed_width' => candidate['width'], 'placed_height' => candidate['height']
          }
          placements << placement
          reserve_free_space!(candidate['sheet'], candidate, settings)
        end
        [placements, sheets]
      end

      def packing_result_score(placements, sheets, strategy_index)
        by_sheet = placements.group_by { |placement| placement['sheet'] }
        reusable_area = sheets.sum do |sheet|
          margin = (sheet['width'] - sheet['usable_width']) / 2.0
          # A strip spanning the usable width or height can be cut directly from the stock edge.
          sheet['free_rectangles'].select do |free|
            free['width'] >= sheet['usable_width'] - 0.001 ||
              free['height'] >= sheet['height'] - 2.0 * margin - 0.001
          end.map { |free| free['width'] * free['height'] }.max || 0.0
        end
        compact_area = sheets.sum do |sheet|
          placed = by_sheet.fetch(sheet['index'], [])
          next 0.0 if placed.empty?

          min_x = placed.map { |placement| placement['x'] }.min
          min_y = placed.map { |placement| placement['y'] }.min
          max_x = placed.map { |placement| placement['x'] + placement['placed_width'] }.max
          max_y = placed.map { |placement| placement['y'] + placement['placed_height'] }.max
          (max_x - min_x) * (max_y - min_y)
        end
        fragmentation = sheets.sum { |sheet| sheet['free_rectangles'].length }
        [sheets.length, compact_area.round(6), fragmentation, strategy_index]
      end

      def best_candidate(part, sheets, settings, heuristic = :short_side)
        orientations = orientation_candidates(part, settings)
        gap = settings['part_gap']
        margin = settings['edge_margin']
        candidates = []
        sheets.each do |sheet|
          usable_x1 = sheet['width'] - margin
          usable_y1 = sheet['height'] - margin
          orientations.each do |width, height, rotated, forced_rotation|
            sheet['free_rectangles'].each do |free|
              req_width = free['x'] + free['width'] < usable_x1 - 0.001 ? width + gap : width
              req_height = free['y'] + free['height'] < usable_y1 - 0.001 ? height + gap : height
              next if req_width > free['width'] + 0.001 || req_height > free['height'] + 0.001

              short_fit = [[free['width'] - req_width, free['height'] - req_height].min, 0.0].max
              long_fit = [[free['width'] - req_width, free['height'] - req_height].max, 0.0].max
              candidates << {
                'sheet' => sheet, 'free' => free, 'x' => free['x'], 'y' => free['y'],
                'width' => width, 'height' => height,
                'rotated' => rotated, 'forced_rotation' => forced_rotation,
                'score' => candidate_score(
                  heuristic, short_fit, long_fit,
                  free['width'] * free['height'] - req_width * req_height,
                  sheet['index'], rotated, free
                )
              }
            end
          end
        end
        candidates.min_by { |item| item['score'] }
      end

      def candidate_score(heuristic, short_fit, long_fit, waste, sheet_index, rotated, free)
        fit = case heuristic
              when :long_side then [long_fit, short_fit, waste]
              when :area then [waste, short_fit, long_fit]
              else [short_fit, long_fit, waste]
              end
        fit + [sheet_index, rotated ? 1 : 0, free['y'], free['x']]
      end

      def reserve_free_space!(sheet, candidate, settings)
        gap = settings['part_gap']
        usable_x1 = sheet['width'] - settings['edge_margin']
        usable_y1 = sheet['height'] - settings['edge_margin']
        occupied = {
          'x' => candidate['x'], 'y' => candidate['y'],
          'width' => [candidate['width'] + gap, usable_x1 - candidate['x']].min,
          'height' => [candidate['height'] + gap, usable_y1 - candidate['y']].min
        }
        split = sheet['free_rectangles'].flat_map { |free| split_free_rectangle(free, occupied) }
        sheet['free_rectangles'] = prune_free_rectangles(split)
      end

      def split_free_rectangle(free, occupied)
        fx0 = free['x']; fy0 = free['y']
        fx1 = fx0 + free['width']; fy1 = fy0 + free['height']
        ox0 = occupied['x']; oy0 = occupied['y']
        ox1 = ox0 + occupied['width']; oy1 = oy0 + occupied['height']
        return [free] if ox1 <= fx0 + 0.001 || ox0 >= fx1 - 0.001 ||
                         oy1 <= fy0 + 0.001 || oy0 >= fy1 - 0.001

        rectangles = []
        rectangles << free_rectangle(fx0, fy0, ox0 - fx0, free['height']) if ox0 > fx0 + 0.001
        rectangles << free_rectangle(ox1, fy0, fx1 - ox1, free['height']) if ox1 < fx1 - 0.001
        rectangles << free_rectangle(fx0, fy0, free['width'], oy0 - fy0) if oy0 > fy0 + 0.001
        rectangles << free_rectangle(fx0, oy1, free['width'], fy1 - oy1) if oy1 < fy1 - 0.001
        rectangles
      end

      def free_rectangle(x, y, width, height)
        { 'x' => x, 'y' => y, 'width' => width, 'height' => height }
      end

      def prune_free_rectangles(rectangles)
        rectangles.each_with_index.reject do |rectangle, index|
          rectangles.each_with_index.any? do |other, other_index|
            next false if index == other_index

            rectangle['x'] >= other['x'] - 0.001 &&
              rectangle['y'] >= other['y'] - 0.001 &&
              rectangle['x'] + rectangle['width'] <= other['x'] + other['width'] + 0.001 &&
              rectangle['y'] + rectangle['height'] <= other['y'] + other['height'] + 0.001
          end
        end.map(&:first)
      end

      def orientation_candidates(part, settings)
        width = part['width']
        height = part['height']
        original_fits = orientation_fits_sheet?(width, height, settings)
        rotated_fits = orientation_fits_sheet?(height, width, settings)
        allow_rotation = part.fetch('allow_rotation', settings['allow_rotation'])
        overrides = settings.fetch('part_rotation_overrides', {})
        if overrides.key?(part['id'].to_s)
          return overrides[part['id'].to_s] ? [[height, width, true, false]] : [[width, height, false, false]]
        end
        result = [[width, height, false, false]]
        if width != height && allow_rotation
          result << [height, width, true, !original_fits && rotated_fits]
        elsif width != height && !original_fits && rotated_fits && !part.key?('allow_rotation')
          # The checkbox controls optional optimization. When the current
          # screen orientation cannot physically fit but 90 degrees can, keep
          # the panel manufacturable by applying only this necessary rotation.
          result << [height, width, true, true]
        end
        result
      end

      def orientation_fits_sheet?(width, height, settings)
        width <= settings['sheet_width'] - 2.0 * settings['edge_margin'] + 0.001 &&
          height <= settings['sheet_height'] - 2.0 * settings['edge_margin'] + 0.001
      end

      def placement_error(part, settings)
        usable_width = settings['sheet_width'] - 2.0 * settings['edge_margin']
        usable_height = settings['sheet_height'] - 2.0 * settings['edge_margin']
        name = part['name'].to_s.strip
        label = name.empty? ? part['id'] : "#{part['id']}（#{name}）"
        "板件#{label}净轮廓#{format_dimension(part['width'])}×#{format_dimension(part['height'])}mm" \
          "无法放入#{format_dimension(settings['sheet_width'])}×#{format_dimension(settings['sheet_height'])}mm板材" \
          "（扣除四周#{format_dimension(settings['edge_margin'])}mm后可用#{format_dimension(usable_width)}×#{format_dimension(usable_height)}mm）；" \
          '原方向和90°方向均已检查，请减小留边、增大原料板或检查板件尺寸'
      end

      def new_sheet(index, settings)
        {
          'index' => index,
          'x' => (index - 1) * (settings['sheet_width'] + SHEET_DISPLAY_GAP),
          'y' => 0.0, 'width' => settings['sheet_width'], 'height' => settings['sheet_height'],
          'usable_width' => settings['sheet_width'] - 2.0 * settings['edge_margin'],
          'free_rectangles' => [{
            'x' => settings['edge_margin'], 'y' => settings['edge_margin'],
            'width' => settings['sheet_width'] - 2.0 * settings['edge_margin'],
            'height' => settings['sheet_height'] - 2.0 * settings['edge_margin']
          }]
        }
      end

      def placed_geometry(placement)
        part = placement['part']
        transform = lambda do |point|
          x = point[0] - part['min_x']
          y = point[1] - part['min_y']
          if placement['rotated']
            [placement['x'] + part['height'] - y, placement['y'] + x]
          else
            [placement['x'] + x, placement['y'] + y]
          end
        end
        profile = part['profile'].map { |point| transform.call(point) }
        cuts = part['cuts'].map do |cut|
          cut.merge(
            'points' => cut['points'].map { |point| transform.call(point) },
            'inner_profiles' => Array(cut['inner_profiles']).map do |profile|
              profile.map { |point| transform.call(point) }
            end
          )
        end
        dogbones = part['dogbones'].map do |circle|
          point = transform.call([circle['x'], circle['y']])
          circle.merge('x' => point[0], 'y' => point[1])
        end
        {
          'x' => placement['x'], 'y' => placement['y'],
          'width' => placement['placed_width'], 'height' => placement['placed_height'],
          'profile' => profile,
          'profile_bulges' => part.fetch('profile_bulges', []),
          'profile_dogbone_arc_indices' => part.fetch('profile_dogbone_arc_indices', []),
          'profile_dogbone_count' => part.fetch('profile_dogbone_count', 0),
          'profile_dogbone_radius' => part['profile_dogbone_radius'],
          'dogbone_audit' => part.fetch('dogbone_audit', []),
          'allowance_audit' => part.fetch('allowance_audit', []),
          'allowance_summary' => part.fetch('allowance_summary', {}),
          'mortise_allowance_coverage' => part.fetch('mortise_allowance_coverage', {}),
          'male_tenon_audit' => part.fetch('male_tenon_audit', []),
          'male_tenon_count' => part.fetch('male_tenon_count', 0),
          'cut_merge_audit' => part.fetch('cut_merge_audit', []),
          'curve_smoothing_audit' => part.fetch('curve_smoothing_audit', {}),
          'profile_owned_cut_audit' => part.fetch('profile_owned_cut_audit', []),
          'machining_override' => part.fetch('machining_override', {}),
          'effective_apply_mortise_allowance' => part.fetch('effective_apply_mortise_allowance', true),
          'effective_dogbone' => part.fetch('effective_dogbone', true),
          'profile_audit' => part['profile_audit'],
          'source_audit' => part['source_audit'],
          'expected_profile_dogbones' => part.fetch('expected_profile_dogbones', 0),
          'cuts' => cuts, 'dogbones' => dogbones
        }
      end

      def final_grain_axis(source_axis, rotated)
        axis = source_axis.to_s == 'y' ? 'y' : 'x'
        return axis unless rotated

        axis == 'x' ? 'y' : 'x'
      end

      def point_bounds(points)
        xs = points.map(&:first); ys = points.map(&:last)
        { 'x0' => xs.min, 'x1' => xs.max, 'y0' => ys.min, 'y1' => ys.max }
      end

      def rectangle_points(x, y, width, height)
        [[x, y], [x + width, y], [x + width, y + height], [x, y + height]]
      end

      def polygon_area(points)
        points.each_with_index.sum do |point, index|
          following = points[(index + 1) % points.length]
          point[0] * following[1] - following[0] * point[1]
        end / 2.0
      end

      def production_layers(parts)
        dynamic = parts.flat_map do |part|
          part['cuts'].map { |cut| cut['layer'] }
        end
        (LAYER_COLORS.keys + dynamic).uniq.sort
      end

      def production_legend_entries(sheets, layers, style_overrides = {})
        right_edge = sheets.map { |sheet| sheet['x'] + sheet['width'] }.max || 0.0
        top_edge = sheets.map { |sheet| sheet['y'] + sheet['height'] }.max || 0.0
        x = right_edge + 60.0
        title_y = top_edge
        ordered_layers = legend_layer_order(layers)
        resolved_colors = resolved_layer_colors(ordered_layers, style_overrides)
        ordered_layers.each_with_index.map do |layer, index|
          y = title_y - 20.0 - index * 18.0
          style = style_overrides.fetch(layer, {})
          label = style.fetch('label', production_layer_label(layer))
          color = resolved_colors.fetch(layer)
          { 'layer' => layer, 'color' => color, 'label' => label, 'x' => x, 'y' => y }
        end
      end

      def resolved_layer_colors(layers, style_overrides = {})
        used_depth_colors = {}
        Array(layers).each_with_object({}) do |layer, result|
          custom = style_overrides.fetch(layer, {})['color']
          if custom
            result[layer] = custom
            used_depth_colors[custom] = true if dynamic_depth_layer?(layer)
            next
          end
          unless dynamic_depth_layer?(layer)
            result[layer] = layer_color(layer)
            next
          end

          candidates = DEPTH_LAYER_COLORS.rotate(preferred_depth_color_index(layer))
          color = candidates.find { |candidate| !used_depth_colors[candidate] } || layer_color(layer)
          result[layer] = color
          used_depth_colors[color] = true
        end
      end

      def dynamic_depth_layer?(layer)
        layer.match?(/\A(?:POCKET|TENON_POCKET|HINGE_CUP|BEVEL_45)_D\d+_\d+\z/) ||
          layer.match?(/\A(?:DOVETAIL|DOVETAIL_EDGE)_D\d+_\d+_A\d+_\d+\z/)
      end

      def preferred_depth_color_index(layer)
        return DEPTH_LAYER_COLORS.index(2) if layer == 'POCKET_D9_00'
        return DEPTH_LAYER_COLORS.index(3) if layer == 'POCKET_D12_00'

        checksum = layer.each_byte.with_index.sum { |byte, index| byte * (index + 1) }
        checksum % DEPTH_LAYER_COLORS.length
      end

      def legend_layer_order(layers)
        available = Array(layers).map(&:to_s)
        dynamic_or_fallback = lambda do |prefix|
          dynamic = available.select { |layer| layer.start_with?("#{prefix}_D") }.sort
          dynamic.empty? ? [prefix] : dynamic
        end
        [
          'PROFILE', 'THROUGH_CUT',
          *dynamic_or_fallback.call('POCKET'),
          *dynamic_or_fallback.call('TENON_POCKET'),
          *dynamic_or_fallback.call('HINGE_CUP'),
          *dynamic_or_fallback.call('BEVEL_45'),
          *dynamic_or_fallback.call('DOVETAIL'),
          *dynamic_or_fallback.call('DOVETAIL_EDGE'),
          'LABEL', 'SHEET'
        ].select { |layer| available.include?(layer) }
      end

      def production_layer_label(layer)
        dovetail_match = layer.match(/\A(DOVETAIL|DOVETAIL_EDGE)_D(\d+)_(\d+)_A(\d+)_(\d+)\z/)
        if dovetail_match
          depth = format_dimension("#{dovetail_match[2]}.#{dovetail_match[3]}".to_f)
          angle = format_dimension("#{dovetail_match[4]}.#{dovetail_match[5]}".to_f)
          return "燕尾加工 深#{depth}mm · 角#{angle}°（不加小耳朵）"
        end
        depth_match = layer.match(/\A(POCKET|TENON_POCKET|HINGE_CUP|BEVEL_45)_D(\d+)_(\d+)\z/)
        if depth_match
          depth = format_dimension("#{depth_match[2]}.#{depth_match[3]}".to_f)
          return {
            'POCKET' => "铣槽深#{depth}mm加工",
            'TENON_POCKET' => "暗榫减薄深#{depth}mm加工",
            'HINGE_CUP' => "合页杯孔深#{depth}mm加工",
            'BEVEL_45' => "45°斜切深#{depth}mm加工"
          }.fetch(depth_match[1])
        end
        {
          'PROFILE' => '外轮廓',
          'THROUGH_CUT' => '贯穿加工（狗骨规则独立）',
          'POCKET' => '盲铣槽加工',
          'TENON_POCKET' => '暗榫减薄',
          'HINGE_CUP' => '合页杯孔',
          'BEVEL_45' => '45°免拉手斜切',
          'DOVETAIL' => '燕尾刀加工（不加小耳朵）',
          'DOVETAIL_EDGE' => '燕尾加工（不加小耳朵）',
          'LABEL' => '板件编号与尺寸',
          'SHEET' => '原料板框'
        }.fetch(layer, layer)
      end

      def layer_color(layer)
        # The two most common blind-slot depths must remain distinguishable at
        # production zoom. Users may override either exact layer below, but the
        # safe defaults intentionally use separate primary ACI colors.
        return 2 if layer == 'POCKET_D9_00'
        return 3 if layer == 'POCKET_D12_00'

        prefix = LAYER_COLORS.keys.find { |name| layer == name || layer.start_with?("#{name}_") }
        LAYER_COLORS.fetch(prefix || 'LABEL')
      end

      def normalize_layer_style_overrides(raw_styles)
        return {} unless raw_styles.is_a?(Hash)

        raw_styles.first(100).each_with_object({}) do |(raw_layer, raw_style), result|
          layer = raw_layer.to_s
          next unless layer.match?(/\A[A-Z0-9_.-]{1,64}\z/) && raw_style.is_a?(Hash)

          source = Core.stringify_keys(raw_style)
          style = {}
          if source.key?('color')
            color = Integer(source['color'], exception: false)
            style['color'] = color if color && color.between?(1, 255)
          end
          if source.key?('label')
            label = source['label'].to_s.each_char
                          .reject { |character| character.ord < 32 || character.ord == 127 }
                          .first(48).join.strip
            style['label'] = label unless label.empty?
          end
          result[layer] = style unless style.empty?
        end
      end

      def normalize_layer_visibility(raw_visibility)
        return {} unless raw_visibility.is_a?(Hash)

        raw_visibility.first(100).each_with_object({}) do |(raw_layer, raw_visible), result|
          layer = raw_layer.to_s
          next unless layer.match?(/\A[A-Z0-9_.-]{1,64}\z/)
          # PROFILE is the physical cut boundary. It is never a display label
          # and cannot be disabled by stale or hand-edited workbench state.
          next if layer == 'PROFILE'

          result[layer] = raw_visible == true || raw_visible.to_s == 'true'
        end
      end

      def export_layer_visible?(preview, layer)
        return true if layer.to_s == 'PROFILE'

        visibility = preview['layer_visibility']
        return true unless visibility.is_a?(Hash) && visibility.key?(layer.to_s)

        visibility[layer.to_s] == true
      end

      def utilization(parts, sheets, settings)
        return 0.0 if sheets.empty?
        area = parts.sum { |part| part['width'] * part['height'] }
        sheet_area = sheets.sum { |sheet| sheet['width'] * sheet['height'] }
        (area / sheet_area * 100.0).round(1)
      end

      def thickness_summaries(parts, sheets, settings)
        grouped_parts = parts.group_by do |part|
          stock = stock_thickness(part['board']['thickness'])
          stock.is_a?(Integer) ? stock : nominal_thickness(part['board']['thickness'])
        end
        grouped_sheets = sheets.group_by { |sheet| sheet['nominal_thickness'] }
        grouped_parts.keys.sort.map do |thickness|
          group = grouped_parts.fetch(thickness)
          group_sheets = grouped_sheets.fetch(thickness, [])
          part_area = group.sum { |part| part['width'] * part['height'] }
          sheet_count = group_sheets.length
          sheet_area = group_sheets.sum { |sheet| sheet['width'] * sheet['height'] }
          raw_sheet_area = if group_sheets.empty?
                             size = settings['stock_sheet_sizes'].fetch(stock_sheet_size_key(thickness), {})
                             (size['sheet_width'] || settings['sheet_width']) * (size['sheet_height'] || settings['sheet_height'])
                           else
                             group_sheets.first['width'] * group_sheets.first['height']
                           end
          {
            'thickness' => thickness,
            'nominal_thickness' => thickness,
            'part_count' => group.length,
            'sheet_count' => sheet_count,
            'part_area' => part_area.round(2),
            'utilization' => sheet_count.zero? ? 0.0 : (part_area / sheet_area * 100.0).round(1),
            'area_minimum_sheet_count' => (part_area / raw_sheet_area).ceil
          }
        end
      end

      def format_dimension(value)
        format('%.1f', value.to_f).sub(/\.0\z/, '')
      end

      def format_audit_dimension(value)
        format('%.6f', value.to_f).sub(/0+\z/, '').sub(/\.\z/, '')
      end
    end
  end
end
