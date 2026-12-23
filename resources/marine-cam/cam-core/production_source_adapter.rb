# frozen_string_literal: true

require_relative 'core' unless defined?(OceanBoard::Joinery::Core)
require_relative 'storage' unless defined?(OceanBoard::Joinery::Storage)
require_relative 'geometry' unless defined?(OceanBoard::Joinery::Geometry)
require_relative 'board_profile' unless defined?(OceanBoard::Joinery::BoardProfile)
require_relative 'profile_composer' unless defined?(OceanBoard::Joinery::ProfileComposer)
require 'json'
require 'securerandom'
require 'digest'

module OceanBoard
  module Joinery
    # Normal production reads are read-only. The only write path is the user's
    # explicit "register selected external profiles" action, which persists
    # stable feature UUIDs on those selected definitions before another read.
    #
    # Registered boards keep using their AttributeDictionary parameters and
    # machining features, but their production perimeter is always mapped from
    # the finished SketchUp definition geometry. An explicitly selected legacy
    # board that predates those dictionaries is admitted only when its actual
    # entity geometry is a single, closed, plate-like solid. No production path
    # is allowed to rebuild a perimeter from a theoretical board rectangle.
    module ProductionSourceAdapter
      MACHINING_LOOP_MATCH_TOLERANCE_MM = 0.1
      TRANSFORM_ORTHOGONAL_TOLERANCE = 0.000001
      NEAR_PLANAR_THICKNESS_VARIATION_MM = 0.05

      class ManualMachiningDepthRequired < ParameterError
        attr_reader :candidates

        def initialize(label, candidates)
          @candidates = Array(candidates)
          depths = @candidates.map do |candidate|
            "#{candidate['display_name']}（最大深度小于#{candidate['board_thickness']}mm）"
          end
          super("异形板#{label}有#{@candidates.length}个内轮廓无法从槽底唯一确认深度：" \
                "#{depths.join('、')}；请分别输入真实槽深后再进入生产CAD")
        end
      end

      # A saved machining recipe is never sufficient production evidence by
      # itself.  This error is raised when the current SketchUp solid does not
      # contain one uniquely matching opening or floor for a registered region.
      # Callers must reject the board instead of falling back to stale JSON.
      class MachiningGeometryMismatch < ParameterError; end

      module_function

      def parts(sources)
        Array(sources).each_with_index.map do |source, index|
          part = source.is_a?(Hash) ? duplicate_part(source) : registered_part(source)
          part['id'] = part['stable_id'] || format('P%03d', index + 1)
          part
        end
      end

      def selected_legacy_sources(selection, include_entities = false)
        report = selected_legacy_source_report(selection, include_entities)
        return report['sources'] unless report['sources'].empty?

        details = report['rejected'].first(8).map do |item|
          "#{item['path']}：#{item['reason']}"
        end
        suffix = report['rejected'].length > details.length ? "；另有#{report['rejected'].length - details.length}项" : ''
        raise ParameterError,
              "当前选择中没有可进入生产CAD的独立板件。#{details.join('；')}#{suffix}。" \
              '请把板材做成封闭的组或组件，或修正红字原因后重试。'
      end

      # One selected assembly may contain many nested plate instances. Scan by
      # occurrence path so repeated component definitions keep their physical
      # quantity, while an explicitly selected parent and one of its children
      # are not counted twice. Invalid helpers are reported, but never discard
      # valid plates found in the same selection.
      def normalized_selection_roots(selection)
        selected = Array(selection).uniq { |entity| selection_entity_key(entity) }
        descendants = {}
        selected.each { |entity| collect_selection_descendants(entity, descendants, []) }
        roots = selected.reject { |entity| descendants[selection_entity_key(entity)] }
        roots.empty? ? selected : roots
      end

      def collect_selection_descendants(entity, descendants, stack)
        return unless container_entity?(entity)
        token = entity_definition_token(entity)
        return if stack.include?(token)

        entity_collection(entity_entities(entity)).each do |child|
          next unless container_entity?(child)
          descendants[selection_entity_key(child)] = true
          collect_selection_descendants(child, descendants, stack + [token])
        end
      end

      def production_origin(entity, physical_root = false, root_context: false)
        model = defined?(Sketchup) && Sketchup.respond_to?(:active_model) ? Sketchup.active_model : nil
        context = !root_context && model && model.respond_to?(:active_path) ? Array(model.active_path) : []
        root = context.empty? ? entity : context.first
        if context.empty? && physical_root
          # Model#guid changes after saving; this task's provenance is session-local.
          return { 'id' => "model:session:#{model.object_id}:ungrouped", 'name' => '未分组' }
        end
        { 'id' => occurrence_identity(root, [source_identity(root)['token']])['token'], 'name' => entity_label(root) }
      end

      def selected_legacy_source_report(selection, include_entities = false, root_context: false)
        result = []
        rejected = []
        ignored = []
        covered_entities = {}
        selected = normalized_selection_roots(selection)
        selection_transform = root_context ? Geom::Transformation.new : selection_context_transform
        selected.each do |entity|
          if precomputed_source?(entity)
            result << entity
            next
          end

          next if covered_entities[selection_entity_key(entity)]

          visited_entities = {}
          root_path = [source_identity(entity)['token']]
          root_labels = [entity_path_label(entity)]
          scan_selected(entity, result, rejected, ignored, [], root_path, root_labels,
                        visited_entities, include_entities, selection_transform,
                        production_origin(entity, false, root_context: root_context), [entity], root_context)
          visited_entities.each_key { |object_id| covered_entities[object_id] = true }
        end

        seen_tokens = {}
        result = result.each_with_object([]) do |source, unique|
          token = source.fetch('source_token', source.object_id)
          next if seen_tokens[token]

          seen_tokens[token] = true
          unique << source
        end
        finalize_selection_report!({
          'sources' => result,
          'rejected' => rejected,
          'ignored' => ignored,
          'selected_count' => Array(selection).length,
        })
      end

      # Revalidate only the occurrences chosen from a model-wide inventory.
      # A path must still exist at every level; otherwise a stale browser row
      # must not silently produce a different or smaller CAD job.
      def selected_occurrence_source_report(paths, include_entities = true)
        model = defined?(Sketchup) && Sketchup.respond_to?(:active_model) ? Sketchup.active_model : nil
        raise ParameterError, '当前模型不可读取，请重新读取板厚' unless model && model.respond_to?(:entities)

        result = []
        rejected = []
        ignored = []
        Array(paths).each do |raw_path|
          path = Array(raw_path)
          labels = path.map { |entity| entity_path_label(entity) }
          unless path.any? && entity_collection(model.entities).include?(path.first) &&
                 path.each_cons(2).all? { |parent, child| container_entity?(parent) &&
                   entity_collection(entity_entities(parent)).include?(child) }
            reject_selected(path.last, rejected, labels, '板件实例路径已变化，请重新读取模型板厚',
                            'production_candidate' => true, 'candidate_count' => 1)
            next
          end

          if path.any? { |entity| production_hidden?(entity) }
            reject_selected(path.last, rejected, labels, '板件或祖先已隐藏，请重新读取模型板厚',
                            'production_candidate' => true, 'candidate_count' => 1)
            next
          end

          parent_transform = nil
          path[0...-1].each do |ancestor|
            parent_transform = composed_occurrence_transform(parent_transform, ancestor)
          end
          tokens = path.map { |entity| source_identity(entity)['token'] }
          source_count = result.length
          rejection_count = rejected.length
          ignored_count = ignored.length
          scan_selected(path.last, result, rejected, ignored,
                        path[0...-1].map { |entity| entity_definition_token(entity) },
                        tokens, labels, {}, include_entities, parent_transform,
                        production_origin(path.first, false, root_context: true), path, true)
          expected_token = occurrence_identity(path.last, tokens)['token']
          selected = result[source_count..-1].find { |source| source['source_token'] == expected_token }
          result.slice!(source_count..-1)
          rejected.slice!(rejection_count..-1).each do |item|
            rejected << item if item['path'] == labels.join(' / ')
          end
          ignored.slice!(ignored_count..-1)
          result << selected if selected
          unless selected || rejected.any? { |item| item['path'] == labels.join(' / ') }
            reject_selected(path.last, rejected, labels, '板件无法再按原实例读取，请重新读取模型板厚',
                            'production_candidate' => true, 'candidate_count' => 1)
          end
        end
        finalize_selection_report!('sources' => result, 'rejected' => rejected,
                                   'ignored' => ignored, 'selected_count' => Array(paths).length)
      end

      def registered_part(instance, identity = nil, label = nil, effective_transform = nil)
        board = Storage.read_board(instance.definition)
        stored_thickness = board['thickness']
        board, thickness_audit = reconcile_registered_physical_thickness(
          instance, board, effective_transform
        )
        name = label || instance.name.to_s.strip
        name = instance.definition.name.to_s if name.empty?
        features = Storage.read_features(instance.definition)
        current_profile = registered_finished_profile(instance, board, effective_transform)
        features, boundary_mouth_audit = reconcile_registered_boundary_mouths(features, board, current_profile)
        features, geometry_audit = reconcile_registered_machining_features(
          instance, board, features, current_profile, stored_thickness
        )
        blind_features, blind_audit = detect_registered_new_blind_pockets(
          instance, board, features, stored_thickness
        )
        features = features + blind_features
        detected_features, detection_audit = detect_registered_boundary_mortises(
          instance.definition, board, features, current_profile
        )
        features = features + detected_features
        projection_features, projection_audit = detect_registered_rectangular_tenon_roots(
          instance.definition, board, features, current_profile
        )
        features = features + projection_features
        closed_blind_features, through_features, precomputed_cuts, through_audit = detect_registered_new_through_openings(
          instance, board, features, stored_thickness
        )
        features = features + closed_blind_features
        features = features + through_features
        geometry_audit = geometry_audit.merge(
          'physical_board_snapshot' => thickness_audit,
          'boundary_mouth_reconciliation' => boundary_mouth_audit,
          'new_blind_floor_detection' => blind_audit,
          'manual_boundary_detection' => detection_audit,
          'manual_tenon_projection_detection' => projection_audit,
          'new_through_opening_detection' => through_audit
        )
        dovetail_projection = features.any? { |feature| feature['type'] == 'dovetail_tail' }
        profile = if dovetail_projection
                    base_profile = Storage.read_board_profile(instance.definition)
                    raise ParameterError, '燕尾榫板缺少真实基础轮廓，无法生成成品投影' unless base_profile

                    DxfExporter.outline_profile(board, features, base_profile)
                  else
                    current_profile
                  end
        identity ||= source_identity(instance)
        {
          'name' => name, 'board' => board,
          # The registered board's real local X axis owns its grain direction.
          # Carry it through nesting instead of guessing from world bounds.
          'grain_axis' => 'x',
          'features' => features,
          'pegboard' => Storage.read_pegboard(instance.definition),
          'door' => Storage.read_door(instance.definition),
          'precomputed_profile' => profile, 'precomputed_cuts' => precomputed_cuts,
          'profile_closed' => true,
          'source_kind' => 'registered_board',
          'source_token' => identity['token'], 'source_uuid' => identity['uuid'],
          'stable_id' => identity['stable_id'],
          'copy_family_token' => copy_family_token(instance),
          'source_audit' => {
            'kind' => 'registered_board', 'uuid' => identity['uuid'],
            'profile_source' => dovetail_projection ? 'stored_real_finished_projection' : 'sketchup_definition_face',
            'closed' => true, 'feature_count' => features.length,
            'dovetail_finished_projection_semantics' => dovetail_projection,
            'geometry_reconciliation' => geometry_audit
          }
        }
      end

      # Stored thickness is historical intent only.  When a customer edits a
      # registered solid in SketchUp (for example with Push/Pull), derive the
      # production thickness from the current pair of parallel broad faces.
      # The returned board is an in-memory snapshot; the model dictionary is
      # never written.  Ambiguous or non-plate geometry remains fail-closed.
      def reconcile_registered_physical_thickness(instance, board, effective_transform = nil)
        entities = entity_entities(instance)
        faces = entity_collection(entities).select { |item| face_entity?(item) }
        broad_faces = faces.select { |face| face_aligned_with_axis?(face, 2) }
        scales = entity_axis_scales(instance, effective_transform)
        planes = broad_faces.filter_map do |face|
          begin
            face_plane_coordinate(face, 2, scales[2])
          rescue StandardError
            nil
          end
        end.uniq.sort
        min_plane = planes.first
        max_plane = planes.last
        physical_thickness = if min_plane && max_plane
                               (max_plane - min_plane).round(6)
                             end
        stored_thickness = board['thickness'].to_f
        tolerance = [Geometry::EPSILON_MM, [stored_thickness, physical_thickness].compact.max.to_f * 0.0001].max
        unless physical_thickness && physical_thickness > Geometry::EPSILON_MM
          raise ParameterError, "板件#{entity_label(instance)}没有唯一的真实板厚外侧面"
        end

        snapshot = board.dup
        reconciled = (physical_thickness - stored_thickness).abs > tolerance
        snapshot['thickness'] = physical_thickness
        [snapshot, {
          'state' => 'checked',
          'stored_thickness_mm' => stored_thickness,
          'physical_thickness_mm' => physical_thickness,
          'outer_planes_mm' => [min_plane, max_plane],
          'reconciled' => reconciled,
          'source' => 'current_parallel_broad_faces',
          'read_only' => true
        }]
      end

      # Registered semantics are an index, not the complete machining truth.
      # Native edits and older generators can leave a real intermediate floor
      # in the current solid without a saved face_mortise feature. Scan every
      # intermediate broad-face plane and promote a floor only when exactly
      # one outside surface has material above the same physical region. This
      # recovers edge-open and closed blind pockets from real geometry while a
      # coplanar seam or floating face (both sides equal) remains non-machining.
      def detect_registered_new_blind_pockets(instance, board, features, stored_thickness = nil)
        entities = entity_entities(instance)
        faces = entity_collection(entities).select { |item| face_entity?(item) }
        return [[], { 'state' => 'unavailable', 'reason' => 'no_faces', 'count' => 0 }] if faces.empty?

        scales = entity_axis_scales(instance)
        thin_axis = 2
        plane_axes = registered_plane_axes(instance, board)
        origin = [0.0, 0.0]
        records = machining_face_records(
          faces.select { |face| face_aligned_with_axis?(face, thin_axis) },
          thin_axis, plane_axes, scales, origin,
          stale_surface_plane: stored_thickness,
          machining_tool_diameter: board['cutter_diameter']
        )
        min_plane = records.map { |record| record['plane'] }.min
        max_plane = records.map { |record| record['plane'] }.max
        return [[], { 'state' => 'unavailable', 'reason' => 'invalid_thickness', 'count' => 0 }] unless
          min_plane && max_plane && max_plane - min_plane > Geometry::EPSILON_MM

        bottom = records.select do |record|
          (record['plane'].to_f - min_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        top = records.select do |record|
          (record['plane'].to_f - max_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        intermediate = records.select do |record|
          record['plane'].to_f > min_plane.to_f + Geometry::EPSILON_MM &&
            record['plane'].to_f < max_plane.to_f - Geometry::EPSILON_MM
        end
        known_regions = Array(features).select do |feature|
          feature['type'] == 'face_mortise'
        end.flat_map do |feature|
          registered_feature_regions(feature).map do |region|
            region.merge(
              'surface' => feature['surface'].to_s,
              'depth' => feature['depth'].to_f,
              'machining_mode' => feature['machining_mode'].to_s
            )
          end
        end

        detect_blind_floor_records(
          intermediate, bottom, top, min_plane, max_plane, known_regions,
          plane_axes, scales, origin, entity_label(instance),
          'current_sketchup_unregistered_blind_floor'
        )
      rescue ParameterError => error
        raise MachiningGeometryMismatch,
              "板件#{entity_label(instance)}的真实槽底扫描失败：#{error.message}；已阻止进入生产CAD"
      end

      def detect_blind_floor_records(intermediate, bottom, top, min_plane, max_plane, known_regions,
                                     plane_axes, scales, origin, label, source, frame: nil)
        detected = []
        known_count = 0
        union_known_count = 0
        non_machining_count = 0
        Array(intermediate).each do |record|
          profile = machining_profile(record['points'], label)
          rectangle = machining_rectangle(profile)
          inner_profiles = Array(record['inner_profiles'])
          samples = if inner_profiles.empty? && rectangle
                      registered_rectangle_probe_points(rectangle)
                    else
                      registered_profile_probe_points(profile, inner_profiles)
                    end
          next if samples.empty?

          bottom_material = samples.all? do |point|
            machining_records_cover_point?(bottom, point, plane_axes, scales, origin, frame: frame)
          end
          top_material = samples.all? do |point|
            machining_records_cover_point?(top, point, plane_axes, scales, origin, frame: frame)
          end
          if bottom_material == top_material
            non_machining_count += 1
            next
          end

          surface = bottom_material ? 'top' : 'bottom'
          depth = surface == 'top' ? max_plane.to_f - record['plane'].to_f : record['plane'].to_f - min_plane.to_f
          thickness = max_plane.to_f - min_plane.to_f
          next unless depth > Geometry::EPSILON_MM && depth < thickness - Geometry::EPSILON_MM

          region_points = rectangle ? DxfExporter.rectangle_points(rectangle) : profile
          owned_regions = known_regions.select do |region|
            registered_blind_region_owns_plane?(region, surface, depth)
          end
          exact_owned = owned_regions.any? do |region|
            machining_loop_signatures_or_geometry_match?(region['points'], region_points)
          end
          union_owned = !exact_owned && machining_region_equals_known_union?(region_points, owned_regions)
          if exact_owned || union_owned
            known_count += 1
            union_known_count += 1 if union_owned
            next
          end

          key = [surface, format('%.6f', depth), machining_loop_signature(region_points)].join('|')
          feature = build_blind_pocket_feature(
            surface, profile, rectangle, depth,
            source,
            stable_geometry_uuid(Digest::SHA256.hexdigest("real-blind-floor|#{source}|#{key}")),
            inner_profiles
          )
          feature['geometry_reconciled_from'] = source
          feature['semantic_source'] = 'read_only_intermediate_floor_face'
          detected << feature
          known_regions.concat(registered_feature_regions(feature))
        end

        [detected, {
          'state' => 'checked', 'count' => detected.length,
          'intermediate_floor_count' => intermediate.length,
          'already_owned_floor_count' => known_count,
          'semantic_union_owned_floor_count' => union_known_count,
          'non_machining_intermediate_count' => non_machining_count,
          'rule' => 'real_intermediate_floor_with_exactly_one_open_outside_surface',
          'read_only' => true
        }]
      end

      def registered_blind_region_owns_plane?(region, surface, depth)
        return false if region['machining_mode'].to_s == 'through_cut'
        return false unless region['surface'].to_s == surface.to_s

        (region['depth'].to_f - depth.to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
      end

      def registered_profile_probe_points(profile, holes = [])
        points = Array(profile).map { |point| normalize_xy(point) }
        inner = Array(holes).map { |hole| Array(hole).map { |point| normalize_xy(point) } }
        coordinates = [points] + inner
        xs = merged_machining_coordinates(coordinates.flat_map { |loop| loop.map(&:first) })
        ys = merged_machining_coordinates(coordinates.flat_map { |loop| loop.map(&:last) })
        samples = []
        (0...(xs.length - 1)).each do |xi|
          (0...(ys.length - 1)).each do |yi|
            sample = [(xs[xi] + xs[xi + 1]) / 2.0, (ys[yi] + ys[yi + 1]) / 2.0]
            samples << sample if point_inside_polygon?(sample, points) &&
                                 inner.none? { |hole| point_inside_polygon?(sample, hole) }
          end
        end
        if samples.empty?
          center = [points.sum { |point| point[0] } / points.length.to_f,
                    points.sum { |point| point[1] } / points.length.to_f]
          samples << center if point_inside_polygon?(center, points)
        end
        samples
      end

      # A customer may push/pull a real opening after the board was generated.
      # Such geometry has no saved feature UUID, so older production code saw
      # the finished outline but could not associate one-sided allowance or
      # dogbones with the recess.  Compare the current real outline with the
      # stored expected outline and synthesize strict rectangular open-mortise
      # semantics in memory only. Curves, protrusions, sloped walls and shapes
      # not rooted in one straight expected edge are deliberately rejected.
      def detect_registered_boundary_mortises(definition, board, features, current_profile)
        base_profile = Storage.read_board_profile(definition)
        baseline_source = base_profile ? 'stored_base_profile' : 'nominal_registered_board_rectangle'
        base_profile ||= BoardProfile.rectangle(board)

        expected_profile = BoardProfile.points(ProfileComposer.compose(base_profile, board, features, true))
        detected = detect_rectangular_open_recesses(current_profile, expected_profile, board, features)
        [detected, {
          'state' => 'checked', 'count' => detected.length,
          'baseline_source' => baseline_source,
          'rule' => 'rectangular_recess_rooted_in_one_expected_straight_edge',
          'read_only' => true
        }]
      rescue ParameterError => error
        [[], { 'state' => 'unavailable', 'reason' => 'invalid_expected_profile',
               'message' => error.message, 'count' => 0 }]
      end

      # A registered board can be edited with SketchUp's native Push/Pull tool
      # after all plugin feature attributes were written. Read the two real
      # broad faces and recover only new, full-thickness inner openings. A
      # strict rectangle becomes an in-memory mortise feature so allowance and
      # dogbones use the existing production path; an arbitrary closed contour
      # stays a raw THROUGH_CUT so a handle or decorative opening is never
      # enlarged or misclassified as joinery. Nothing is written to the model.
      def detect_registered_new_through_openings(instance, board, features, stored_thickness = nil)
        entities = entity_entities(instance)
        faces = entity_collection(entities).select { |item| face_entity?(item) }
        return [[], [], { 'state' => 'unavailable', 'reason' => 'no_faces', 'count' => 0 }] if faces.empty?

        scales = entity_axis_scales(instance)
        plane_axes = registered_plane_axes(instance, board)
        machining = detect_legacy_machining_geometry(
          faces, 2, plane_axes, scales, [0.0, 0.0], entity_label(instance), [],
          allow_unresolved: true,
          stale_surface_plane: stored_thickness,
          machining_tool_diameter: board['cutter_diameter']
        )
        unresolved = Array(machining['unresolved_candidates'])
        unless unresolved.empty?
          raise ManualMachiningDepthRequired.new(entity_label(instance), unresolved)
        end
        known_regions = Array(features).select do |feature|
          registered_through_feature?(feature, board)
        end.flat_map { |feature| registered_feature_regions(feature) }
        known_blind_regions = Array(features).reject do |feature|
          registered_through_feature?(feature, board)
        end.flat_map do |feature|
          registered_feature_regions(feature).map do |region|
            region.merge('surface' => feature['surface'].to_s, 'depth' => feature['depth'].to_f)
          end
        end
        detected_blind_features = []
        Array(machining['blind_pockets']).each do |feature|
          regions = registered_feature_regions(feature)
          plane_regions = known_blind_regions.select do |known|
            registered_blind_region_owns_plane?(known, feature['surface'], feature['depth'])
          end
          owned = regions.all? do |candidate|
            plane_regions.any? do |known|
              machining_loop_signatures_or_geometry_match?(known['points'], candidate['points'])
            end || machining_region_equals_known_union?(candidate['points'], plane_regions)
          end
          next if owned

          geometry_key = regions.map { |region| machining_loop_signature(region['points']) }.sort.join('|')
          recovered = feature.merge(
            'uuid' => stable_geometry_uuid(Digest::SHA256.hexdigest(
              "registered-closed-blind|#{feature['surface']}|#{feature['depth']}|#{geometry_key}"
            )),
            'geometry_reconciled_from' => 'current_sketchup_closed_blind_opening',
            'semantic_source' => 'read_only_broad_face_opening_with_unique_floor'
          )
          detected_blind_features << recovered
          known_blind_regions.concat(registered_feature_regions(recovered).map do |region|
            region.merge('surface' => recovered['surface'].to_s, 'depth' => recovered['depth'].to_f)
          end)
        end

        detected_features = []
        raw_cuts = []
        semantic_union_covered = 0
        Array(machining['through_cuts']).each do |cut|
          points = Array(cut['points'])
          next if known_regions.any? do |region|
            machining_loop_signatures_or_geometry_match?(region['points'], points)
          end

          if machining_region_equals_known_union?(points, known_regions)
            semantic_union_covered += 1
            next
          end

          rectangle = machining_rectangle(points)
          if rectangle
            feature = registered_detected_through_feature(rectangle, board)
            detected_features << feature
            known_regions.concat(registered_feature_regions(feature))
          else
            raw_cuts << cut.merge(
              'geometry_reconciled_from' => 'current_sketchup_new_through_opening',
              'semantic_source' => 'read_only_broad_face_loop_comparison'
            )
          end
        end
        [detected_blind_features, detected_features, raw_cuts, {
          'state' => 'checked',
          'count' => detected_blind_features.length + detected_features.length + raw_cuts.length,
          'closed_blind_pocket_count' => detected_blind_features.length,
          'rectangular_mortise_count' => detected_features.length,
          'freeform_through_cut_count' => raw_cuts.length,
          'semantic_union_covered_count' => semantic_union_covered,
          'unresolved_blind_candidate_count' => Array(machining['unresolved_candidates']).length,
          'rule' => 'matching_full_thickness_inner_loops_on_both_broad_faces',
          'read_only' => true
        }]
      rescue ManualMachiningDepthRequired
        raise
      rescue ParameterError => error
        raise MachiningGeometryMismatch,
              "板件#{entity_label(instance)}的当前孔槽扫描失败：#{error.message}；已阻止进入生产CAD"
      end

      def registered_through_feature?(feature, board)
        feature['machining_mode'].to_s == 'through_cut' ||
          feature['joint_type'].to_s == 'open' ||
          feature['depth'].to_f >= board['thickness'].to_f - 0.01
      end

      # One real SketchUp opening can be the physical union of several saved
      # semantic mortise rectangles (for example a cross).  Exact one-to-one
      # loop matching cannot own that geometry and used to emit the real loop
      # as a raw precomputed cut in addition to the compensated semantic union.
      # Compare occupied rectilinear cells so the physical loop is suppressed
      # only when the known through regions describe exactly the same area.
      def machining_region_equals_known_union?(points, known_regions)
        actual = normalized_orthogonal_loop(points)
        return false unless actual

        candidates = Array(known_regions).filter_map do |region|
          normalized_orthogonal_loop(region['points'])
        end.select { |region| machining_regions_overlap_area?(actual, region) }
        return false if candidates.empty?

        xs = merged_machining_coordinates(([actual] + candidates).flat_map { |loop| loop.map(&:first) })
        ys = merged_machining_coordinates(([actual] + candidates).flat_map { |loop| loop.map(&:last) })
        occupied = false
        (0...(xs.length - 1)).each do |xi|
          (0...(ys.length - 1)).each do |yi|
            sample = [(xs[xi] + xs[xi + 1]) / 2.0, (ys[yi] + ys[yi + 1]) / 2.0]
            actual_inside = point_inside_polygon?(sample, actual)
            known_inside = candidates.any? { |region| point_inside_polygon?(sample, region) }
            return false unless actual_inside == known_inside

            occupied ||= actual_inside
          end
        end
        occupied
      end

      def normalized_orthogonal_loop(points)
        values = Geometry.simplify_collinear(Array(points).map { |point| normalize_xy(point) })
        return nil if values.length < 4
        return nil unless values.each_index.all? do |index|
          orthogonal_segment?(values[index], values[(index + 1) % values.length])
        end

        values
      rescue ParameterError
        nil
      end

      def machining_regions_overlap_area?(first, second)
        xs = merged_machining_coordinates((first + second).map(&:first))
        ys = merged_machining_coordinates((first + second).map(&:last))
        (0...(xs.length - 1)).any? do |xi|
          (0...(ys.length - 1)).any? do |yi|
            sample = [(xs[xi] + xs[xi + 1]) / 2.0, (ys[yi] + ys[yi + 1]) / 2.0]
            point_inside_polygon?(sample, first) && point_inside_polygon?(sample, second)
          end
        end
      end

      def merged_machining_coordinates(values)
        values.map(&:to_f).sort.each_with_object([]) do |value, merged|
          if merged.empty? || (value - merged.last).abs > MACHINING_LOOP_MATCH_TOLERANCE_MM
            merged << value
          else
            merged[-1] = (merged.last + value) / 2.0
          end
        end
      end

      def registered_detected_through_feature(rectangle, board)
        key = %w[x0 x1 y0 y1].map { |name| format('%.6f', rectangle[name].to_f) }.join(':')
        hex = Digest::SHA256.hexdigest("detected-inner-through-mortise|#{key}")
        {
          'type' => 'face_mortise',
          'uuid' => stable_geometry_uuid(hex),
          'rectangles' => [rectangle], 'profiles' => [],
          'depth' => board['thickness'].to_f.round(6),
          'joint_type' => 'through', 'machining_mode' => 'through_cut',
          'surface' => 'both_surfaces', 'clearance' => 0.0, 'open_sides' => [],
          'geometry_reconciled_from' => 'current_sketchup_new_through_opening',
          'semantic_source' => 'read_only_broad_face_loop_comparison'
        }
      end

      # A native Push/Pull tenon has no feature UUID. Infer only a strict
      # four-corner projection whose two root corners lie on one straight edge
      # of the stored expected profile and whose tip is outside that profile.
      # This excludes inward recesses, curved/angled decorative shapes, and all
      # tenons already present in the stored feature-composed profile.
      def detect_registered_rectangular_tenon_roots(definition, board, features, current_profile)
        base_profile = Storage.read_board_profile(definition)
        return [[], { 'state' => 'unavailable', 'reason' => 'missing_stored_base_profile', 'count' => 0 }] unless base_profile

        expected = BoardProfile.points(ProfileComposer.compose(base_profile, board, features, true))
        corners = rectangular_projection_root_corners(current_profile, expected)
        existing = Array(features).select { |feature| feature['type'] == 'registered_profile_corner' }
                                  .map { |feature| profile_point_key(feature['corner']) }
        detected = corners.reject { |corner| existing.include?(profile_point_key(corner)) }.map do |corner|
          hex = Digest::SHA256.hexdigest(
            "detected-rectangular-tenon-root|#{profile_point_key(corner)}"
          )
          {
            'type' => 'registered_profile_corner',
            'uuid' => stable_geometry_uuid(hex),
            'corner' => corner.map { |value| value.to_f.round(6) },
            'source' => 'read_only_rectangular_tenon_projection',
            'operation' => 'profile_dogbone',
            'geometry_reconciled_from' => 'current_sketchup_rectangular_projection'
          }
        end
        [detected, {
          'state' => 'checked', 'count' => detected.length,
          'projection_count' => detected.length / 2,
          'rule' => 'rectangular_projection_rooted_in_one_expected_straight_edge',
          'read_only' => true
        }]
      rescue ParameterError => error
        [[], { 'state' => 'unavailable', 'reason' => 'invalid_expected_profile',
               'message' => error.message, 'count' => 0 }]
      end

      def rectangular_projection_root_corners(actual_profile, expected_profile)
        actual = Geometry.simplify_collinear(Array(actual_profile).map { |point| normalize_xy(point) })
        expected = Geometry.simplify_collinear(Array(expected_profile).map { |point| normalize_xy(point) })
        return [] if actual.length < 4 || expected.length < 4

        orientation = polygon_area(actual).negative? ? -1.0 : 1.0
        concave = actual.each_index.map do |index|
          profile_concave_corner?(actual, index, orientation)
        end
        roots = []
        actual.each_index do |index|
          root_start = actual[index]
          tip_start = actual[(index + 1) % actual.length]
          tip_end = actual[(index + 2) % actual.length]
          root_end = actual[(index + 3) % actual.length]
          next unless concave[index] && concave[(index + 3) % actual.length]
          next if concave[(index + 1) % actual.length] || concave[(index + 2) % actual.length]
          next unless orthogonal_segment?(root_start, tip_start) &&
                      orthogonal_segment?(tip_start, tip_end) &&
                      orthogonal_segment?(tip_end, root_end) &&
                      orthogonal_segment?(root_start, root_end)

          first_wall = profile_segment_length(root_start, tip_start)
          second_wall = profile_segment_length(tip_end, root_end)
          tip_width = profile_segment_length(tip_start, tip_end)
          next if first_wall <= Geometry::EPSILON_MM || tip_width <= Geometry::EPSILON_MM
          next if (first_wall - second_wall).abs > MACHINING_LOOP_MATCH_TOLERANCE_MM

          rooted = expected.each_index.any? do |expected_index|
            first = expected[expected_index]
            second = expected[(expected_index + 1) % expected.length]
            orthogonal_segment?(first, second) &&
              point_on_segment?(root_start, first, second) && point_on_segment?(root_end, first, second)
          end
          next unless rooted

          tip_midpoint = [(tip_start[0] + tip_end[0]) / 2.0, (tip_start[1] + tip_end[1]) / 2.0]
          next if point_inside_polygon?(tip_midpoint, expected) ||
                  expected.each_index.any? do |expected_index|
                    point_on_segment?(tip_midpoint, expected[expected_index],
                                      expected[(expected_index + 1) % expected.length])
                  end

          roots << root_start << root_end
        end
        roots.uniq { |corner| profile_point_key(corner) }
      end

      def stable_geometry_uuid(hex)
        [hex[0, 8], hex[8, 4], "4#{hex[13, 3]}", "8#{hex[17, 3]}", hex[20, 12]].join('-')
      end

      def detect_rectangular_open_recesses(actual_profile, expected_profile, board, existing_features = [])
        actual = Geometry.simplify_collinear(Array(actual_profile).map { |point| normalize_xy(point) })
        expected = Geometry.simplify_collinear(Array(expected_profile).map { |point| normalize_xy(point) })
        return [] if actual.length < 4 || expected.length < 4

        existing = Array(existing_features).flat_map { |feature| registered_feature_regions(feature) }
        expected_rectangle = machining_rectangle(expected)
        nominal_rectangle = {
          'x0' => 0.0, 'x1' => board['length'].to_f,
          'y0' => 0.0, 'y1' => board['width'].to_f
        }
        candidates = actual.each_index.filter_map do |index|
          mouth_start = actual[index]
          inner_start = actual[(index + 1) % actual.length]
          inner_end = actual[(index + 2) % actual.length]
          mouth_end = actual[(index + 3) % actual.length]
          open_side = rectangular_recess_open_side(
            mouth_start, inner_start, inner_end, mouth_end, expected
          )
          next unless open_side

          rectangle = rectangle_from_points([mouth_start, inner_start, inner_end, mouth_end])
          # Four points of an unchanged rectangular board also form one
          # orthogonal four-edge sequence. It is the whole panel, not a newly
          # pushed boundary mortise.
          next if (expected_rectangle && rectangles_equivalent?(rectangle, expected_rectangle)) ||
                  rectangles_equivalent?(rectangle, nominal_rectangle)
          next if existing.any? { |region| rectangles_equivalent?(rectangle, rectangle_from_points(region['points'])) }

          [rectangle, open_side]
        end
        seen = {}
        candidates.each_with_object([]) do |(rectangle, open_side), result|
          key = %w[x0 x1 y0 y1].map { |name| format('%.4f', rectangle[name]) }.join(':')
          next if seen[key]

          seen[key] = true
          seed = "detected-open-mortise|#{key}|#{open_side}"
          hex = Digest::SHA256.hexdigest(seed)
          uuid = [hex[0, 8], hex[8, 4], "4#{hex[13, 3]}", "8#{hex[17, 3]}", hex[20, 12]].join('-')
          result << {
            'type' => 'face_mortise', 'uuid' => uuid,
            'rectangles' => [rectangle], 'profiles' => [],
            'depth' => board['thickness'].to_f, 'joint_type' => 'open',
            'machining_mode' => 'through_cut', 'surface' => 'both_surfaces',
            'clearance' => 0.0, 'open_sides' => [open_side],
            'geometry_reconciled_from' => 'current_sketchup_rectangular_boundary_opening',
            'semantic_source' => 'read_only_finished_profile_comparison'
          }
        end
      end

      def rectangular_recess_open_side(a, b, c, d, expected)
        return nil unless orthogonal_segment?(a, b) && orthogonal_segment?(b, c) && orthogonal_segment?(c, d)
        wall_one = profile_segment_length(a, b)
        wall_two = profile_segment_length(c, d)
        bottom = profile_segment_length(b, c)
        return nil if wall_one <= Geometry::EPSILON_MM || bottom <= Geometry::EPSILON_MM
        return nil if (wall_one - wall_two).abs > MACHINING_LOOP_MATCH_TOLERANCE_MM

        mouth_segment = expected.each_index.find do |index|
          first = expected[index]
          second = expected[(index + 1) % expected.length]
          orthogonal_segment?(first, second) && point_on_segment?(a, first, second) && point_on_segment?(d, first, second)
        end
        return nil unless mouth_segment

        inner_midpoint = [(b[0] + c[0]) / 2.0, (b[1] + c[1]) / 2.0]
        return nil unless point_inside_polygon?(inner_midpoint, expected)

        if (a[0] - d[0]).abs <= Geometry::EPSILON_MM &&
           (b[0] - c[0]).abs <= Geometry::EPSILON_MM
          b[0] > a[0] ? 'x0' : 'x1'
        elsif (a[1] - d[1]).abs <= Geometry::EPSILON_MM &&
              (b[1] - c[1]).abs <= Geometry::EPSILON_MM
          b[1] > a[1] ? 'y0' : 'y1'
        end
      end

      def point_on_segment?(point, first, second)
        segment_cross(first, second, point).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM &&
          point[0] >= [first[0], second[0]].min - MACHINING_LOOP_MATCH_TOLERANCE_MM &&
          point[0] <= [first[0], second[0]].max + MACHINING_LOOP_MATCH_TOLERANCE_MM &&
          point[1] >= [first[1], second[1]].min - MACHINING_LOOP_MATCH_TOLERANCE_MM &&
          point[1] <= [first[1], second[1]].max + MACHINING_LOOP_MATCH_TOLERANCE_MM
      end

      def point_inside_polygon?(point, polygon)
        inside = false
        polygon.each_index do |index|
          first = polygon[index]
          second = polygon[(index + 1) % polygon.length]
          crosses = (first[1] > point[1]) != (second[1] > point[1])
          next unless crosses

          x_intersection = (second[0] - first[0]) * (point[1] - first[1]) /
            (second[1] - first[1]).to_f + first[0]
          inside = !inside if point[0] < x_intersection
        end
        inside
      end

      def rectangle_from_points(points)
        values = Array(points).map { |point| normalize_xy(point) }
        xs = values.map(&:first)
        ys = values.map(&:last)
        { 'x0' => xs.min, 'x1' => xs.max, 'y0' => ys.min, 'y1' => ys.max }
      end

      def rectangles_equivalent?(first, second)
        %w[x0 x1 y0 y1].all? do |key|
          (first[key].to_f - second[key].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
        end
      end

      def normalize_xy(point)
        [point[0].to_f.round(6), point[1].to_f.round(6)]
      end

      # Registered boards retain stable design intent in their attribute
      # dictionary, but customers can subsequently edit the real SketchUp
      # solid. Production must not keep exporting a stale grouped blind-pocket
      # feature after one of its regions has become a true opening. Reconcile
      # each stored face-mortise region against the current definition geometry
      # in memory only. This never writes attributes or edits the model.
      def reconcile_registered_machining_features(instance, board, features, current_profile = nil,
                                                   stored_thickness = nil)
        stored = Array(features)
        return [stored, { 'state' => 'not_applicable', 'checked_regions' => 0 }] unless stored.any? do |feature|
          feature['type'] == 'face_mortise'
        end

        entities = entity_entities(instance)
        faces = entity_collection(entities).select { |item| face_entity?(item) }
        if faces.empty?
          raise MachiningGeometryMismatch,
                "板件#{entity_label(instance)}有登记卯位，但当前实体没有可扫描板面；已阻止进入生产CAD"
        end

        scales = entity_axis_scales(instance)
        thin_axis = 2
        plane_axes = registered_plane_axes(instance, board)
        broad_face = faces.select { |face| face_aligned_with_axis?(face, thin_axis) }
                          .max_by { |face| face_area(face) }
        unless broad_face
          raise MachiningGeometryMismatch,
                "板件#{entity_label(instance)}有登记卯位，但当前实体没有唯一宽板面；已阻止进入生产CAD"
        end

        # Stored features on a registered board are expressed in the
        # definition's local X/Y coordinate system.  The real finished profile
        # may extend beyond the nominal board origin after tenons or other edge
        # machining are added.  Re-basing current geometry to the finished
        # profile's minimum corner would therefore translate every opening
        # (for example by the tenon extension) and make a real through opening
        # look unrelated to its stored mortise region.  Keep both sides of the
        # reconciliation in definition-local coordinates instead.
        origin = [0.0, 0.0]
        machining = detect_legacy_machining_geometry(
          faces, thin_axis, plane_axes, scales, origin, entity_label(instance), [],
          allow_unresolved: true,
          stale_surface_plane: stored_thickness,
          machining_tool_diameter: board['cutter_diameter']
        )
        machining_records = machining_face_records(
          faces.select { |face| face_aligned_with_axis?(face, thin_axis) },
          thin_axis, plane_axes, scales, origin,
          stale_surface_plane: stored_thickness,
          machining_tool_diameter: board['cutter_diameter']
        )
        min_plane = machining_records.map { |record| record['plane'] }.min
        max_plane = machining_records.map { |record| record['plane'] }.max
        through_profiles = Array(machining['through_cuts']).map { |cut| cut['points'] }
        blind_regions = Array(machining['blind_pockets']).flat_map do |feature|
          registered_feature_regions(feature).map do |region|
            region.merge('depth' => feature['depth'].to_f, 'surface' => feature['surface'])
          end
        end
        registered_regions = stored.select do |feature|
          feature['type'] == 'face_mortise'
        end.flat_map { |feature| registered_feature_regions(feature) }
        grouped_through_profiles = through_profiles.select do |profile|
          machining_region_equals_known_union?(profile, registered_regions)
        end

        checked = 0
        promoted = 0
        promoted_boundary = 0
        verified_grouped_through = 0
        corrected_depth = 0
        corrected_boundary_blind = 0
        split_features = 0
        unverified = 0
        verified = 0
        stale_dropped = 0
        unverified_details = []
        reconciled = stored.flat_map do |feature|
          next [feature] unless feature['type'] == 'face_mortise'

          regions = registered_feature_regions(feature)
          next [feature] if regions.empty?

          decisions = regions.map do |region|
            checked += 1
            through = through_profiles.find do |profile|
              machining_loop_signatures_or_geometry_match?(region['points'], profile)
            end
            grouped_through = if through
                                nil
                              else
                                registered_region_unique_union_profile(region, grouped_through_profiles)
                              end
            if through || grouped_through
              verified += 1
              verified_grouped_through += 1 if grouped_through
              { 'mode' => 'through_cut', 'depth' => board['thickness'].to_f, 'region' => region,
                'grouped_union_verified' => !grouped_through.nil? }
            else
              geometry_matches = blind_regions.select do |candidate|
                machining_loop_signatures_or_geometry_match?(region['points'], candidate['points'])
              end
              blind = geometry_matches.find do |candidate|
                feature['surface'].to_s.empty? || candidate['surface'].to_s.empty? ||
                  feature['surface'].to_s == candidate['surface'].to_s
              end
              # Older registered boards can retain the opposite face label
              # after their definition-local X/Y axes were transposed. Never
              # guess between two physical floors: accept a differing face
              # label only when the current solid contains exactly one floor
              # with this exact machining region.
              blind ||= geometry_matches.first if geometry_matches.length == 1
              if blind
                verified += 1
                { 'mode' => 'blind_pocket', 'depth' => blind['depth'].to_f,
                  'surface' => blind['surface'], 'region' => region }
              elsif (boundary_blind = registered_boundary_region_blind_floor(
                region, board, machining_records, min_plane, max_plane,
                plane_axes, scales, origin
              ))
                verified += 1
                corrected_boundary_blind += 1
                { 'mode' => 'blind_pocket', 'depth' => boundary_blind['depth'],
                  'surface' => boundary_blind['surface'], 'region' => region,
                  'boundary_floor_verified' => true }
              elsif registered_boundary_region_through?(
                region, board, machining_records, min_plane, max_plane,
                plane_axes, scales, origin
              ) || registered_boundary_region_profile_opening?(region, feature, current_profile)
                verified += 1
                promoted_boundary += 1
                { 'mode' => 'through_cut', 'depth' => board['thickness'].to_f, 'region' => region,
                  'boundary_verified' => true }
              else
                # A changed customer drawing can leave the old rectangle
                # slightly offset while the current solid contains one real
                # through opening or pocket in that area.  Bounding-box
                # overlap alone used to reject these valid boards.  Reconcile
                # it only when the physical candidate is one-to-one with the
                # stored region; a shared candidate or multiple candidates
                # remains an ambiguity and is still fail-closed.
                nearby_candidates = current_region_reconciliation_candidates(
                  region, through_profiles, blind_regions, machining_records, face_area(broad_face)
                )
                unique_nearby = nearby_candidates.group_by do |candidate|
                  [candidate['mode'], machining_loop_signature(candidate['points'])]
                end.values.map(&:first)
                candidate_owners = unique_nearby.flat_map do |candidate|
                  registered_regions.select do |other_region|
                    machining_loop_bounds_overlap?(other_region['points'], candidate['points'])
                  end
                end.uniq
                same_machining_mode = unique_nearby.length == 1 &&
                  unique_nearby.first['mode'].to_s == feature['machining_mode'].to_s
                safe_mode_transition = unique_nearby.length == 1 &&
                  %w[through_cut blind_pocket].include?(unique_nearby.first['mode'].to_s) &&
                  !current_region_has_intermediate_floor?(
                    region, machining_records, min_plane, max_plane, face_area(broad_face)
                  )
                if unique_nearby.length == 1 && candidate_owners.length == 1 &&
                   (same_machining_mode || safe_mode_transition)
                  stale_dropped += 1
                  {
                    'mode' => feature['machining_mode'], 'depth' => feature['depth'].to_f,
                    'region' => region, 'stale' => true,
                    'stale_replaced_by_current_geometry' => true
                  }
                elsif unique_nearby.empty?
                  # A customer may have erased the old registered slot. The
                  # attribute record is stale; current geometry detectors run
                  # after reconciliation and own any new physical feature.
                  stale_dropped += 1
                  { 'mode' => feature['machining_mode'], 'depth' => feature['depth'].to_f,
                    'region' => region, 'stale' => true }
                else
                  # A current opening/floor is present but does not uniquely
                  # match the old region (for example a partial redraw). Keep
                  # the fail-closed production guard for that ambiguity.
                  unverified += 1
                  unverified_details << {
                    'feature_uuid' => feature['uuid'].to_s,
                    'pair_uuid' => feature['pair_uuid'].to_s,
                    'point' => Array(region['points']).first
                  }
                  { 'mode' => feature['machining_mode'], 'depth' => feature['depth'].to_f,
                    'region' => region, 'unverified' => true }
                end
              end
            end
          end

          kept_decisions = decisions.reject { |decision| decision['stale'] == true }
          next [] if kept_decisions.empty?

          changed = kept_decisions.length != decisions.length || kept_decisions.any? do |decision|
            decision['mode'].to_s != feature['machining_mode'].to_s ||
              (!decision['surface'].to_s.empty? && decision['surface'].to_s != feature['surface'].to_s) ||
              (decision['depth'].to_f - feature['depth'].to_f).abs > Geometry::EPSILON_MM
          end
          next [feature] unless changed

          split_features += 1 if kept_decisions.length > 1
          kept_decisions.map do |decision|
            promoted += 1 if decision['mode'] == 'through_cut' && feature['depth'].to_f < board['thickness'].to_f - 0.01
            corrected_depth += 1 if decision['mode'] == 'blind_pocket' &&
                                      (decision['depth'].to_f - feature['depth'].to_f).abs > Geometry::EPSILON_MM
            registered_reconciled_feature(feature, decision, board)
          end
        end

        unless unverified_details.empty?
          details = unverified_details.first(6).map do |item|
            point = item['point'] || [0.0, 0.0]
            token = item['feature_uuid'].empty? ? '无UUID' : item['feature_uuid']
            "#{token}@#{format_profile_point(point)}"
          end
          suffix = unverified_details.length > details.length ? "；另有#{unverified_details.length - details.length}个" : ''
          raise MachiningGeometryMismatch,
                "板件#{entity_label(instance)}有#{unverified_details.length}个登记卯位未在当前实体找到唯一缺口或槽底：" \
                "#{details.join('、')}#{suffix}；已阻止进入生产CAD，请先修复模型实体"
        end

        [reconciled, {
          'state' => 'checked', 'checked_regions' => checked,
          'verified_regions' => verified,
          'promoted_through_regions' => promoted,
          'promoted_boundary_through_regions' => promoted_boundary,
          'verified_grouped_through_regions' => verified_grouped_through,
          'verified_grouped_through_profiles' => grouped_through_profiles.length,
          'corrected_blind_depth_regions' => corrected_depth,
          'corrected_boundary_blind_regions' => corrected_boundary_blind,
          'split_grouped_features' => split_features,
          'stale_regions_dropped' => stale_dropped,
          'unverified_regions' => unverified,
          'semantic_plane_axes' => plane_axes,
          'unresolved_geometry_candidates' => Array(machining['unresolved_candidates']).length
        }]
      rescue MachiningGeometryMismatch
        raise
      rescue ManualMachiningDepthRequired => error
        [stored, {
          'state' => 'unavailable', 'reason' => 'ambiguous_current_geometry',
          'checked_regions' => 0, 'candidate_count' => error.candidates.length
        }]
      rescue ParameterError => error
        [stored, {
          'state' => 'unavailable', 'reason' => 'invalid_current_geometry',
          'checked_regions' => 0, 'message' => error.message
        }]
      end

      # Return only current physical machining candidates that overlap a
      # stored region.  Candidates are intentionally limited to confirmed
      # through profiles and detected blind-pocket regions. A smaller
      # intermediate face is also retained as an ambiguity signal (it may be
      # a real floor), while full-size panel faces are ignored.
      def current_region_reconciliation_candidates(region, through_profiles, blind_regions, machining_records,
                                                   broad_face_area)
        candidates = Array(through_profiles).filter_map do |profile|
          next unless machining_loop_bounds_overlap?(region['points'], profile)

          { 'mode' => 'through_cut', 'points' => profile }
        end
        candidates.concat(Array(blind_regions).filter_map do |candidate|
          points = candidate['points']
          next unless machining_loop_bounds_overlap?(region['points'], points)

          { 'mode' => 'blind_pocket', 'points' => points }
        end)
        candidates.concat(Array(machining_records).filter_map do |candidate|
          points = candidate['points']
          next unless machining_loop_bounds_overlap?(region['points'], points)
          next unless polygon_area(points).abs < broad_face_area.to_f * 0.99

          { 'mode' => 'current_surface', 'points' => points }
        end)
        candidates
      end

      def current_region_has_intermediate_floor?(region, machining_records, min_plane, max_plane, broad_face_area)
        return false unless min_plane && max_plane

        Array(machining_records).any? do |record|
          plane = record['plane'].to_f
          plane > min_plane.to_f + Geometry::EPSILON_MM &&
            plane < max_plane.to_f - Geometry::EPSILON_MM &&
            polygon_area(record['points']).abs < broad_face_area.to_f * 0.99 &&
            machining_loop_bounds_overlap?(region['points'], record['points'])
        end
      end

      # Several registered rectangles may describe one physical opening (a
      # cross is the common case). The profile list supplied here has already
      # passed exact occupied-area equality against the complete registered
      # region set. A region can therefore be assigned only when it overlaps
      # exactly one such real profile; ambiguity remains a production error.
      def registered_region_unique_union_profile(region, grouped_profiles)
        region_loop = normalized_orthogonal_loop(region['points'])
        return nil unless region_loop

        matches = Array(grouped_profiles).select do |profile|
          profile_loop = normalized_orthogonal_loop(profile)
          profile_loop && machining_regions_overlap_area?(region_loop, profile_loop)
        end
        matches.length == 1 ? matches.first : nil
      end

      # A saved blind mortise can later become a real through slot by native
      # SketchUp editing. Closed inner holes are reconciled by through_cuts
      # above; an opening that reaches the panel perimeter belongs to the two
      # broad-face outer loops instead, so it has no closed loop to match.
      #
      # Promote that stale semantic only when all three physical invariants are
      # true: the registered rectangle touches a nominal panel boundary, its
      # interior is absent from both outside broad faces, and no intermediate
      # horizontal face supplies a pocket floor. Any partial, one-sided or
      # unverifiable opening therefore keeps its saved machining type.
      def registered_boundary_region_through?(region, board, records, min_plane, max_plane,
                                               plane_axes, scales, origin)
        return false unless region['kind'] == 'rectangle'
        return false unless min_plane && max_plane && max_plane - min_plane > Geometry::EPSILON_MM

        rectangle = region['value']
        return false unless registered_rectangle_touches_board_boundary?(rectangle, board)

        samples = registered_rectangle_probe_points(rectangle)
        bottom = Array(records).select do |record|
          (record['plane'].to_f - min_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        top = Array(records).select do |record|
          (record['plane'].to_f - max_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        return false if bottom.empty? || top.empty?
        return false if samples.any? do |point|
          machining_records_cover_point?(bottom, point, plane_axes, scales, origin)
        end
        return false if samples.any? do |point|
          machining_records_cover_point?(top, point, plane_axes, scales, origin)
        end

        floors = Array(records).select do |record|
          record['plane'].to_f > min_plane.to_f + Geometry::EPSILON_MM &&
            record['plane'].to_f < max_plane.to_f - Geometry::EPSILON_MM
        end
        return false if samples.any? do |point|
          machining_records_cover_point?(floors, point, plane_axes, scales, origin)
        end

        true
      end

      # A blind pocket which opens at the board edge has no inner loop on the
      # outside face, so the ordinary closed-loop pocket detector cannot own
      # it. Verify it from the solid instead: exactly one outside face must
      # contain material over the registered region and exactly one
      # intermediate plane must cover the whole region as its physical floor.
      # Any second floor or partial coverage remains unverified.
      def registered_boundary_region_blind_floor(region, board, records, min_plane, max_plane,
                                                  plane_axes, scales, origin)
        return nil unless region['kind'] == 'rectangle'
        return nil unless min_plane && max_plane && max_plane - min_plane > Geometry::EPSILON_MM

        rectangle = region['value']
        return nil unless registered_rectangle_touches_board_boundary?(rectangle, board)

        samples = registered_rectangle_probe_points(rectangle)
        bottom = Array(records).select do |record|
          (record['plane'].to_f - min_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        top = Array(records).select do |record|
          (record['plane'].to_f - max_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        return nil if bottom.empty? || top.empty?

        bottom_material = samples.all? do |point|
          machining_records_cover_point?(bottom, point, plane_axes, scales, origin)
        end
        top_material = samples.all? do |point|
          machining_records_cover_point?(top, point, plane_axes, scales, origin)
        end
        return nil if bottom_material == top_material

        intermediate = Array(records).select do |record|
          record['plane'].to_f > min_plane.to_f + Geometry::EPSILON_MM &&
            record['plane'].to_f < max_plane.to_f - Geometry::EPSILON_MM
        end
        floor_planes = intermediate.group_by { |record| record['plane'].to_f.round(6) }.select do |_plane, plane_records|
          samples.all? do |point|
            machining_records_cover_point?(plane_records, point, plane_axes, scales, origin)
          end
        end.keys
        return nil unless floor_planes.length == 1

        floor = floor_planes.first.to_f
        surface = bottom_material ? 'top' : 'bottom'
        depth = surface == 'top' ? max_plane.to_f - floor : floor - min_plane.to_f
        thickness = max_plane.to_f - min_plane.to_f
        return nil unless depth > Geometry::EPSILON_MM && depth < thickness - Geometry::EPSILON_MM

        { 'surface' => surface, 'depth' => depth.round(6) }
      end

      def registered_rectangle_touches_board_boundary?(rectangle, board)
        tolerance = MACHINING_LOOP_MATCH_TOLERANCE_MM
        length = board['length'].to_f
        width = board['width'].to_f
        (rectangle['x0'].to_f - 0.0).abs <= tolerance ||
          (rectangle['x1'].to_f - length).abs <= tolerance ||
          (rectangle['y0'].to_f - 0.0).abs <= tolerance ||
          (rectangle['y1'].to_f - width).abs <= tolerance
      end

      def registered_rectangle_probe_points(rectangle)
        x0 = rectangle['x0'].to_f
        x1 = rectangle['x1'].to_f
        y0 = rectangle['y0'].to_f
        y1 = rectangle['y1'].to_f
        [0.25, 0.5, 0.75].product([0.25, 0.5, 0.75]).map do |x_ratio, y_ratio|
          [x0 + (x1 - x0) * x_ratio, y0 + (y1 - y0) * y_ratio]
        end
      end

      # An edge-open through mortise is part of the two broad-face outer loops,
      # not an inner loop.  Verify it directly against the current finished
      # profile: at least one side must be declared open by the read-only mouth
      # reconciliation, and every remaining rectangle side must be present as
      # one continuous profile segment.  A flat, uncut board therefore cannot
      # satisfy a stale saved mortise recipe.
      def registered_boundary_region_profile_opening?(region, feature, current_profile)
        return false unless region['kind'] == 'rectangle'
        return false if Array(current_profile).length < 4

        rectangle = Geometry.normalize_rectangle(region['value'])
        open_sides = Array(feature['open_sides']).map(&:to_s).uniq
        return false if open_sides.empty?

        (%w[x0 x1 y0 y1] - open_sides).all? do |side|
          first, second = registered_rectangle_side_segment(rectangle, side)
          registered_profile_covers_segment?(current_profile, first, second)
        end
      rescue ParameterError
        false
      end

      def registered_rectangle_side_segment(rectangle, side)
        case side
        when 'x0' then [[rectangle['x0'], rectangle['y0']], [rectangle['x0'], rectangle['y1']]]
        when 'x1' then [[rectangle['x1'], rectangle['y0']], [rectangle['x1'], rectangle['y1']]]
        when 'y0' then [[rectangle['x0'], rectangle['y0']], [rectangle['x1'], rectangle['y0']]]
        when 'y1' then [[rectangle['x0'], rectangle['y1']], [rectangle['x1'], rectangle['y1']]]
        else raise ParameterError, "未知矩形边#{side}"
        end
      end

      def registered_profile_covers_segment?(profile, first, second)
        horizontal = nearly_same_coordinate?(first[1], second[1])
        vertical = nearly_same_coordinate?(first[0], second[0])
        return false unless horizontal || vertical

        fixed = horizontal ? first[1].to_f : first[0].to_f
        target_low, target_high = if horizontal
                                    [first[0].to_f, second[0].to_f].minmax
                                  else
                                    [first[1].to_f, second[1].to_f].minmax
                                  end
        intervals = Array(profile).each_with_index.filter_map do |start_point, index|
          end_point = profile[(index + 1) % profile.length]
          if horizontal
            next unless nearly_same_coordinate?(start_point[1], fixed) &&
                        nearly_same_coordinate?(end_point[1], fixed)
            [start_point[0].to_f, end_point[0].to_f].minmax
          else
            next unless nearly_same_coordinate?(start_point[0], fixed) &&
                        nearly_same_coordinate?(end_point[0], fixed)
            [start_point[1].to_f, end_point[1].to_f].minmax
          end
        end
        component = registered_interval_component(intervals, target_low)
        component && component[0] <= target_low + Geometry::EPSILON_MM &&
          component[1] >= target_high - Geometry::EPSILON_MM
      end

      def machining_records_cover_point?(records, point, plane_axes, scales, origin, frame: nil)
        Array(records).any? do |record|
          next false unless point_inside_polygon?(point, record['points'])

          holes = face_loops(record['face']).reject do |loop|
            same_loop?(loop, record['face'].outer_loop)
          end
          holes.none? do |loop|
            projected = normalize_loop(project_loop(loop, plane_axes, scales, frame: frame), origin)
            point_inside_polygon?(point, projected)
          end
        end
      end

      def registered_feature_regions(feature)
        rectangles = Array(feature['rectangles']).map do |rectangle|
          {
            'kind' => 'rectangle', 'value' => rectangle,
            'points' => [
              [rectangle['x0'].to_f, rectangle['y0'].to_f],
              [rectangle['x1'].to_f, rectangle['y0'].to_f],
              [rectangle['x1'].to_f, rectangle['y1'].to_f],
              [rectangle['x0'].to_f, rectangle['y1'].to_f]
            ]
          }
        end
        profiles = Array(feature['profiles']).map do |profile|
          { 'kind' => 'profile', 'value' => profile, 'points' => profile }
        end
        rectangles + profiles
      end

      def registered_reconciled_feature(feature, decision, board)
        copy = JSON.parse(JSON.generate(feature))
        region = decision['region']
        copy['rectangles'] = region['kind'] == 'rectangle' ? [region['value']] : []
        copy['profiles'] = region['kind'] == 'profile' ? [region['value']] : []
        copy['depth'] = decision['depth'].to_f.round(6)
        copy['machining_mode'] = decision['mode']
        copy['surface'] = decision['surface'] unless decision['surface'].to_s.empty?
        copy['uuid'] = registered_reconciled_region_uuid(feature, region['points'])
        if decision['mode'] == 'through_cut'
          copy['depth'] = board['thickness'].to_f.round(6)
          copy['geometry_reconciled_from'] = 'current_sketchup_through_opening'
        elsif !decision['unverified']
          # `open` is the legacy through-mortise semantic and DxfExporter
          # intentionally treats it as THROUGH_CUT. Once the current solid
          # uniquely verifies a physical floor, keep that stale label from
          # overriding the reconciled blind machining mode.
          copy['joint_type'] = 'half_hidden' if copy['joint_type'].to_s == 'open'
          copy['geometry_reconciled_from'] = 'current_sketchup_blind_floor'
        end
        copy
      end

      def registered_reconciled_region_uuid(feature, points)
        seed = [feature['uuid'], feature['pair_uuid'], machining_loop_signature(points)].join('|')
        hex = Digest::SHA256.hexdigest(seed)
        [hex[0, 8], hex[8, 4], "4#{hex[13, 3]}", "8#{hex[17, 3]}", hex[20, 12]].join('-')
      end

      # Older saved features can retain a nominal panel-edge coordinate after
      # the real finished panel edge was trimmed. Keep the slot root and span
      # authoritative, and recover only a shorter physical mouth reached by a
      # continuous collinear run in the current finished profile. Every
      # declared open side must resolve independently; otherwise the original
      # feature remains untouched and the downstream topology guard still
      # rejects it.
      def reconcile_registered_boundary_mouths(features, board, current_profile)
        bounds = Geometry.trimmed_board_bounds(board, features)
        corrected_regions = 0
        split_features = 0
        unresolved_regions = 0
        result = Array(features).flat_map do |feature|
          next [feature] unless feature['type'] == 'face_mortise' && registered_through_feature?(feature, board)

          regions = registered_feature_regions(feature)
          next [feature] if regions.empty? || regions.any? { |region| region['kind'] != 'rectangle' }

          decisions = regions.map do |region|
            source = Geometry.normalize_rectangle(region['value'])
            declared_open_sides = Array(feature['open_sides']).map(&:to_s).uniq
            invalid_open_sides = declared_open_sides - %w[x0 x1 y0 y1]
            raise ParameterError, '登记卯位声明了无效的开放边方向' unless invalid_open_sides.empty?
            # A saved marker may belong to a local finished edge that is no
            # longer a global min/max after a neighbouring tenon was added.
            # Prefer its explicit edge ownership; infer from nominal bounds
            # only for older records that never stored that ownership.
            open_sides = declared_open_sides.empty? ? Geometry.boundary_sides(source, bounds) : declared_open_sides
            next { 'region' => region, 'source' => source, 'open_sides' => [], 'changed' => false } if open_sides.empty?

            adjusted = source.dup
            resolved = open_sides.all? do |side|
              mouth = registered_profile_mouth_coordinate(current_profile, adjusted, side)
              if mouth.nil?
                false
              else
                adjusted[side] = mouth
                true
              end
            end
            unless resolved
              unresolved_regions += 1
              next { 'region' => region, 'source' => source, 'open_sides' => open_sides, 'changed' => false }
            end

            changed = %w[x0 x1 y0 y1].any? do |key|
              (adjusted[key].to_f - source[key].to_f).abs > Geometry::EPSILON_MM
            end
            corrected_regions += 1 if changed
            { 'region' => region, 'source' => adjusted, 'open_sides' => open_sides, 'changed' => changed }
          end
          next [feature] unless decisions.any? { |decision| decision['changed'] }

          split_features += 1 if decisions.length > 1
          decisions.map do |decision|
            copy = JSON.parse(JSON.generate(feature))
            copy['rectangles'] = [decision['source']]
            copy['profiles'] = []
            copy['uuid'] = registered_reconciled_region_uuid(feature, decision['region']['points'])
            if decision['changed']
              copy['open_sides'] = decision['open_sides']
              copy['geometry_reconciled_from'] = 'current_sketchup_boundary_mouth'
            end
            copy
          end
        end
        [result, {
          'state' => 'checked', 'corrected_regions' => corrected_regions,
          'split_grouped_features' => split_features,
          'unresolved_regions' => unresolved_regions,
          'rule' => 'continuous_finished_profile_wall_can_only_shorten_saved_mouth',
          'read_only' => true
        }]
      end

      def registered_profile_mouth_coordinate(profile, rectangle, side)
        horizontal = side.start_with?('x')
        direction = %w[x1 y1].include?(side) ? 1.0 : -1.0
        root = case side
               when 'x0' then rectangle['x1'].to_f
               when 'x1' then rectangle['x0'].to_f
               when 'y0' then rectangle['y1'].to_f
               else rectangle['y0'].to_f
               end
        saved_mouth = rectangle[side].to_f
        line_coordinates = if horizontal
                             [rectangle['y0'].to_f, rectangle['y1'].to_f]
                           else
                             [rectangle['x0'].to_f, rectangle['x1'].to_f]
                           end
        candidates = line_coordinates.filter_map do |line_coordinate|
          intervals = Array(profile).each_with_index.filter_map do |start_point, index|
            end_point = profile[(index + 1) % profile.length]
            if horizontal
              next unless nearly_same_coordinate?(start_point[1], line_coordinate) &&
                          nearly_same_coordinate?(end_point[1], line_coordinate)
              low, high = [start_point[0].to_f, end_point[0].to_f].minmax
            else
              next unless nearly_same_coordinate?(start_point[0], line_coordinate) &&
                          nearly_same_coordinate?(end_point[0], line_coordinate)
              low, high = [start_point[1].to_f, end_point[1].to_f].minmax
            end
            next unless high - low > Geometry::EPSILON_MM

            [low, high]
          end
          component = registered_interval_component(intervals, root)
          next unless component

          candidate = direction.positive? ? component[1] : component[0]
          next unless (candidate - root) * direction > Geometry::EPSILON_MM
          # A legacy record may be a few hundredths of a millimetre inside
          # the current edge after SketchUp round-trips.  Permit that bounded
          # extension, while still refusing to guess across a materially
          # different mouth.  Shortening an old mouth to the actual wall
          # remains supported for the historical redraw case.
          extension = (candidate - saved_mouth) * direction
          next if extension > MACHINING_LOOP_MATCH_TOLERANCE_MM

          candidate.round(6)
        end
        return nil if candidates.empty?

        reference = candidates.first
        return nil unless candidates.all? do |candidate|
          (candidate - reference).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
        end

        reference
      end

      def registered_interval_component(intervals, root)
        merged = Array(intervals).sort_by(&:first).each_with_object([]) do |interval, result|
          if !result.empty? && interval[0] <= result.last[1] + Geometry::EPSILON_MM
            result.last[1] = [result.last[1], interval[1]].max
          else
            result << interval.dup
          end
        end
        merged.find do |low, high|
          root >= low - Geometry::EPSILON_MM && root <= high + Geometry::EPSILON_MM
        end
      end

      def nearly_same_coordinate?(first, second)
        (first.to_f - second.to_f).abs <= Geometry::EPSILON_MM
      end

      # Registered feature coordinates are semantic board X/Y. Most boards
      # keep those on definition-local X/Y, but some older generated boards
      # store a horizontal panel with the two local plane axes transposed.
      # Select only between those two explicit mappings using the persisted
      # semantic length/width; square or otherwise ambiguous boards keep the
      # historical X/Y mapping.
      def registered_plane_axes(instance, board)
        entities = entity_entities(instance)
        faces = entity_collection(entities).select { |item| face_entity?(item) }
        points = faces.flat_map { |face| loop_points(face.outer_loop) }
        return [0, 1] if points.empty?

        scales = entity_axis_scales(instance)
        spans = coordinate_spans(points)
        local_x = spans[0].to_f * scales[0].to_f
        local_y = spans[1].to_f * scales[1].to_f
        length = board['length'].to_f
        width = board['width'].to_f
        normal_error = (local_x - length).abs + (local_y - width).abs
        swapped_error = (local_y - length).abs + (local_x - width).abs
        decisive_tolerance = [Geometry::EPSILON_MM, [length, width].max * 0.0001].max

        swapped_error + decisive_tolerance < normal_error ? [1, 0] : [0, 1]
      end

      def registered_finished_profile(instance, board, effective_transform = nil)
        entities = entity_entities(instance)
        faces = entity_collection(entities).select { |item| face_entity?(item) }
        broad_faces = faces.select { |face| face_aligned_with_axis?(face, 2) }
        # A blind-pocket floor or a dovetail tongue face can be horizontal and
        # have fewer loops than the panel. It must never win ownership merely
        # because it is simple. The largest horizontal face is the real board
        # side; loop count is only a tie-breaker.
        broad_face = broad_faces.max_by { |face| [face_area(face), -face_loops(face).length] }
        raise ParameterError, "板件#{entity_label(instance)}没有可读取的真实闭合板面轮廓" unless broad_face

        scales = entity_axis_scales(instance, effective_transform)
        unless scales.all? { |scale| (scale - 1.0).abs <= Geometry::EPSILON_MM }
          raise ParameterError,
                "板件#{entity_label(instance)}是带加工语义的参数板，实例累计缩放为" \
                "#{scales.map { |value| value.round(6) }.join('/')}；为防止榫卯、放量和小耳朵被拉伸，" \
                '请先按实际尺寸重建参数板后再进入生产CAD'
        end
        clean_projected_loop(project_loop(broad_face.outer_loop, registered_plane_axes(instance, board), scales))
      end

      def scan_selected(entity, result, rejected, ignored, stack, occurrence_path, label_path, visited_entities,
                        include_entities = false, parent_transform = nil, origin = nil, entity_path = [entity], root_context = false)
        rejected_before = rejected.length
        visited_entities[selection_entity_key(entity)] = true
        if production_hidden?(entity)
          ignore_selected(entity, ignored, label_path, '对象或所在标签已隐藏，不计入本次生产数量')
          return false
        end
        unless container_entity?(entity)
          reject_selected(entity, rejected, label_path, '不是组或组件，无法作为独立板件读取',
                          'production_candidate' => false, 'candidate_count' => 0)
          return false
        end

        effective_transform = composed_occurrence_transform(parent_transform, entity)
        transform_audit = occurrence_transform_audit(effective_transform)
        unless transform_audit['valid']
          candidate_count = production_candidate_count(entity)
          reject_selected(entity, rejected, label_path, transform_audit['reason'],
                          'production_candidate' => candidate_count.positive?,
                          'candidate_count' => candidate_count)
          return false
        end

        identity = occurrence_identity(entity, occurrence_path)
        label = occurrence_label(entity, occurrence_path)
        if Storage.board?(entity)
          begin
            part = registered_part(entity, identity, label, effective_transform)
            origin = production_origin(entity, true, root_context: root_context) if occurrence_path.length == 1
            part['source_audit']['selection_path'] = label_path.join(' / ')
            part['source_audit']['origin'] = origin.dup
            part['source_audit']['occurrence_transform'] = transform_audit
            part['_entity_path'] = entity_path.dup if include_entities
            result << part
            return true
          rescue ManualMachiningDepthRequired => e
            origin = production_origin(entity, true, root_context: root_context) if occurrence_path.length == 1
            candidates = e.candidates.map do |candidate|
              candidate.merge('_source_entity' => include_entities ? entity : nil, 'source_audit' => { 'origin' => origin.dup })
            end
            reject_selected(entity, rejected, label_path, e.message,
                            'depth_candidates' => candidates,
                            'production_candidate' => true, 'candidate_count' => 1)
            return false
          rescue ParameterError => e
            reject_selected(entity, rejected, label_path, e.message,
                            'production_candidate' => true, 'candidate_count' => 1)
            return false
          end
        end

        entities = entity_entities(entity)
        unless entities
          reject_selected(entity, rejected, label_path, '组件内部实体集合不可读取',
                          'production_candidate' => Storage.board?(entity),
                          'candidate_count' => Storage.board?(entity) ? 1 : 0)
          return false
        end

        collection = entity_collection(entities)
        containers = collection.select { |child| container_entity?(child) }
        faces = collection.select { |child| face_entity?(child) }
        found = false

        if containers.empty? && entity.respond_to?(:manifold?) && !entity.manifold?
          faces = collection.select { |child| face_entity?(child) }
          # SketchUp can retain a false negative solid flag after a local
          # push/pull repair even when the current face graph is a single
          # closed shell. The production gate is therefore owned by the
          # current geometry topology: accept only one face component with
          # every edge used exactly twice; otherwise keep the fail-closed
          # rejection. No stored metadata or instance identity can bypass it.
          topology = host_shell_topology_audit(faces)
          topology_closed = topology && topology['component_count'] == 1 &&
                            topology['open_edge_count'].zero? &&
                            topology['overconnected_edge_count'].zero?
          unless topology_closed
            reason = host_shell_failure_reason(faces)
            reject_selected(entity, rejected, label_path, reason || '不是封闭实体，存在开口边或内部破面',
                            'production_candidate' => true, 'candidate_count' => 1)
            return false
          end
        end

        unless faces.empty?
          begin
            part = legacy_part(
              entity, faces: faces, identity: identity, label: label,
              effective_transform: effective_transform
            )
            origin = production_origin(entity, true, root_context: root_context) if occurrence_path.length == 1
            part['source_audit']['selection_path'] = label_path.join(' / ')
            part['source_audit']['origin'] = origin.dup
            part['source_audit']['occurrence_transform'] = transform_audit
            part['_source_entity'] = entity if include_entities
            part['_entity_path'] = entity_path.dup if include_entities
            result << part
            found = true
          rescue ManualMachiningDepthRequired => e
            origin = production_origin(entity, true, root_context: root_context) if occurrence_path.length == 1
            candidates = e.candidates.map do |candidate|
              candidate.merge('_source_entity' => include_entities ? entity : nil, 'source_audit' => { 'origin' => origin.dup })
            end
            reject_selected(entity, rejected, label_path, e.message,
                            'depth_candidates' => candidates,
                            'production_candidate' => true, 'candidate_count' => 1)
          rescue ParameterError => e
            reject_selected(entity, rejected, label_path, e.message,
                            'production_candidate' => true, 'candidate_count' => 1)
          end
        end

        unless containers.empty?
          token = entity_definition_token(entity)
          if stack.include?(token)
            reject_selected(entity, rejected, label_path, '组件定义存在循环嵌套，已停止递归')
            return found
          end

          containers.each do |child|
            child_path = occurrence_path + [source_identity(child)['token']]
            child_labels = label_path + [entity_path_label(child)]
            child_found = scan_selected(
              child, result, rejected, ignored, stack + [token], child_path, child_labels,
              visited_entities, include_entities, effective_transform, origin, entity_path + [child], root_context
            )
            found = child_found || found
          end
        end

        if faces.empty? && containers.empty?
          reject_selected(entity, rejected, label_path, '内部没有可读取的板面或子板件',
                          'production_candidate' => false, 'candidate_count' => 0)
        end
        found
      ensure
        if include_entities && rejected_before
          rejected[rejected_before..-1].each { |item| item['_entity_path'] ||= entity_path.dup }
        end
      end

      def legacy_part(entity, faces: nil, identity: nil, label: nil, effective_transform: nil)
        if faces.nil? && entity.respond_to?(:manifold?) && !entity.manifold?
          raise ParameterError, '不是封闭实体，存在开口边或内部破面'
        end

        entities = entity_entities(entity)
        faces ||= entity_collection(entities).select { |item| face_entity?(item) }
        raise ParameterError, '没有可读取的板面' if faces.empty?
        validate_host_face_shell!(faces)

        all_points = faces.flat_map { |face| loop_points(face.outer_loop) }
        raise ParameterError, '板面有效顶点不足四个' if all_points.length < 4

        scales = entity_axis_scales(entity, effective_transform)
        thin_axis = 2
        plane_axes = [0, 1]
        frames = [legacy_plate_frame(faces, scales)]
        faces.select { |face| face_loops(face).length > 1 }.each do |face|
          begin
            candidate = legacy_plate_frame([face], scales, use_host_normal: true)
          rescue ParameterError
            next
          end
          all_coordinates = all_points.map { |point| frame_coordinates(point, scales, candidate) }
          spans = coordinate_spans(all_coordinates)
          face_spans = coordinate_spans(loop_points(face.outer_loop).map { |point| frame_coordinates(point, scales, candidate) })
          face_level = face_plane_coordinate(face, thin_axis, scales[thin_axis], frame: candidate, scales: scales)
          levels = all_coordinates.map { |point| point[thin_axis] }
          next unless plane_axes.all? { |axis| spans[axis] - face_spans[axis] <= NEAR_PLANAR_THICKNESS_VARIATION_MM }
          next unless [face_level - levels.min, levels.max - face_level].min <= NEAR_PLANAR_THICKNESS_VARIATION_MM

          frames << candidate
        end
        frame = physical_spans = broad_faces = thickness = near_planar = nil
        frames.each_with_index do |candidate, index|
          spans = coordinate_spans(all_points.map { |point| frame_coordinates(point, scales, candidate) })
          broad = faces.select { |face| face_aligned_with_axis?(face, thin_axis, frame: candidate, scales: scales) }
          levels = broad.map do |face|
            face_plane_coordinate(face, thin_axis, scales[thin_axis], frame: candidate, scales: scales)
          end
          depth = levels.max.to_f - levels.min.to_f
          next if levels.length < 2 || depth <= Geometry::EPSILON_MM

          outer_ranges = [levels.min, levels.max].map do |level|
            values = broad.zip(levels).select { |_face, plane| (plane - level).abs <= Geometry::EPSILON_MM }
                          .flat_map do |face, _plane|
              face_loops(face).flat_map { |loop| loop_points(loop) }
            end.map { |point| frame_coordinates(point, scales, candidate)[thin_axis] }
            [values.min, values.max]
          end
          min_thickness = outer_ranges.last.first - outer_ranges.first.last
          max_thickness = outer_ranges.last.last - outer_ranges.first.first
          variation = max_thickness - min_thickness
          all_levels = all_points.map { |point| frame_coordinates(point, scales, candidate)[thin_axis] }
          next if all_levels.min < outer_ranges.first.first - Geometry::EPSILON_MM ||
                  all_levels.max > outer_ranges.last.last + Geometry::EPSILON_MM
          next unless variation <= Geometry::EPSILON_MM ||
                      (index.positive? && variation <= NEAR_PLANAR_THICKNESS_VARIATION_MM &&
                       min_thickness.round(6).round == max_thickness.round(6).round)

          frame = candidate
          physical_spans = spans
          broad_faces = broad
          thickness = depth
          near_planar = variation > Geometry::EPSILON_MM
          break
        end
        raise ParameterError, '找不到两侧平行的真实板厚外侧面' unless frame
        unless plate_dimensions?(physical_spans, thin_axis)
          raise ParameterError,
                "不是板状实体：实例实测三轴跨度为" \
                "#{physical_spans.map { |value| value.round(3) }.join('/')}mm"
        end

        broad_face = broad_faces.max_by { |face| face_area(face) }
        raise ParameterError, '找不到与板厚方向垂直的完整板面' unless broad_face

        projected_outer = project_loop(broad_face.outer_loop, plane_axes, scales, frame: frame)
        origin = loop_origin(projected_outer)
        outer = normalize_loop(projected_outer, origin)
        raise ParameterError, '板件外轮廓不足四点或面积无效' if outer.length < 4 || polygon_area(outer).abs < 1.0

        width = outer.map(&:first).max - outer.map(&:first).min
        height = outer.map(&:last).max - outer.map(&:last).min
        scaled_thickness = thickness
        min_wall = [Core::DEFAULTS['min_wall'], scaled_thickness / 4.0].min
        board = Core.validate_board(
          Core::DEFAULTS.merge(
            'length' => width, 'width' => height, 'thickness' => scaled_thickness,
            'min_wall' => min_wall
          )
        )
        identity ||= source_identity(entity)
        saved_features = read_external_profile_features(entity)
        machining = detect_legacy_machining_geometry(
          faces, thin_axis, plane_axes, scales, origin, label || entity_label(entity),
          saved_features, frame: frame, strict_near_planar: near_planar
        )
        saved_corners = saved_features.select { |feature| feature['type'] == 'registered_profile_corner' }
        saved_pockets = saved_features.select { |feature| external_blind_pocket_feature?(feature) }
        saved_pockets_by_signature = saved_pockets.each_with_object({}) do |feature, result|
          result[external_blind_pocket_geometry_signature(feature)] = feature
        end
        detected_pockets = machining['blind_pockets'].map do |feature|
          prior = saved_pockets_by_signature[external_blind_pocket_geometry_signature(feature)]
          feature.merge('uuid' => prior && prior['uuid'])
        end
        through_semantics = external_through_machining_semantics(
          machining['through_cuts'], board, identity['uuid'] || identity['token']
        )
        profile_scan = external_profile_corner_scan(
          outer, saved_corners, identity['uuid'] || identity['token'], 3.0
        )
        boundary_mortises = external_profile_boundary_mortise_features(
          outer, board, identity['uuid'] || identity['token']
        )
        # A customer-drawn plate has no saved joint recipe, but its finished
        # broad-face outline is still the machining source of truth. Admit
        # every real, orthogonal, cutter-accessible concave corner as a stable
        # read-only profile machining feature. Angled or undersized corners
        # remain explicit manual candidates and are never forced.
        registered_features = profile_scan['features'] + boundary_mortises + detected_pockets +
                              through_semantics['features']
        registered = external_profile_registered?(entity)
        {
          'name' => label || entity_label(entity), 'board' => board,
          # External panels use saved broad-face profile X as the source grain
          # semantic; a later nest rotation must rotate this axis as well.
          'grain_axis' => 'x',
          'features' => registered_features, 'pegboard' => nil, 'door' => nil,
          'precomputed_profile' => outer,
          'precomputed_cuts' => through_semantics['raw_cuts'],
          'profile_closed' => true,
          'source_kind' => registered ? 'selected_registered_geometry' : 'selected_legacy_geometry',
          'source_token' => identity['token'], 'source_uuid' => identity['uuid'],
          'stable_id' => identity['stable_id'],
          'copy_family_token' => copy_family_token(entity),
          'source_audit' => {
            'kind' => registered ? 'selected_registered_geometry' : 'selected_legacy_geometry',
            'registration_uuid' => external_profile_registration_uuid(entity),
            'profile_source' => 'sketchup_definition_face',
            'dimension_source' => 'sketchup_occurrence_geometry',
            'occurrence_axis_scales' => scales.map { |value| value.round(9) },
            'physical_spans' => physical_spans.map { |value| value.round(6) },
            'closed' => true, 'feature_count' => registered_features.length,
            'profile_corner_count' => profile_scan['features'].length,
            'profile_joint_role_counts' => profile_scan['joint_role_counts'],
            'boundary_mortise_count' => boundary_mortises.length,
            'manual_dogbone_candidates' => profile_scan['manual_candidates'],
            'through_cut_count' => machining['through_cuts'].length,
            'through_mortise_count' => through_semantics['features'].length,
            'raw_through_cut_count' => through_semantics['raw_cuts'].length,
            'blind_pocket_count' => detected_pockets.length,
            'blind_pocket_depths' => detected_pockets.map { |feature| feature['depth'] }.uniq.sort
          }
        }
      end

      def register_external_profile!(source, dogbone_radius = 3.0)
        entity = source['_source_entity']
        raise ParameterError, '异形板登记缺少可写入的模型实体' unless entity

        profile = source.fetch('precomputed_profile')
        stored = read_external_profile_features(entity)
        scan = external_profile_corner_scan(
          profile,
          stored.select { |feature| feature['type'] == 'registered_profile_corner' },
          source['source_uuid'] || source['source_token'],
          dogbone_radius
        )
        profile_features = scan['features']
        manual_candidates = scan['manual_candidates']
        existing_pockets = stored.select { |feature| external_blind_pocket_feature?(feature) }
                                 .each_with_object({}) do |feature, result|
          result[external_blind_pocket_geometry_signature(feature)] = feature
        end
        blind_pockets = Array(source['features']).select do |feature|
          external_blind_pocket_feature?(feature)
        end.map do |feature|
          copy = JSON.parse(JSON.generate(feature))
          prior = existing_pockets[external_blind_pocket_geometry_signature(copy)]
          copy['uuid'] = prior && prior['uuid'] || SecureRandom.uuid
          copy
        end
        # Full-thickness mortises remain geometry-derived and read-only. Keep
        # them in the current production source after registration, but do not
        # persist a second machining recipe that could become stale when the
        # customer edits the SketchUp solid again.
        geometry_mortises = Array(source['features']).select do |feature|
          external_geometry_mortise_feature?(feature)
        end
        persisted_features = profile_features + blind_pockets
        features = persisted_features + geometry_mortises
        owner = external_attribute_owner(entity)
        raise ParameterError, '所选异形板无法保存登记属性，请先做成独立组或组件' unless owner.respond_to?(:set_attribute)

        registration_uuid = external_profile_registration_uuid(entity)
        registration_uuid = SecureRandom.uuid if registration_uuid.to_s.empty?
        owner.set_attribute(Storage::DICTIONARY, 'external_profile_registration_uuid', registration_uuid)
        owner.set_attribute(Storage::DICTIONARY, 'external_profile_features_json',
                            JSON.generate(persisted_features))
        source['features'] = features
        source['source_kind'] = 'selected_registered_geometry'
        source['source_audit']['kind'] = 'selected_registered_geometry'
        source['source_audit']['registration_uuid'] = registration_uuid
        source['source_audit']['feature_count'] = features.length
        source['source_audit']['blind_pocket_count'] = blind_pockets.length
        source['source_audit']['manual_dogbone_candidates'] = manual_candidates
        {
          'registration_uuid' => registration_uuid,
          'feature_count' => features.length,
          'profile_corner_count' => profile_features.length,
          'manual_corner_count' => manual_candidates.length,
          'manual_dogbone_candidates' => manual_candidates,
          'blind_pocket_count' => blind_pockets.length,
          'through_mortise_count' => geometry_mortises.count { |feature| external_through_mortise_feature?(feature) },
          'boundary_mortise_count' => geometry_mortises.count { |feature| external_boundary_mortise_feature?(feature) },
          'blind_pocket_depths' => blind_pockets.map { |feature| feature['depth'] }.uniq.sort
        }
      end

      # Persist only the operator-confirmed depth. The machining contour always
      # comes from the current SketchUp geometry, and the geometry-only
      # signature makes the record portable across models while invalidating it
      # automatically when a contour is edited.
      def register_manual_pocket_depths!(registrations)
        grouped = Array(registrations).group_by { |entry| external_attribute_owner(entry['_source_entity']) }
        raise ParameterError, '没有需要登记槽深的闭合轮廓' if grouped.empty?

        written = []
        grouped.each do |owner, entries|
          unless owner && owner.respond_to?(:set_attribute)
            raise ParameterError, '盲槽深度无法保存，请先把板材做成独立组或组件'
          end

          stored = read_external_profile_features(entries.first['_source_entity'])
          retained = stored.reject do |feature|
            external_blind_pocket_feature?(feature) && entries.any? do |entry|
              external_blind_pocket_geometry_signature(feature) == entry['geometry_signature'].to_s
            end
          end
          features = entries.map do |entry|
            depth = Float(entry['depth'])
            thickness = Float(entry['board_thickness'])
            unless depth > Geometry::EPSILON_MM && depth < thickness - Geometry::EPSILON_MM
              raise ParameterError,
                    "#{entry['display_name']}槽深必须大于0且小于板厚#{format_profile_mm(thickness)}mm"
            end
            feature = manual_pocket_feature(entry, depth)
            prior = stored.find do |candidate|
              external_blind_pocket_feature?(candidate) &&
                external_blind_pocket_geometry_signature(candidate) == entry['geometry_signature'].to_s
            end
            feature['uuid'] = prior && prior['uuid'] || SecureRandom.uuid
            feature
          rescue ArgumentError, TypeError
            raise ParameterError, "#{entry['display_name']}槽深不是有效数字"
          end
          owner.set_attribute(Storage::DICTIONARY, 'external_profile_features_json',
                              JSON.generate(retained + features))
          written.concat(features)
        end
        {
          'pocket_count' => written.length,
          'depths' => written.map { |feature| feature['depth'] }.uniq.sort
        }
      end

      # Geometry-only feature admission shared by the initial read-only scan
      # and the optional persistent external-profile registration. This keeps
      # customer-drawn plates fully functional even before registration while
      # preserving stable UUIDs when the same definition is scanned again.
      def external_profile_corner_scan(profile, stored_features, identity_seed, dogbone_radius)
        points = Array(profile)
        orientation = polygon_area(points).negative? ? -1.0 : 1.0
        required = dogbone_radius.to_f * Math.sqrt(2.0)
        joint_roles = external_profile_joint_roles(points, identity_seed, orientation)
        existing = Array(stored_features).each_with_object({}) do |feature, result|
          result[profile_point_key(feature['corner'])] = feature
        end
        features = []
        manual_candidates = []
        points.each_index do |index|
          previous = points[(index - 1) % points.length]
          corner = points[index]
          following = points[(index + 1) % points.length]
          incoming_vector = [corner[0] - previous[0], corner[1] - previous[1]]
          outgoing_vector = [following[0] - corner[0], following[1] - corner[1]]
          next unless (incoming_vector[0] * outgoing_vector[1] -
                       incoming_vector[1] * outgoing_vector[0]) * orientation < -0.0001

          incoming = profile_segment_length(previous, corner)
          outgoing = profile_segment_length(corner, following)
          normalized_corner = corner.map { |value| value.to_f.round(6) }
          unless orthogonal_segment?(previous, corner) && orthogonal_segment?(corner, following)
            manual_candidates << {
              'corner' => normalized_corner,
              'reason' => 'angled_concave_requires_confirmation',
              'incoming_length' => incoming.round(6), 'outgoing_length' => outgoing.round(6)
            }
            next
          end
          if [incoming, outgoing].min <= required + Geometry::EPSILON_MM
            manual_candidates << {
              'corner' => normalized_corner,
              'reason' => 'short_concave_requires_structure_change',
              'incoming_length' => incoming.round(6), 'outgoing_length' => outgoing.round(6),
              'required_length' => required.round(6)
            }
            next
          end

          prior = existing[profile_point_key(corner)]
          stable_seed = "external-profile-corner|#{identity_seed}|#{profile_point_key(corner)}"
          semantic = joint_roles.fetch(
            profile_point_key(corner),
            {
              'joint_role' => 'unclassified_reentrant',
              'joint_geometry' => 'orthogonal_concave_corner',
              'semantic_confidence' => 'dogbone_only'
            }
          )
          features << {
            'type' => 'registered_profile_corner',
            'uuid' => prior && prior['uuid'] || stable_geometry_uuid(Digest::SHA256.hexdigest(stable_seed)),
            'corner' => normalized_corner,
            'source' => prior && prior['source'] || 'current_sketchup_orthogonal_concave',
            'operation' => 'profile_dogbone',
            'geometry_reconciled_from' => 'current_sketchup_finished_profile_concave'
          }.merge(semantic)
        end
        role_counts = features.group_by { |feature| feature['joint_role'] }
                              .transform_values(&:length)
        {
          'features' => features, 'manual_candidates' => manual_candidates,
          'joint_role_counts' => role_counts
        }
      end

      # Classify only topology that is locally unambiguous. Two adjacent
      # re-entrant corners bounded by one strict rectangle are an edge-open
      # mortise. Two re-entrant roots with two convex rectangle corners between
      # them are a projecting tenon. Other concave corners still receive the
      # safe profile dogbone, but are deliberately not guessed into either
      # joinery role.
      def external_profile_joint_roles(points, identity_seed, orientation)
        roles = {}
        concave = points.each_index.map do |index|
          profile_concave_corner?(points, index, orientation)
        end
        points.each_index do |index|
          next unless concave[index]

          adjacent = (index + 1) % points.length
          if concave[adjacent] && strict_rectangular_profile_chain?(points, index - 1, 4)
            assign_external_profile_joint_role(
              roles, points, [index, adjacent], identity_seed,
              'open_mortise', 'rectangular_edge_recess'
            )
          end

          projected = (index + 3) % points.length
          next unless concave[projected] && !concave[(index + 1) % points.length] &&
                      !concave[(index + 2) % points.length]
          next unless strict_rectangular_profile_chain?(points, index, 4)

          assign_external_profile_joint_role(
            roles, points, [index, projected], identity_seed,
            'tenon', 'rectangular_edge_projection'
          )
        end
        roles
      end

      # A customer-drawn comb edge can alternate a projecting tenon and an
      # edge-open mortise. The same re-entrant corner then belongs to both
      # neighbouring joints, so a single role stored on that corner cannot own
      # the mortise machining region. Build a separate, read-only face_mortise
      # for every exact rectangular recess. Corner features remain responsible
      # only for dogbones; allowance ownership lives on these rectangles.
      def external_profile_boundary_mortise_features(points, board, identity_seed)
        values = Array(points)
        return [] if values.length < 4

        orientation = polygon_area(values).negative? ? -1.0 : 1.0
        concave = values.each_index.map do |index|
          profile_concave_corner?(values, index, orientation)
        end
        seen = {}
        values.each_index.filter_map do |index|
          adjacent = (index + 1) % values.length
          next unless concave[index] && concave[adjacent]

          chain = [
            values[(index - 1) % values.length], values[index],
            values[adjacent], values[(index + 2) % values.length]
          ]
          rectangle = machining_rectangle(chain)
          next unless rectangle

          open_side = external_boundary_mortise_open_side(chain.first, chain.last, rectangle)
          next unless open_side

          key = %w[x0 x1 y0 y1].map do |name|
            format('%.6f', rectangle[name].to_f)
          end.join(':')
          signature = "#{key}|#{open_side}"
          next if seen[signature]

          seen[signature] = true
          uuid = stable_geometry_uuid(
            Digest::SHA256.hexdigest(
              "external-profile-boundary-mortise|#{identity_seed}|#{signature}"
            )
          )
          {
            'type' => 'face_mortise', 'uuid' => uuid,
            'rectangles' => [rectangle], 'profiles' => [],
            'depth' => board['thickness'].to_f.round(6),
            'joint_type' => 'open', 'joint_role' => 'mortise',
            'joint_geometry' => 'rectangular_edge_recess',
            'machining_mode' => 'through_cut', 'surface' => 'both_surfaces',
            'clearance' => 0.0, 'open_sides' => [open_side],
            'source' => 'detected_external_boundary_mortise',
            'geometry_reconciled_from' => 'current_sketchup_finished_profile_boundary_opening',
            'semantic_source' => 'read_only_exact_profile_topology',
            'semantic_confidence' => 'topology_exact'
          }
        end
      end

      def external_boundary_mortise_open_side(first, last, rectangle)
        if (first[0].to_f - last[0].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
          coordinate = (first[0].to_f + last[0].to_f) / 2.0
          return 'x0' if (coordinate - rectangle['x0'].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
          return 'x1' if (coordinate - rectangle['x1'].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
        elsif (first[1].to_f - last[1].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
          coordinate = (first[1].to_f + last[1].to_f) / 2.0
          return 'y0' if (coordinate - rectangle['y0'].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
          return 'y1' if (coordinate - rectangle['y1'].to_f).abs <= MACHINING_LOOP_MATCH_TOLERANCE_MM
        end

        nil
      end

      def profile_concave_corner?(points, index, orientation)
        previous = points[(index - 1) % points.length]
        corner = points[index % points.length]
        following = points[(index + 1) % points.length]
        incoming = [corner[0] - previous[0], corner[1] - previous[1]]
        outgoing = [following[0] - corner[0], following[1] - corner[1]]
        (incoming[0] * outgoing[1] - incoming[1] * outgoing[0]) * orientation < -0.0001
      end

      def strict_rectangular_profile_chain?(points, start_index, count)
        chain = Array.new(count) { |offset| points[(start_index + offset) % points.length] }
        !machining_rectangle(chain).nil?
      end

      def assign_external_profile_joint_role(roles, points, corner_indexes, identity_seed,
                                               joint_role, joint_geometry)
        corners = corner_indexes.map { |index| points[index % points.length] }
        key = corners.map { |corner| profile_point_key(corner) }.sort.join('|')
        joint_uuid = stable_geometry_uuid(
          Digest::SHA256.hexdigest("external-profile-joint|#{identity_seed}|#{joint_role}|#{key}")
        )
        corners.each do |corner|
          roles[profile_point_key(corner)] = {
            'joint_role' => joint_role,
            'joint_geometry' => joint_geometry,
            'joint_uuid' => joint_uuid,
            'semantic_confidence' => 'topology_exact'
          }
        end
      end

      # Customer-drawn inner loops already have strong physical evidence when
      # the same closed contour exists on both broad faces and its side walls
      # span the full board thickness. Promote only a strict rectangle to
      # mortise semantics. Free-form, circular or decorative openings stay one
      # raw THROUGH_CUT and never inherit allowance or dogbones by guesswork.
      def external_through_machining_semantics(cuts, board, identity_seed)
        features = []
        raw_cuts = []
        Array(cuts).each do |cut|
          rectangle = machining_rectangle(Array(cut['points']))
          unless rectangle
            raw_cuts << cut.merge(
              'geometry_reconciled_from' => 'current_sketchup_full_thickness_opening',
              'semantic_source' => 'read_only_unclassified_closed_through_opening'
            )
            next
          end

          key = %w[x0 x1 y0 y1].map do |name|
            format('%.6f', rectangle[name].to_f)
          end.join(':')
          uuid = stable_geometry_uuid(
            Digest::SHA256.hexdigest(
              "external-inner-through-mortise|#{identity_seed}|#{key}"
            )
          )
          features << {
            'type' => 'face_mortise', 'uuid' => uuid,
            'rectangles' => [rectangle], 'profiles' => [],
            'depth' => board['thickness'].to_f.round(6),
            'joint_type' => 'through', 'joint_role' => 'mortise',
            'joint_geometry' => 'closed_rectangular_through',
            'machining_mode' => 'through_cut', 'surface' => 'both_surfaces',
            'clearance' => 0.0, 'open_sides' => [],
            'source' => 'detected_external_through_mortise',
            'geometry_reconciled_from' => 'current_sketchup_full_thickness_opening',
            'semantic_source' => 'read_only_matching_broad_face_loops',
            'semantic_confidence' => 'topology_exact',
            'legacy_operation' => cut['operation']
          }
        end
        { 'features' => features, 'raw_cuts' => raw_cuts }
      end

      def external_through_mortise_feature?(feature)
        feature['type'] == 'face_mortise' &&
          feature['source'] == 'detected_external_through_mortise'
      end

      def external_boundary_mortise_feature?(feature)
        feature['type'] == 'face_mortise' &&
          feature['source'] == 'detected_external_boundary_mortise'
      end

      def external_geometry_mortise_feature?(feature)
        external_through_mortise_feature?(feature) || external_boundary_mortise_feature?(feature)
      end

      def read_external_profile_features(entity)
        owner = external_attribute_owner(entity)
        raw = owner && owner.respond_to?(:get_attribute) ?
          owner.get_attribute(Storage::DICTIONARY, 'external_profile_features_json', '[]') : '[]'
        Array(JSON.parse(raw.to_s)).select do |feature|
          feature['type'] == 'registered_profile_corner' || external_blind_pocket_feature?(feature)
        end
      rescue JSON::ParserError
        raise ParameterError, "异形板#{entity_label(entity)}的特征UUID登记数据损坏，请重新登记"
      end

      def external_profile_registered?(entity)
        !external_profile_registration_uuid(entity).to_s.empty?
      end

      def external_profile_registration_uuid(entity)
        owner = external_attribute_owner(entity)
        owner && owner.respond_to?(:get_attribute) ?
          owner.get_attribute(Storage::DICTIONARY, 'external_profile_registration_uuid', nil) : nil
      end

      def external_attribute_owner(entity)
        entity.respond_to?(:definition) && entity.definition ? entity.definition : entity
      end

      def detect_legacy_machining_geometry(faces, thin_axis, plane_axes, scales, origin, label,
                                           saved_features = [], allow_unresolved: false,
                                           stale_surface_plane: nil, machining_tool_diameter: nil, frame: nil,
                                           strict_near_planar: false)
        broad = faces.select { |face| face_aligned_with_axis?(face, thin_axis, frame: frame, scales: scales) }
        records = machining_face_records(
          broad, thin_axis, plane_axes, scales, origin,
          stale_surface_plane: stale_surface_plane,
          machining_tool_diameter: machining_tool_diameter, frame: frame
        )
        raise ParameterError, "异形板#{label}没有可识别的板面" if records.empty?

        min_plane = records.map { |record| record['plane'] }.min
        max_plane = records.map { |record| record['plane'] }.max
        thickness = max_plane - min_plane
        raise ParameterError, "异形板#{label}板厚无效" unless thickness > Geometry::EPSILON_MM

        boundary_openings = []
        records.each do |record|
          side = if (record['plane'] - min_plane).abs <= Geometry::EPSILON_MM
                   'bottom'
                 elsif (record['plane'] - max_plane).abs <= Geometry::EPSILON_MM
                   'top'
                 end
          next unless side

          face_loops(record['face']).reject { |loop| same_loop?(loop, record['face'].outer_loop) }.each do |loop|
            points = normalize_loop(project_loop(loop, plane_axes, scales, frame: frame), origin)
            next if points.length < 3 || polygon_area(points).abs < 0.01

            boundary_openings << {
              'side' => side, 'plane' => loop_plane_coordinate(loop, thin_axis, scales[thin_axis], frame: frame, scales: scales), 'points' => points,
              'signature' => machining_loop_signature(points), 'loop' => loop
            }
          end
        end

        through_cuts = []
        blind_pockets = []
        manual_candidates = []
        manual_by_geometry = Array(saved_features).select do |feature|
          external_blind_pocket_feature?(feature) &&
            feature['source'] == 'user_confirmed_external_blind_pocket'
        end.each_with_object({}) do |feature, index|
          index[external_blind_pocket_geometry_signature(feature)] = feature
        end
        # A stepped opening may not expose the same contour on both outside
        # faces. Example: a door frame is pocketed from the top to 10 mm, and
        # the smaller loop inside that pocket continues through the board. In
        # SketchUp the smaller loop belongs to the intermediate pocket floor,
        # not to the top boundary face. Pair that inner floor loop with the
        # opposite boundary opening and its enclosing pocket opening so the
        # finished machining keeps both operations: outer POCKET_D10 and inner
        # THROUGH_CUT.
        compound_through_boundaries = {}
        compound_through_profiles = {}
        records.each do |record|
          next unless record['plane'] > min_plane + Geometry::EPSILON_MM &&
                      record['plane'] < max_plane - Geometry::EPSILON_MM

          face_loops(record['face']).reject { |loop| same_loop?(loop, record['face'].outer_loop) }.each do |loop|
            nested_points = normalize_loop(project_loop(loop, plane_axes, scales, frame: frame), origin)
            next if nested_points.length < 3 || polygon_area(nested_points).abs < 0.01

            boundary = boundary_openings.find do |candidate|
              machining_loop_signatures_or_geometry_match?(nested_points, candidate['points'])
            end
            next unless boundary

            enclosing = boundary_openings.find do |candidate|
              candidate['side'] != boundary['side'] &&
                machining_loop_signatures_or_geometry_match?(record['points'], candidate['points'])
            end
            next unless enclosing

            profile = machining_profile(nested_points, label)
            profile_key = machining_loop_signature(profile)
            next if compound_through_profiles[profile_key]

            compound_through_profiles[profile_key] = true
            compound_through_boundaries[machining_boundary_opening_key(boundary)] = true
            through_cuts << {
              'kind' => 'polyline', 'layer' => 'THROUGH_CUT', 'points' => profile,
              'operation' => 'legacy_compound_through_cut',
              'feature_type' => 'legacy_geometry',
              'compound_parent_signature' => record['signature']
            }
          end
        end
        handled_through = {}
        boundary_openings.each do |opening|
          next if compound_through_boundaries[machining_boundary_opening_key(opening)]

          opposite = boundary_openings.find do |candidate|
            candidate['side'] != opening['side'] && machining_openings_match?(
              opening, candidate, thin_axis, scales[thin_axis], min_plane, max_plane, frame: frame, scales: scales
            )
          end
          if opposite
            next if handled_through[opening['signature']]

            handled_through[opening['signature']] = true
            handled_through[opposite['signature']] = true
            through_cuts << {
              'kind' => 'polyline', 'layer' => 'THROUGH_CUT', 'points' => opening['points'],
              'operation' => 'legacy_through_cut', 'feature_type' => 'legacy_geometry'
            }
            next
          end

          floors = records.select do |record|
            record['plane'] > min_plane + Geometry::EPSILON_MM &&
              record['plane'] < max_plane - Geometry::EPSILON_MM &&
              (record['signature'] == opening['signature'] ||
                machining_loops_equivalent?(record['points'], opening['points'], Geometry::EPSILON_MM))
          end
          if floors.length > 1
            point = opening['points'].first
            raise ParameterError,
                  "异形板#{label}在#{format_profile_point(point)}的盲槽深度无法确认：找到多个同轮廓槽底面；" \
                  '请检查槽底是否为单一平面后重新登记'
          end

          profile = machining_profile(opening['points'], label)
          rectangle = machining_rectangle(profile)
          geometry_probe = {
            'surface' => opening['side'], 'rectangles' => rectangle ? [rectangle] : [],
            'profiles' => rectangle ? [] : [profile]
          }
          geometry_signature = external_blind_pocket_geometry_signature(geometry_probe)
          if floors.empty?
            if strict_near_planar
              raise ParameterError, "异形板#{label}的近似定厚板槽口找不到唯一等深槽底，已阻止沿用旧槽深"
            end
            saved = manual_by_geometry[geometry_signature]
            if saved
              depth = saved['depth'].to_f
              unless depth > Geometry::EPSILON_MM && depth < thickness - Geometry::EPSILON_MM
                raise ParameterError,
                      "异形板#{label}在#{format_profile_point(profile.first)}的已登记槽深无效，请重新确认"
              end
              blind_pockets << build_blind_pocket_feature(
                opening['side'], profile, rectangle, depth,
                'user_confirmed_external_blind_pocket', saved['uuid']
              )
              next
            end

            xs = profile.map(&:first)
            ys = profile.map(&:last)
            candidate = {
              'candidate_id' => Digest::SHA256.hexdigest(geometry_signature)[0, 16],
              'display_name' => "#{label}｜槽#{manual_candidates.length + 1}",
              'surface' => opening['side'], 'board_thickness' => thickness.round(6),
              'width' => (xs.max - xs.min).round(3), 'height' => (ys.max - ys.min).round(3),
              'center_x' => ((xs.min + xs.max) / 2.0).round(3),
              'center_y' => ((ys.min + ys.max) / 2.0).round(3),
              'rectangles' => rectangle ? [rectangle] : [],
              'profiles' => rectangle ? [] : [profile],
              'geometry_signature' => geometry_signature
            }
            manual_candidates << candidate
            next
          end

          depth = if strict_near_planar
                    near_planar_pocket_depth(opening['loop'], floors.first['face'].outer_loop, scales, frame, label)
                  else
                    (floors.first['plane'] - opening['plane']).abs.round(6)
                  end
          unless depth > Geometry::EPSILON_MM && depth < thickness - Geometry::EPSILON_MM
            raise ParameterError, "异形板#{label}在#{format_profile_point(opening['points'].first)}的盲槽深度无效"
          end
          blind_pockets << build_blind_pocket_feature(
            opening['side'], profile, rectangle, depth, 'detected_external_blind_pocket'
          )
        end
        outside_bottom = records.select do |record|
          (record['plane'].to_f - min_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        outside_top = records.select do |record|
          (record['plane'].to_f - max_plane.to_f).abs <= Geometry::EPSILON_MM
        end
        intermediate = records.select do |record|
          record['plane'].to_f > min_plane.to_f + Geometry::EPSILON_MM &&
            record['plane'].to_f < max_plane.to_f - Geometry::EPSILON_MM
        end
        known_floor_regions = (Array(saved_features) + blind_pockets).select do |feature|
          feature['type'] == 'face_mortise'
        end.flat_map do |feature|
          registered_feature_regions(feature).map do |region|
            region.merge(
              'surface' => feature['surface'].to_s,
              'depth' => feature['depth'].to_f,
              'machining_mode' => feature['machining_mode'].to_s
            )
          end
        end
        floor_pockets, floor_audit = detect_blind_floor_records(
          intermediate, outside_bottom, outside_top, min_plane, max_plane, known_floor_regions,
          plane_axes, scales, origin, label, 'current_sketchup_external_blind_floor', frame: frame
        )
        blind_pockets.concat(floor_pockets)
        if !manual_candidates.empty? && !allow_unresolved
          raise ManualMachiningDepthRequired.new(label, manual_candidates)
        end

        board_profile = records.max_by { |record| polygon_area(record['points']).abs }['points']
        annotate_external_hinge_cups!(blind_pockets, board_profile)

        {
          'through_cuts' => through_cuts, 'blind_pockets' => blind_pockets,
          'unresolved_candidates' => manual_candidates,
          'blind_floor_audit' => floor_audit
        }
      end

      # SketchUp can leave microscopic coplanar triangular faces where a pushed
      # edge meets an arc or a softened seam. A former nominal-thickness plane
      # may then contain only those fragments after a board is extended. Keep
      # strict validation for real machining surfaces, while allowing only a
      # proven stale-surface sliver to be skipped before contour discovery.
      def machining_face_records(faces, thin_axis, plane_axes, scales, origin,
                                 stale_surface_plane: nil, machining_tool_diameter: nil, frame: nil)
        valid = []
        invalid = []
        Array(faces).each do |face|
          plane = face_plane_coordinate(face, thin_axis, scales[thin_axis], frame: frame, scales: scales)
          begin
            projected = normalize_loop(project_loop(face.outer_loop, plane_axes, scales, frame: frame), origin)
            inner_profiles = face_loops(face).reject do |loop|
              same_loop?(loop, face.outer_loop)
            end.map do |loop|
              normalize_loop(project_loop(loop, plane_axes, scales, frame: frame), origin)
            end
            valid << {
              'face' => face, 'plane' => plane, 'points' => projected,
              'inner_profiles' => inner_profiles,
              'signature' => machining_loop_signature(projected)
            }
          rescue ParameterError => error
            invalid << {
              'plane' => plane, 'error' => error, 'face' => face,
              'points' => project_loop(face.outer_loop, plane_axes, scales, frame: frame)
            }
          end
        end

        unsupported = invalid.reject do |candidate|
          valid.any? { |record| (record['plane'] - candidate['plane']).abs <= Geometry::EPSILON_MM } ||
            legacy_stale_surface_sliver?(candidate, invalid, valid, stale_surface_plane,
                                         machining_tool_diameter)
        end
        raise unsupported.first['error'] unless unsupported.empty?

        valid
      end

      # A Push/Pull edit can leave a few triangular fragments on the former
      # nominal thickness plane.  Ignore only a proven stale-surface sliver:
      # it must be the stored plane, have no valid peer on that plane, be
      # smaller than the machining tolerance, and sit between valid outer
      # planes.  A real intermediate floor never matches all of these guards.
      def legacy_stale_surface_sliver?(candidate, invalid, valid, stale_surface_plane, machining_tool_diameter)
        return false unless stale_surface_plane &&
                            (candidate['plane'].to_f - stale_surface_plane.to_f).abs <= Geometry::EPSILON_MM
        points = Array(candidate['points'])
        return false unless points.length <= 3
        area = polygon_area(points).abs
        return false unless area > Geometry::EPSILON_MM
        tool_diameter = machining_tool_diameter.to_f
        return false unless tool_diameter > Geometry::EPSILON_MM
        edge_lengths = points.each_index.map do |index|
          first = points[index]
          second = points[(index + 1) % points.length]
          Math.sqrt((second[0] - first[0])**2 + (second[1] - first[1])**2)
        end
        return false unless edge_lengths.max < tool_diameter - Geometry::EPSILON_MM

        lower = valid.any? { |record| record['plane'].to_f < candidate['plane'].to_f - Geometry::EPSILON_MM }
        upper = valid.any? { |record| record['plane'].to_f > candidate['plane'].to_f + Geometry::EPSILON_MM }
        lower && upper
      end

      def build_blind_pocket_feature(surface, profile, rectangle, depth, source, uuid = nil, profile_holes = [])
        {
          'type' => 'face_mortise', 'uuid' => uuid,
          'joint_type' => 'half_hidden', 'surface' => surface,
          'depth' => depth.to_f.round(6), 'rectangles' => rectangle ? [rectangle] : [],
          'profiles' => rectangle ? [] : [profile], 'clearance' => 0.0,
          'profile_holes' => Array(profile_holes),
          'machining_mode' => 'blind_pocket', 'cutter_diameter' => nil,
          'source' => source
        }
      end

      # Promote only a high-confidence set of standard circular cup pockets to
      # hinge semantics. Geometry, not a component name or model/PID, drives
      # the decision: at least two equal circles, a standard cup diameter and
      # depth, the same board face, the same nearest edge and the same edge
      # offset. A lone round handle/vent hole remains an ordinary pocket.
      def annotate_external_hinge_cups!(features, board_profile)
        bounds = machining_loop_bounds(board_profile)
        candidates = Array(features).filter_map do |feature|
          metrics = external_hinge_circle_metrics(feature)
          next unless metrics

          edge, offset = nearest_profile_bound(metrics['center'], bounds)
          next unless offset <= metrics['diameter'] + 5.0

          metrics.merge('feature' => feature, 'edge' => edge, 'edge_offset' => offset)
        end

        candidates.group_by { |item| [item['feature']['surface'], item['edge']] }.each_value do |group|
          group.each do |candidate|
            peers = group.select do |other|
              next false if other.equal?(candidate)

              (other['diameter'] - candidate['diameter']).abs <= 1.0 &&
                (other['edge_offset'] - candidate['edge_offset']).abs <= 1.0 &&
                hinge_centers_aligned?(candidate, other)
            end
            next if peers.empty?

            feature = candidate['feature']
            feature['machining_semantic'] = 'hinge_cup'
            feature['detected_cup_diameter'] = candidate['diameter'].round(3)
          end
        end
      end

      def external_hinge_circle_metrics(feature)
        return nil unless Array(feature['rectangles']).empty?

        points = Array(feature['profiles']).first
        return nil unless points && points.length >= 12

        bounds = machining_loop_bounds(points)
        width = bounds[2] - bounds[0]
        height = bounds[3] - bounds[1]
        diameter = (width + height) / 2.0
        return nil unless diameter.between?(24.0, 42.0)
        return nil if (width - height).abs > [0.5, diameter * 0.02].max

        center = [(bounds[0] + bounds[2]) / 2.0, (bounds[1] + bounds[3]) / 2.0]
        radii = points.map { |point| Math.hypot(point[0].to_f - center[0], point[1].to_f - center[1]) }
        average = radii.sum / radii.length.to_f
        return nil if radii.map { |radius| (radius - average).abs }.max > [0.35, average * 0.02].max

        depth = feature['depth'].to_f
        return nil unless depth.between?(8.0, 16.0)

        { 'center' => center, 'diameter' => diameter, 'depth' => depth }
      end

      def nearest_profile_bound(center, bounds)
        distances = {
          'x_min' => (center[0] - bounds[0]).abs,
          'x_max' => (bounds[2] - center[0]).abs,
          'y_min' => (center[1] - bounds[1]).abs,
          'y_max' => (bounds[3] - center[1]).abs
        }
        distances.min_by { |_edge, distance| distance }
      end

      def hinge_centers_aligned?(first, second)
        if first['edge'].start_with?('x_')
          (first['center'][0] - second['center'][0]).abs <= 1.0 &&
            (first['center'][1] - second['center'][1]).abs >= first['diameter'] * 1.5
        else
          (first['center'][1] - second['center'][1]).abs <= 1.0 &&
            (first['center'][0] - second['center'][0]).abs >= first['diameter'] * 1.5
        end
      end

      def manual_pocket_feature(entry, depth)
        feature = build_blind_pocket_feature(
          entry['surface'].to_s, Array(entry['profiles']).first,
          Array(entry['rectangles']).first, depth,
          'user_confirmed_external_blind_pocket'
        )
        unless external_blind_pocket_geometry_signature(feature) == entry['geometry_signature'].to_s
          raise ParameterError, "#{entry['display_name']}轮廓已变化，请重新读取后再输入槽深"
        end
        feature
      end

      def face_plane_coordinate(face, axis, scale, frame: nil, scales: nil)
        loop_plane_coordinate(face.outer_loop, axis, scale, frame: frame, scales: scales)
      end

      def loop_plane_coordinate(loop, axis, scale, frame: nil, scales: nil)
        points = loop_points(loop)
        (points.sum { |point| frame ? frame_coordinates(point, scales, frame)[axis] : point[axis] * scale.to_f } / points.length.to_f).round(6)
      end

      def near_planar_pocket_depth(opening_loop, floor_loop, scales, frame, label)
        opening = loop_points(opening_loop).map { |point| frame_coordinates(point, scales, frame) }
        floor = loop_points(floor_loop).map { |point| frame_coordinates(point, scales, frame) }
        unless opening.length == floor.length
          raise ParameterError, "异形板#{label}的近似定厚板槽口与槽底顶点不能逐一对应"
        end

        depths = opening.map do |point|
          index = floor.each_index.min_by do |candidate|
            Math.hypot(point[0] - floor[candidate][0], point[1] - floor[candidate][1])
          end
          match = floor.delete_at(index)
          if Math.hypot(point[0] - match[0], point[1] - match[1]) > Geometry::EPSILON_MM
            raise ParameterError, "异形板#{label}的近似定厚板槽口与槽底轮廓不重合"
          end
          (point[2] - match[2]).abs
        end
        if depths.max - depths.min > Geometry::EPSILON_MM
          raise ParameterError, "异形板#{label}的近似定厚板槽底不是等深平面"
        end

        (depths.sum / depths.length).round(6)
      end

      def machining_loop_signature(points)
        clean = Geometry.simplify_collinear(points.map { |point| point.map { |value| value.to_f.round(6) } })
        variants = [clean, clean.reverse].flat_map do |sequence|
          sequence.each_index.map { |index| sequence.rotate(index) }
        end
        variants.map do |sequence|
          sequence.map { |point| format('%.6f,%.6f', point[0], point[1]) }.join(';')
        end.min
      end

      def machining_loop_signatures_or_geometry_match?(first, second)
        machining_loop_signature(first) == machining_loop_signature(second) ||
          machining_loops_equivalent?(first, second)
      end

      def machining_boundary_opening_key(opening)
        [opening['side'], opening['signature']].join(':')
      end

      def machining_openings_match?(opening, candidate, thin_axis, scale, min_plane, max_plane, frame: nil, scales: nil)
        return true if opening['signature'] == candidate['signature']
        return false unless machining_loops_equivalent?(opening['points'], candidate['points'])

        opening_through_thickness?(opening, thin_axis, scale, min_plane, max_plane, frame: frame, scales: scales) &&
          opening_through_thickness?(candidate, thin_axis, scale, min_plane, max_plane, frame: frame, scales: scales)
      end

      def machining_loops_equivalent?(first, second, tolerance = MACHINING_LOOP_MATCH_TOLERANCE_MM)
        first_points = Array(first)
        second_points = Array(second)
        return false if first_points.length < 3 || second_points.length < 3

        first_bounds = machining_loop_bounds(first_points)
        second_bounds = machining_loop_bounds(second_points)
        return false unless first_bounds.zip(second_bounds).all? { |a, b| (a - b).abs <= tolerance }

        area_tolerance = [0.1, polygon_area(first_points).abs * 0.00001].max
        return false if (polygon_area(first_points).abs - polygon_area(second_points).abs).abs > area_tolerance

        machining_loop_max_distance(first_points, second_points) <= tolerance &&
          machining_loop_max_distance(second_points, first_points) <= tolerance
      end

      def machining_loop_bounds(points)
        xs = points.map { |point| point[0].to_f }
        ys = points.map { |point| point[1].to_f }
        [xs.min, ys.min, xs.max, ys.max]
      end

      def machining_loop_bounds_overlap?(first, second, tolerance = 1.0)
        a = machining_loop_bounds(Array(first))
        b = machining_loop_bounds(Array(second))
        a[0] <= b[2] + tolerance && a[2] >= b[0] - tolerance &&
          a[1] <= b[3] + tolerance && a[3] >= b[1] - tolerance
      end

      def machining_loop_max_distance(points, reference)
        segments = reference.each_index.map { |index| [reference[index], reference[(index + 1) % reference.length]] }
        points.map do |point|
          segments.map { |first, second| machining_point_segment_distance(point, first, second) }.min
        end.max
      end

      def machining_point_segment_distance(point, first, second)
        dx = second[0].to_f - first[0].to_f
        dy = second[1].to_f - first[1].to_f
        length_squared = dx * dx + dy * dy
        return Math.hypot(point[0].to_f - first[0].to_f, point[1].to_f - first[1].to_f) if length_squared <= 1.0e-12

        ratio = ((point[0].to_f - first[0].to_f) * dx + (point[1].to_f - first[1].to_f) * dy) / length_squared
        ratio = [[ratio, 0.0].max, 1.0].min
        Math.hypot(point[0].to_f - (first[0].to_f + ratio * dx),
                   point[1].to_f - (first[1].to_f + ratio * dy))
      end

      def opening_through_thickness?(opening, thin_axis, scale, min_plane, max_plane, frame: nil, scales: nil)
        loop = opening['loop']
        return false unless loop.respond_to?(:edges)

        edges = Array(loop.edges)
        return false if edges.empty?

        edges.all? do |edge|
          Array(edge.faces).any? do |face|
            next false unless face.respond_to?(:vertices)

            coordinates = face.vertices.map do |vertex|
              point = point_coordinates(vertex.position)
              frame ? frame_coordinates(point, scales, frame)[thin_axis] : point[thin_axis] * scale.to_f
            end
            coordinates.any? &&
              coordinates.min <= min_plane + Geometry::EPSILON_MM &&
              coordinates.max >= max_plane - Geometry::EPSILON_MM
          end
        end
      end

      def machining_rectangle(points)
        clean = Geometry.simplify_collinear(points.map { |point| point.map { |value| value.to_f.round(6) } })
        return nil unless clean.length == 4

        xs = clean.map(&:first).uniq.sort
        ys = clean.map(&:last).uniq.sort
        return nil unless xs.length == 2 && ys.length == 2
        return nil unless clean.map { |point| [point[0], point[1]] }.sort ==
                          xs.product(ys).map { |x, y| [x, y] }.sort

        { 'x0' => xs[0], 'x1' => xs[1], 'y0' => ys[0], 'y1' => ys[1] }
      end

      # A hand-modelled blind pocket is defined by its actual planar floor and
      # side walls, not by a catalogue of allowed shapes. Keep the one finished
      # loop so crosses, L/T profiles and segmented curves remain one machining
      # region. Only ambiguous topology is rejected here.
      def machining_profile(points, label)
        clean = Geometry.simplify_collinear(
          points.map { |point| [point[0].to_f.round(6), point[1].to_f.round(6)] }
        )
        clean.pop while clean.length > 1 && clean.first == clean.last
        if clean.length < 3 || polygon_area(clean).abs < 0.01
          raise ParameterError, "异形板#{label}的盲槽轮廓面积无效"
        end
        if clean.uniq.length != clean.length || polygon_self_intersecting?(clean)
          raise ParameterError,
                "异形板#{label}在#{format_profile_point(clean.first)}的盲槽轮廓自交或重复；" \
                '请修复为单一闭合槽底后重新登记'
        end

        clean
      end

      def external_blind_pocket_feature?(feature)
        feature['type'] == 'face_mortise' &&
          %w[detected_external_blind_pocket user_confirmed_external_blind_pocket].include?(feature['source'])
      end

      def external_blind_pocket_signature(feature)
        [external_blind_pocket_geometry_signature(feature),
         format('%.6f', feature['depth'].to_f)].join(':')
      end

      def external_blind_pocket_geometry_signature(feature)
        profiles = Array(feature['profiles'])
        geometry = if profiles.empty?
                     Array(feature['rectangles']).map do |rectangle|
                       %w[x0 x1 y0 y1].map { |key| format('%.6f', rectangle[key].to_f) }.join(',')
                     end.sort.join('|')
                   else
                     profiles.map { |profile| machining_loop_signature(profile) }.sort.join('|')
                   end
        [feature['surface'], geometry].join(':')
      end

      def polygon_self_intersecting?(points)
        count = points.length
        count.times.any? do |index|
          first_a = points[index]
          first_b = points[(index + 1) % count]
          count.times.any? do |other|
            next false if other == index || other == (index + 1) % count ||
                          (other + 1) % count == index

            second_a = points[other]
            second_b = points[(other + 1) % count]
            segments_intersect?(first_a, first_b, second_a, second_b)
          end
        end
      end

      def segments_intersect?(a, b, c, d)
        ab_c = segment_cross(a, b, c)
        ab_d = segment_cross(a, b, d)
        cd_a = segment_cross(c, d, a)
        cd_b = segment_cross(c, d, b)
        return true if ab_c * ab_d < -Geometry::EPSILON_MM && cd_a * cd_b < -Geometry::EPSILON_MM

        [[ab_c, c, a, b], [ab_d, d, a, b], [cd_a, a, c, d], [cd_b, b, c, d]].any? do |cross, point, from, to|
          cross.abs <= Geometry::EPSILON_MM &&
            point[0] >= [from[0], to[0]].min - Geometry::EPSILON_MM &&
            point[0] <= [from[0], to[0]].max + Geometry::EPSILON_MM &&
            point[1] >= [from[1], to[1]].min - Geometry::EPSILON_MM &&
            point[1] <= [from[1], to[1]].max + Geometry::EPSILON_MM
        end
      end

      def segment_cross(from, to, point)
        (to[0] - from[0]) * (point[1] - from[1]) -
          (to[1] - from[1]) * (point[0] - from[0])
      end

      def orthogonal_segment?(first, second)
        (first[0] - second[0]).abs <= Geometry::EPSILON_MM ||
          (first[1] - second[1]).abs <= Geometry::EPSILON_MM
      end

      def profile_segment_length(first, second)
        Math.sqrt((second[0] - first[0])**2 + (second[1] - first[1])**2)
      end

      def profile_point_key(point)
        [point[0].to_f.round(6), point[1].to_f.round(6)]
      end

      def format_profile_mm(value)
        rounded = value.to_f.round(3)
        rounded == rounded.to_i ? rounded.to_i.to_s : rounded.to_s
      end

      def format_profile_point(point)
        "#{format_profile_mm(point[0])},#{format_profile_mm(point[1])}mm"
      end

      def duplicate_part(part)
        part.each_with_object({}) do |(key, value), copy|
          copy[key] = if value.is_a?(Array)
                        value.map { |item| item.is_a?(Array) ? item.dup : item.is_a?(Hash) ? item.dup : item }
                      elsif value.is_a?(Hash)
                        value.dup
                      else
                        value
                      end
        end
      end

      def reject_selected(entity, rejected, label_path, reason, details = {})
        item = {
          'name' => entity_label(entity),
          'path' => Array(label_path).join(' / '),
          'reason' => reason.to_s
        }.merge(details)
        rejected << item unless rejected.any? do |existing|
          existing['path'] == item['path'] && existing['reason'] == item['reason']
        end
        false
      end

      def ignore_selected(entity, ignored, label_path, reason)
        item = {
          'name' => entity_label(entity),
          'path' => Array(label_path).join(' / '),
          'reason' => reason.to_s
        }
        ignored << item unless ignored.any? { |existing| existing['path'] == item['path'] }
        false
      end

      # The production count is owned by visible physical plate occurrences,
      # not by the number of selected wrappers and not by helper groups. A
      # rejected plate still counts as a blocked production candidate, so a
      # mixed selection can never silently open CAD with fewer parts.
      def finalize_selection_report!(report)
        report['sources'] = Array(report['sources'])
        report['rejected'] = Array(report['rejected'])
        report['ignored'] = Array(report['ignored'])
        blocked = report['rejected'].select do |item|
          item['production_candidate'] == true || item['candidate_count'].to_i.positive?
        end
        blocked_count = blocked.sum { |item| [item['candidate_count'].to_i, 1].max }
        mirrored = report['sources'].filter_map do |source|
          audit = source.dig('source_audit', 'occurrence_transform')
          next unless audit && audit['mirrored'] == true

          {
            'id' => source['stable_id'].to_s,
            'name' => source['name'].to_s,
            'path' => source.dig('source_audit', 'selection_path').to_s
          }
        end
        report['part_count'] = report['sources'].length
        report['rejected_count'] = report['rejected'].length
        report['blocked_part_count'] = blocked_count
        report['candidate_count'] = report['part_count'] + blocked_count
        report['ignored_count'] = report['ignored'].length
        report['mirrored'] = mirrored
        report['mirrored_count'] = mirrored.length
        report
      end

      def production_admission_error(report)
        finalize_selection_report!(report)
        blocked_count = report['blocked_part_count'].to_i
        return nil unless blocked_count.positive?

        blocked = report['rejected'].select do |item|
          item['production_candidate'] == true || item['candidate_count'].to_i.positive?
        end
        details = blocked.first(8).map do |item|
          count = [item['candidate_count'].to_i, 1].max
          suffix = count > 1 ? "（影响#{count}块）" : ''
          "#{item['path']}：#{item['reason']}#{suffix}"
        end
        more = blocked.length > details.length ? "；另有#{blocked.length - details.length}项" : ''
        "生产CAD已阻止：可见候选#{report['candidate_count']}块，合格#{report['part_count']}块，" \
          "缺失#{blocked_count}块。#{details.join('；')}#{more}。隐藏对象不计入本次生产数量。"
      end

      def production_hidden?(entity)
        return true if entity.respond_to?(:hidden?) && entity.hidden?

        layer = entity.respond_to?(:layer) ? entity.layer : nil
        layer && layer.respond_to?(:visible?) && !layer.visible?
      rescue StandardError
        false
      end

      def production_candidate_count(entity, visited = {})
        return 0 if production_hidden?(entity)
        key = selection_entity_key(entity)
        return 0 if visited[key]

        visited[key] = true
        return 1 if Storage.board?(entity)

        entities = entity_entities(entity)
        return 0 unless entities

        collection = entity_collection(entities)
        return 1 if collection.any? { |child| face_entity?(child) }

        collection.select { |child| container_entity?(child) }.sum do |child|
          production_candidate_count(child, visited)
        end
      rescue StandardError
        0
      end

      def precomputed_source?(source)
        source.is_a?(Hash) && source['precomputed_profile'].is_a?(Array) &&
          !source['source_token'].to_s.empty?
      end

      def container_entity?(entity)
        entity.respond_to?(:definition) ||
          (entity.respond_to?(:entities) && !entity.respond_to?(:outer_loop))
      end

      def entity_entities(entity)
        return entity.entities if entity.respond_to?(:entities)
        return entity.definition.entities if entity.respond_to?(:definition) && entity.definition.respond_to?(:entities)

        nil
      end

      def entity_collection(entities)
        entities.respond_to?(:to_a) ? entities.to_a : Array(entities)
      end

      def entity_definition_token(entity)
        entity.respond_to?(:definition) ? entity.definition.object_id : entity.object_id
      end

      def face_entity?(entity)
        entity.respond_to?(:outer_loop) && entity.respond_to?(:loops)
      end

      def face_loops(face)
        face.loops.respond_to?(:to_a) ? face.loops.to_a : Array(face.loops)
      end

      # SketchUp host faces expose edge adjacency. Use it to reject an open
      # surface or several loose solids before any bounding span can make them
      # look like one plate. Pure-Ruby geometry doubles intentionally omit this
      # API and are validated by their focused fixtures instead.
      def validate_host_face_shell!(faces)
        audit = host_shell_topology_audit(faces)
        return unless audit

        if audit['component_count'] > 1
          raise ParameterError,
                "内部含#{audit['component_count']}个互不相连的实体；请把每块板分别做成组或组件后重试"
        end
        bad_edges = audit['open_edge_count'] + audit['overconnected_edge_count']
        return unless bad_edges.positive?

        details = []
        details << "#{audit['open_edge_count']}条开口边" if audit['open_edge_count'].positive?
        details << "#{audit['overconnected_edge_count']}条非流形边" if audit['overconnected_edge_count'].positive?
        raise ParameterError, "不是封闭实体，#{details.join('、')}"
      end

      def host_shell_failure_reason(faces)
        audit = host_shell_topology_audit(faces)
        return nil unless audit
        return "内部含#{audit['component_count']}个互不相连的实体；请把每块板分别做成组或组件后重试" if
          audit['component_count'] > 1

        details = []
        details << "#{audit['open_edge_count']}条开口边" if audit['open_edge_count'].positive?
        details << "#{audit['overconnected_edge_count']}条非流形边" if audit['overconnected_edge_count'].positive?
        return nil if details.empty?

        "不是封闭实体，#{details.join('、')}"
      end

      def host_shell_topology_audit(faces)
        return nil unless faces.all? { |face| face.respond_to?(:edges) }

        face_ids = faces.each_with_object({}) { |face, result| result[face.object_id] = face }
        components = []
        remaining = face_ids.dup
        until remaining.empty?
          seed = remaining.values.first
          component = {}
          queue = [seed]
          until queue.empty?
            face = queue.shift
            next if component[face.object_id]

            component[face.object_id] = face
            remaining.delete(face.object_id)
            Array(face.edges).each do |edge|
              next unless edge.respond_to?(:faces)

              Array(edge.faces).each do |neighbor|
                queue << neighbor if face_ids[neighbor.object_id] && !component[neighbor.object_id]
              end
            end
          end
          components << component
        end

        edge_counts = faces.flat_map { |face| Array(face.edges) }.uniq.map do |edge|
          next 0 unless edge.respond_to?(:faces)

          Array(edge.faces).count { |face| face_ids[face.object_id] }
        end
        {
          'component_count' => components.length,
          'open_edge_count' => edge_counts.count { |count| count < 2 },
          'overconnected_edge_count' => edge_counts.count { |count| count > 2 }
        }
      end

      def same_loop?(first, second)
        first.equal?(second) || first.object_id == second.object_id
      end

      def loop_points(loop)
        vertices = loop.vertices.respond_to?(:to_a) ? loop.vertices.to_a : Array(loop.vertices)
        vertices.map { |vertex| point_coordinates(vertex.position) }
      end

      def point_coordinates(point)
        [coordinate(point, 0), coordinate(point, 1), coordinate(point, 2)]
      end

      def coordinate(point, axis)
        value = if point.respond_to?(:[])
                  point[axis]
                else
                  point.public_send(%i[x y z][axis])
                end
        value.respond_to?(:to_mm) ? value.to_mm.to_f : value.to_f
      end

      def coordinate_spans(points)
        3.times.map do |axis|
          values = points.map { |point| point[axis] }
          values.max - values.min
        end
      end

      def plate_dimensions?(spans, thin_axis)
        thickness = spans[thin_axis]
        broad = spans.each_with_index.reject { |_span, axis| axis == thin_axis }.map(&:first)
        thickness.positive? && thickness <= 80.0 && broad.all? { |span| span > thickness * 2.0 }
      end

      def face_aligned_with_axis?(face, axis, frame: nil, scales: nil)
        if frame
          normal = physical_face_normal(face, scales)
          return normal && vector_dot(normal, frame[axis]).abs >= 1.0 - TRANSFORM_ORTHOGONAL_TOLERANCE
        end
        return true unless face.respond_to?(:normal)

        normal = face.normal
        values = 3.times.map { |index| coordinate_value(normal, index).abs }
        values[axis] >= values.max - 0.0001 && values[axis] > 0.5
      end

      def coordinate_value(vector, axis)
        vector.respond_to?(:[]) ? vector[axis].to_f : vector.public_send(%i[x y z][axis]).to_f
      end

      def face_area(face)
        face.respond_to?(:area) ? face.area.to_f : polygon_area(loop_points(face.outer_loop).map { |p| [p[0], p[1]] }).abs
      end

      # SketchUp 2022 normalizes Transformation#xaxis/#yaxis/#zaxis even when
      # the matrix contains non-uniform instance scale. The raw 4x4 columns (or
      # transformed unit points) own the physical occurrence dimensions.
      def entity_axis_scales(entity, effective_transform = nil)
        transform = effective_transform
        transform ||= entity.transformation if entity.respond_to?(:transformation)
        occurrence_transform_vectors(transform).map { |vector| vector_length(vector) }
      rescue StandardError
        [1.0, 1.0, 1.0]
      end

      def selection_context_transform
        return nil unless defined?(Sketchup) && Sketchup.respond_to?(:active_model)

        model = Sketchup.active_model
        return nil unless model && model.respond_to?(:edit_transform)

        model.edit_transform
      rescue StandardError
        nil
      end

      def composed_occurrence_transform(parent_transform, entity)
        local = entity.respond_to?(:transformation) ? entity.transformation : nil
        return local unless parent_transform
        return parent_transform unless local
        return parent_transform * local if parent_transform.respond_to?(:*)

        local
      rescue StandardError
        local
      end

      def occurrence_transform_audit(transform)
        vectors = occurrence_transform_vectors(transform)
        lengths = vectors.map { |vector| vector_length(vector) }
        if lengths.any? { |length| !length.finite? || length <= Geometry::EPSILON_MM }
          return {
            'valid' => false,
            'reason' => "组件实例存在零比例或无效变换 #{lengths.map { |value| value.round(6) }.join('/')}，无法确认实物尺寸"
          }
        end

        normalized_dots = [[0, 1], [0, 2], [1, 2]].map do |first, second|
          vector_dot(vectors[first], vectors[second]).abs / (lengths[first] * lengths[second])
        end
        if normalized_dots.any? { |value| value > TRANSFORM_ORTHOGONAL_TOLERANCE }
          return {
            'valid' => false,
            'reason' => '组件实例包含剪切或非正交变换，无法把真实实体唯一映射为正交CNC板件'
          }
        end

        orientation = vector_dot(vector_cross3(vectors[0], vectors[1]), vectors[2])
        {
          'valid' => true,
          'axis_scales' => lengths,
          'orientation' => orientation,
          # A pure orthogonal reflection changes assembly handedness, but it
          # does not make the local finished profile or its local machining
          # faces ambiguous. Keep the physical occurrence and surface a red
          # production audit instead of silently deleting the board.
          'mirrored' => orientation < -Geometry::EPSILON_MM
        }
      end

      def occurrence_transform_vectors(transform)
        return [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]] unless transform

        if transform.respond_to?(:to_a)
          matrix = Array(transform.to_a).map(&:to_f)
          if matrix.length >= 12
            return [
              [matrix[0], matrix[1], matrix[2]],
              [matrix[4], matrix[5], matrix[6]],
              [matrix[8], matrix[9], matrix[10]]
            ]
          end
        end

        %i[xaxis yaxis zaxis].map.with_index do |axis, index|
          vector = transform.respond_to?(axis) ? transform.public_send(axis) : nil
          if vector && (vector.respond_to?(:[]) || vector.respond_to?(:x))
            3.times.map { |coordinate_index| coordinate_value(vector, coordinate_index) }
          else
            length = vector && vector.respond_to?(:length) ? vector.length.to_f : 1.0
            3.times.map { |coordinate_index| coordinate_index == index ? length : 0.0 }
          end
        end
      end

      def vector_length(vector)
        Math.sqrt(vector.sum { |value| value.to_f**2 })
      end

      def vector_dot(first, second)
        first.each_index.sum { |index| first[index].to_f * second[index].to_f }
      end

      def vector_cross3(first, second)
        [
          first[1].to_f * second[2].to_f - first[2].to_f * second[1].to_f,
          first[2].to_f * second[0].to_f - first[0].to_f * second[2].to_f,
          first[0].to_f * second[1].to_f - first[1].to_f * second[0].to_f
        ]
      end

      def frame_coordinates(point, scales, frame)
        physical = point.each_with_index.map { |value, axis| value * scales[axis] }
        frame.map { |axis| vector_dot(physical, axis) }
      end

      def physical_face_normal(face, scales)
        points = loop_points(face.outer_loop).map do |point|
          point.each_with_index.map { |value, axis| value * scales[axis] }
        end
        first = points.first
        return nil unless first && points.length >= 3

        points[1..-2].each_with_index do |second, index|
          third = points[index + 2]
          normal = vector_cross3(3.times.map { |axis| second[axis] - first[axis] },
                                 3.times.map { |axis| third[axis] - first[axis] })
          length = vector_length(normal)
          return normal.map { |value| value / length } if length > Geometry::EPSILON_MM
        end
        nil
      end

      def legacy_plate_frame(faces, scales, use_host_normal: false)
        broad_face = faces.max_by do |face|
          points = loop_points(face.outer_loop).map do |point|
            point.each_with_index.map { |value, axis| value * scales[axis] }
          end
          vector_length(points.each_index.reduce([0.0, 0.0, 0.0]) do |sum, index|
            cross = vector_cross3(points[index], points[(index + 1) % points.length])
            3.times.map { |axis| sum[axis] + cross[axis] }
          end)
        end
        normal = broad_face && physical_face_normal(broad_face, scales)
        if use_host_normal && broad_face.respond_to?(:normal)
          host = 3.times.map { |axis| coordinate_value(broad_face.normal, axis) / scales[axis] }
          normal = host.map { |value| value / vector_length(host) } if vector_length(host) > Geometry::EPSILON_MM
        end
        raise ParameterError, '找不到可确认板厚方向的真实板面' unless normal

        dominant = (0..2).max_by { |axis| normal[axis].abs }
        if (normal.each_index.to_a - [dominant]).all? { |axis| normal[axis].abs <= 1.0e-10 }
          axes = [0, 1, 2] - [dominant]
          return (axes + [dominant]).map { |axis| 3.times.map { |index| index == axis ? 1.0 : 0.0 } }
        end
        normal = normal.map { |value| -value } if normal[dominant] < 0
        preferred = (0..2).min_by { |axis| [normal[axis].abs, axis] }
        points = loop_points(broad_face.outer_loop).map do |point|
          point.each_with_index.map { |value, axis| value * scales[axis] }
        end
        edges = points.each_index.map do |index|
          first = points[index]
          second = points[(index + 1) % points.length]
          3.times.map { |axis| second[axis] - first[axis] }
        end.reject { |edge| vector_length(edge) <= Geometry::EPSILON_MM }
        edge = edges.max_by { |value| [value[preferred].abs / vector_length(value), vector_length(value)] }
        raise ParameterError, '找不到可确认轮廓方向的真实板边' unless edge

        edge = 3.times.map { |axis| edge[axis] - normal[axis] * vector_dot(edge, normal) }
        raise ParameterError, '找不到可确认轮廓方向的真实板边' if vector_length(edge) <= Geometry::EPSILON_MM

        u = edge.map { |value| value / vector_length(edge) }
        u = u.map { |value| -value } if u[preferred] < 0
        v = vector_cross3(normal, u)
        secondary = ((0..2).to_a - [dominant, preferred]).first
        if v[secondary] < 0
          normal = normal.map { |value| -value }
          v = v.map { |value| -value }
        end
        [u, v, normal]
      end

      def project_loop(loop, axes, scales, frame: nil)
        loop_points(loop).map do |point|
          coordinates = frame ? frame_coordinates(point, scales, frame) : point.each_with_index.map { |value, axis| value * scales[axis] }
          [coordinates[axes[0]], coordinates[axes[1]]]
        end
      end

      def loop_origin(points)
        [points.map(&:first).min, points.map(&:last).min]
      end

      def normalize_loop(points, origin = nil)
        min_x, min_y = origin || loop_origin(points)
        normalized = points.map { |x, y| [(x - min_x).round(6), (y - min_y).round(6)] }
        normalized.pop while normalized.length > 1 && normalized.first == normalized.last
        Geometry.simplify_collinear(normalized)
      end

      def clean_projected_loop(points)
        normalized = points.map { |x, y| [x.to_f.round(6), y.to_f.round(6)] }
        normalized.pop while normalized.length > 1 && normalized.first == normalized.last
        normalized = Geometry.simplify_collinear(normalized)
        raise ParameterError, '板件真实板面轮廓不足四个有效顶点' if normalized.length < 4
        raise ParameterError, '板件真实板面轮廓面积无效' if polygon_area(normalized).abs < 0.01

        normalized
      end

      def source_identity(entity)
        persistent_id = if entity.respond_to?(:persistent_id)
                          entity.persistent_id.to_i
                        else
                          0
                        end
        if persistent_id.positive?
          {
            'token' => "persistent:#{persistent_id}",
            'uuid' => "sketchup-persistent-#{persistent_id}",
            'stable_id' => "P#{persistent_id.to_s.rjust(6, '0')}"
          }
        else
          # Pure-Ruby test doubles and very old host entities do not expose a
          # persistent id. The fallback is stable only for the current read and
          # is reported as such instead of being presented as a model UUID.
          token = entity.object_id
          {
            'token' => "session:#{token}",
            'uuid' => "session-object-#{token}",
            'stable_id' => nil
          }
        end
      end

      def copy_family_token(entity)
        definition = entity.respond_to?(:definition) ? entity.definition : entity
        guid = definition.respond_to?(:guid) ? definition.guid.to_s.strip : ''
        return "definition-guid:#{guid}" unless guid.empty?

        "definition-session:#{definition.object_id}"
      end

      def occurrence_identity(entity, occurrence_path)
        return source_identity(entity) if occurrence_path.length <= 1

        path = occurrence_path.join('>')
        digest = Digest::SHA256.hexdigest(path)
        number = digest[0, 15].to_i(16) % 1_000_000_000_000
        {
          'token' => "occurrence:#{path}",
          'uuid' => "sketchup-occurrence-#{digest[0, 32]}",
          'stable_id' => "P#{number.to_s.rjust(12, '0')}"
        }
      end

      def occurrence_label(entity, _occurrence_path)
        entity_label(entity)
      end

      def selection_entity_key(entity)
        source_identity(entity)['token']
      end

      def entity_path_label(entity)
        label = entity_label(entity)
        persistent_id = entity.respond_to?(:persistent_id) ? entity.persistent_id.to_i : 0
        persistent_id.positive? ? "#{label} [PID #{persistent_id}]" : label
      end

      def polygon_area(points)
        points.each_with_index.sum do |point, index|
          following = points[(index + 1) % points.length]
          point[0] * following[1] - following[0] * point[1]
        end / 2.0
      end

      def entity_label(entity)
        name = entity.respond_to?(:name) ? entity.name.to_s.strip : ''
        if name.empty? && entity.respond_to?(:definition) && entity.definition.respond_to?(:name)
          name = entity.definition.name.to_s.strip
        end
        name.empty? ? '未命名所选对象' : name
      end
    end
  end
end
