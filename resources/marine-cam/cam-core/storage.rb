# frozen_string_literal: true

require 'json'

module OceanBoard
  module Joinery
    module Storage
      DICTIONARY = 'OceanBoardJoinery'.freeze
      module_function

      def board?(instance)
        instance.respond_to?(:definition) && instance.definition &&
          instance.definition.get_attribute(DICTIONARY, 'kind') == 'board'
      end

      def read_board(definition)
        Core.validate_board(
          'length' => definition.get_attribute(DICTIONARY, 'length', Core::DEFAULTS['length']),
          'width' => definition.get_attribute(DICTIONARY, 'width', Core::DEFAULTS['width']),
          'thickness' => definition.get_attribute(DICTIONARY, 'thickness', Core::DEFAULTS['thickness']),
          'cutter_diameter' => definition.get_attribute(DICTIONARY, 'cutter_diameter', Core::DEFAULTS['cutter_diameter']),
          'fit_clearance' => definition.get_attribute(DICTIONARY, 'fit_clearance', Core::DEFAULTS['fit_clearance']),
          'min_wall' => definition.get_attribute(DICTIONARY, 'min_wall', Core::DEFAULTS['min_wall'])
        )
      end

      def write_board(definition, board)
        definition.set_attribute(DICTIONARY, 'kind', 'board')
        definition.set_attribute(DICTIONARY, 'schema_version', SCHEMA_VERSION)
        board.each { |key, value| definition.set_attribute(DICTIONARY, key, value) }
      end

      def read_role(instance)
        instance_role = instance.get_attribute(DICTIONARY, 'role', nil) if instance.respond_to?(:get_attribute)
        definition_role = instance.definition.get_attribute(DICTIONARY, 'role', 'generic')
        Cabinet.validate_role(instance_role || definition_role)
      end

      def write_role(instance, role)
        resolved = Cabinet.validate_role(role)
        instance.set_attribute(DICTIONARY, 'role', resolved)
        instance.definition.set_attribute(DICTIONARY, 'role', resolved)
        resolved
      end

      def read_features(definition)
        JSON.parse(definition.get_attribute(DICTIONARY, 'features_json', '[]'))
      rescue JSON::ParserError
        raise ParameterError, '加工特征数据损坏，无法重建'
      end

      def write_features(definition, features)
        definition.set_attribute(DICTIONARY, 'features_json', JSON.generate(features))
      end

      def read_board_profile(definition)
        raw = definition.get_attribute(DICTIONARY, 'base_profile_json', nil)
        return nil if raw.to_s.empty?

        BoardProfile.normalize(JSON.parse(raw))
      rescue JSON::ParserError
        raise ParameterError, '板件真实基础轮廓数据损坏，无法重建'
      end

      def write_board_profile(definition, profile)
        normalized = BoardProfile.normalize(profile)
        definition.set_attribute(DICTIONARY, 'base_profile_json', JSON.generate(normalized))
        definition.set_attribute(DICTIONARY, 'base_profile_uuid', normalized['profile_uuid'])
        normalized
      end

      def clear_board_profile(definition)
        definition.delete_attribute(DICTIONARY, 'base_profile_json') if definition.respond_to?(:delete_attribute)
        definition.delete_attribute(DICTIONARY, 'base_profile_uuid') if definition.respond_to?(:delete_attribute)
        clear_rendered_profile_signature(definition)
      end

      def read_rendered_profile_signature(definition)
        value = definition.get_attribute(DICTIONARY, 'rendered_profile_signature', nil)
        value.to_s.empty? ? nil : value.to_s
      end

      def write_rendered_profile_signature(definition, signature)
        value = signature.to_s
        raise ParameterError, '板件成品轮廓签名不能为空' if value.empty?

        definition.set_attribute(DICTIONARY, 'rendered_profile_signature', value)
        value
      end

      def clear_rendered_profile_signature(definition)
        definition.delete_attribute(DICTIONARY, 'rendered_profile_signature') if definition.respond_to?(:delete_attribute)
      end

      def pegboard?(definition)
        definition.get_attribute(DICTIONARY, 'board_subtype', '') == 'pegboard'
      end

      def write_pegboard(definition, parameters)
        definition.set_attribute(DICTIONARY, 'board_subtype', 'pegboard')
        definition.set_attribute(DICTIONARY, 'pegboard_json', JSON.generate(parameters))
        Pegboard.summary(parameters).each do |key, value|
          definition.set_attribute(DICTIONARY, "pegboard_#{key}", value)
        end
      end

      def read_pegboard(definition)
        return nil unless pegboard?(definition)

        Pegboard.normalize(JSON.parse(definition.get_attribute(DICTIONARY, 'pegboard_json', '{}')))
      rescue JSON::ParserError
        raise ParameterError, '洞洞板参数数据损坏，无法重建'
      end

      def door?(definition)
        definition.get_attribute(DICTIONARY, 'board_subtype', '') == 'door'
      end

      def write_door(definition, parameters)
        normalized = Door.normalize(parameters)
        definition.set_attribute(DICTIONARY, 'board_subtype', 'door')
        definition.set_attribute(DICTIONARY, 'door_json', JSON.generate(normalized))
        Door.summary(normalized).each do |key, value|
          definition.set_attribute(DICTIONARY, "door_#{key}", value)
        end
      end

      def read_door(definition)
        return nil unless door?(definition)

        Door.normalize(JSON.parse(definition.get_attribute(DICTIONARY, 'door_json', '{}')))
      rescue JSON::ParserError
        raise ParameterError, '柜门参数数据损坏，无法重建'
      end

      def write_door_binding(definition, binding)
        definition.set_attribute(DICTIONARY, 'door_binding_json', JSON.generate(Door.normalize_binding(binding)))
      end

      def read_door_binding(definition)
        raw = definition.get_attribute(DICTIONARY, 'door_binding_json', nil)
        return nil if raw.to_s.empty?

        Door.normalize_binding(JSON.parse(raw))
      rescue JSON::ParserError
        raise ParameterError, '柜门整柜联动数据损坏，无法重建'
      end

      def clear_door_binding(definition)
        definition.delete_attribute(DICTIONARY, 'door_binding_json') if definition.respond_to?(:delete_attribute)
      end

      # 柜门有自己的精确开口算法；抽屉和其他插件部件则通过这一份附件关系
      # 归属于整柜。关系只保存参数、角色和局部坐标，不保存 Face/Edge ID。
      def write_cabinet_accessory(definition, binding)
        normalized = normalize_cabinet_accessory(binding)
        definition.set_attribute(DICTIONARY, 'cabinet_accessory_json', JSON.generate(normalized))
        normalized
      end

      def read_cabinet_accessory(definition)
        raw = definition.get_attribute(DICTIONARY, 'cabinet_accessory_json', nil)
        return nil if raw.to_s.empty?

        normalize_cabinet_accessory(JSON.parse(raw))
      rescue JSON::ParserError
        raise ParameterError, '整柜附件联动数据损坏，无法重建'
      end

      def clear_cabinet_accessory(definition)
        definition.delete_attribute(DICTIONARY, 'cabinet_accessory_json') if definition.respond_to?(:delete_attribute)
      end

      def normalize_cabinet_accessory(value)
        source = Core.stringify_keys(value || {})
        cabinet_uuid = source['cabinet_uuid'].to_s
        accessory_uuid = source['accessory_uuid'].to_s
        accessory_type = source['accessory_type'].to_s
        role = source['member_role'].to_s
        raise ParameterError, '整柜附件缺少柜体编号' if cabinet_uuid.empty?
        raise ParameterError, '整柜附件缺少附件编号' if accessory_uuid.empty?
        raise ParameterError, '整柜附件类型无效' unless %w[drawer door board pegboard].include?(accessory_type)
        raise ParameterError, '整柜附件缺少成员角色' if role.empty?

        origin = Array(source['local_origin']).map { |item| Float(item) }
        axes = Array(source['local_axes']).map do |axis|
          Array(axis).map { |item| Float(item) }
        end
        raise ParameterError, '整柜附件局部坐标无效' unless origin.length == 3 && axes.length == 3 && axes.all? { |axis| axis.length == 3 }

        {
          'cabinet_uuid' => cabinet_uuid,
          'accessory_uuid' => accessory_uuid,
          'accessory_type' => accessory_type,
          'member_role' => role,
          'local_origin' => origin,
          'local_axes' => axes,
          'base_cabinet' => Cabinet.normalize_parameters(source['base_cabinet'] || {}),
          'parameters' => Core.stringify_keys(source['parameters'] || {}),
          'layout' => Core.stringify_keys(source['layout'] || {})
        }
      rescue ArgumentError, TypeError
        raise ParameterError, '整柜附件联动数据无效'
      end

      def write_material(definition, settings)
        definition.set_attribute(DICTIONARY, 'material_json', JSON.generate(Materials.normalize(settings)))
      end

      def read_material(definition)
        raw = definition.get_attribute(DICTIONARY, 'material_json', nil)
        return nil if raw.to_s.empty?

        Materials.normalize(JSON.parse(raw))
      rescue JSON::ParserError
        raise ParameterError, '板件材质参数损坏，无法读取'
      end

      def write_assembly(definition, kind, parameters)
        definition.set_attribute(DICTIONARY, 'assembly_kind', kind.to_s)
        definition.set_attribute(DICTIONARY, 'assembly_json', JSON.generate(parameters))
      end

      def read_assembly(definition)
        {
          'kind' => definition.get_attribute(DICTIONARY, 'assembly_kind', ''),
          'parameters' => JSON.parse(definition.get_attribute(DICTIONARY, 'assembly_json', '{}'))
        }
      rescue JSON::ParserError
        raise ParameterError, '组合参数数据损坏，无法读取'
      end

      def write_drawer_member(definition, drawer_uuid, member_role, parameters)
        payload = {
          'drawer_uuid' => drawer_uuid.to_s,
          'member_role' => member_role.to_s,
          'parameters' => Core.stringify_keys(parameters || {})
        }
        raise ParameterError, '抽屉成员缺少抽屉编号' if payload['drawer_uuid'].empty?
        raise ParameterError, '抽屉成员缺少角色' if payload['member_role'].empty?
        definition.set_attribute(DICTIONARY, 'drawer_member_json', JSON.generate(payload))
        payload
      end

      def read_drawer_member(definition)
        raw = definition.get_attribute(DICTIONARY, 'drawer_member_json', nil)
        return nil if raw.to_s.empty?

        source = Core.stringify_keys(JSON.parse(raw))
        raise ParameterError, '抽屉成员编号损坏' if source['drawer_uuid'].to_s.empty?
        raise ParameterError, '抽屉成员角色损坏' if source['member_role'].to_s.empty?
        {
          'drawer_uuid' => source['drawer_uuid'].to_s,
          'member_role' => source['member_role'].to_s,
          'parameters' => Core.stringify_keys(source['parameters'] || {})
        }
      rescue JSON::ParserError
        raise ParameterError, '抽屉成员数据损坏，无法联动'
      end

      def write_assembly_member(instance, record, member_key)
        payload = JSON.generate(record)
        key = member_key.to_s
        raise ParameterError, '整柜成员缺少稳定编号' if key.empty?
        instance.set_attribute(DICTIONARY, 'assembly_record_json', payload)
        instance.set_attribute(DICTIONARY, 'assembly_member_key', key)
        instance.definition.set_attribute(DICTIONARY, 'assembly_record_json', payload)
        instance.definition.set_attribute(DICTIONARY, 'assembly_member_key', key)
        write_assembly(instance.definition, record['kind'], record['parameters'])
        key
      end

      def read_assembly_member(instance)
        return nil unless instance.respond_to?(:definition)
        raw = instance.get_attribute(DICTIONARY, 'assembly_record_json', nil)
        raw = instance.definition.get_attribute(DICTIONARY, 'assembly_record_json', nil) if raw.to_s.empty?
        return nil if raw.to_s.empty?
        key = instance.get_attribute(DICTIONARY, 'assembly_member_key', nil)
        key = instance.definition.get_attribute(DICTIONARY, 'assembly_member_key', nil) if key.to_s.empty?
        raise ParameterError, '整柜成员编号丢失，无法参数化重建' if key.to_s.empty?
        { 'record' => AssemblyManager.normalize_record(JSON.parse(raw)), 'member_key' => key.to_s }
      rescue JSON::ParserError
        raise ParameterError, '整柜参数数据损坏，无法读取'
      end

      # A copied SketchUp instance keeps the canonical assembly member key.
      # This optional, instance-only alias gives the moved-shelf workflow a
      # stable occurrence label without changing the cabinet definition key,
      # joint routes, or production-CAD identity.
      def write_assembly_occurrence_key(instance, key)
        raise ParameterError, '整柜成员实例缺少可写入的编号' unless instance.respond_to?(:set_attribute)

        value = key.to_s
        if value.empty?
          instance.delete_attribute(DICTIONARY, 'assembly_occurrence_key') if instance.respond_to?(:delete_attribute)
          nil
        else
          instance.set_attribute(DICTIONARY, 'assembly_occurrence_key', value)
          value
        end
      end

      def read_assembly_occurrence_key(instance)
        return nil unless instance.respond_to?(:get_attribute)

        value = instance.get_attribute(DICTIONARY, 'assembly_occurrence_key', nil)
        value.to_s.empty? ? nil : value.to_s
      end

      def clear_assembly_member(instance)
        %w[assembly_record_json assembly_member_key].each do |key|
          instance.delete_attribute(DICTIONARY, key) if instance.respond_to?(:delete_attribute)
          instance.definition.delete_attribute(DICTIONARY, key) if instance.definition.respond_to?(:delete_attribute)
        end
        instance.delete_attribute(DICTIONARY, 'assembly_occurrence_key') if instance.respond_to?(:delete_attribute)
      end
    end
  end
end
