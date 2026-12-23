# frozen_string_literal: true
require 'json'
require 'digest'
require_relative 'cam-core/production_exporter'
require_relative 'cam-core/cam/prepared_job_compiler'
require_relative 'cam-core/cam/toolpath_planner'
require_relative 'cam-core/cam/nc_postprocessor'

STDIN.set_encoding(Encoding::UTF_8)
STDOUT.set_encoding(Encoding::UTF_8)
STDERR.set_encoding(Encoding::UTF_8)

def layer_for(operation)
  return 'THROUGH_CUT' if operation.fetch('through', false)
  depth = format('%.3f', operation.fetch('depth')).sub(/0+\z/, '').sub(/\.\z/, '')
  whole, fraction = depth.split('.')
  "POCKET_D#{whole}_#{fraction || '0'}"
end

def prepare_board(board, settings)
  cutting = board.fetch('cutting')
  raise OceanBoard::Joinery::ParameterError, '非核验抽屉板禁止自动清角' unless cutting['source'] == 'verified-wood-drawer'
  outline = board.fetch('polygon')
  bounds = board.fetch('bounds')
  machine = OceanBoard::Joinery::ProductionExporter
  opts = machine.normalize_options(
    'sheet_width' => 1_000_000, 'sheet_height' => 1_000_000,
    'cutter_diameter' => settings.fetch('cutterDiameter'),
    'dogbone_radius' => settings.fetch('dogboneRadius'),
    'dogbone' => settings.fetch('dogbone') && cutting.fetch('dogbone'),
    'pocket_dogbone' => settings.fetch('pocketDogbone') && cutting.fetch('pocketDogbone'),
    'apply_mortise_allowance' => false, 'smooth_curves' => false
  )
  features = Array(cutting['joineryCorners']).each_with_index.map do |corner, index|
    {'type' => 'registered_profile_corner', 'uuid' => "#{board.fetch('id')}:joinery:#{index}", 'corner' => corner}
  end
  holes = Array(board['holes']).map.with_index do |ring, index|
    {'kind' => 'polyline', 'layer' => 'THROUGH_CUT', 'points' => ring,
     'feature_uuid' => "#{board.fetch('id')}:hole:#{index}"}
  end
  operations = Array(board['operations']).map do |operation|
    raise OceanBoard::Joinery::ParameterError, '核验抽屉出现未映射工序' unless operation['kind'] == 'pocket' && operation['polygon']
    {'kind' => 'polyline', 'layer' => layer_for(operation), 'points' => operation.fetch('polygon'),
     'operation' => 'mortise', 'feature_uuid' => operation.fetch('id'), 'face' => operation.fetch('face')}
  end
  part = {'id' => board.fetch('id'), 'name' => board.fetch('name'),
          'board' => {'length' => bounds.fetch('width'), 'width' => bounds.fetch('height'),
                      'thickness' => board.fetch('thickness'), 'cutter_diameter' => settings.fetch('cutterDiameter')},
          'profile_closed' => true, 'precomputed_profile' => outline, 'precomputed_cuts' => holes + operations,
          'features' => features, 'source_kind' => 'verified_wood_drawer', 'source_uuid' => cutting['sourceProfile']}
  result = machine.prepare_part(part, opts)
  {'id' => board.fetch('id'), 'polygon' => result.fetch('profile'), 'profileBulges' => result.fetch('profile_bulges'),
   'profileDogboneCount' => result.fetch('profile_dogbone_count'),
   'profileDogboneArcIndices' => result.fetch('profile_dogbone_arc_indices'),
   'profileDogboneRadius' => result['profile_dogbone_radius'],
   'cuts' => result.fetch('cuts').map do |cut|
     {'layer' => cut.fetch('layer'), 'polygon' => cut.fetch('points'), 'bulges' => cut['bulges'] || Array.new(cut.fetch('points').length, 0.0),
      'dogboneCount' => cut['dogbone_count'] || 0, 'dogboneArcIndices' => cut['dogbone_arc_indices'] || [],
      'dogboneRadius' => cut['dogbone_radius'], 'featureUuid' => cut['feature_uuid'],
      'face' => cut['face'], 'innerProfiles' => cut['inner_profiles']}
   end}
end

begin
  request = JSON.parse(STDIN.read)
  action = request.fetch('action')
  result = case action
           when 'prepare'
             settings = request.fetch('machining')
             {'contours' => request.fetch('boards').map { |board| prepare_board(board, settings) }}
           when 'nc'
             profile = OceanBoard::Joinery::Cam::MachineProfile.build(request.fetch('machineProfile'))
             prepared = OceanBoard::Joinery::Cam::PreparedJobCompiler.compile(request.fetch('preview'), profile)
             planned = OceanBoard::Joinery::Cam::ToolpathPlanner.plan(prepared, profile)
             files = OceanBoard::Joinery::Cam::NcPostprocessor.build_files(planned, profile,
               basename: request.fetch('basename', '海洋板加工'))
             {'prepared' => prepared, 'toolpath' => planned, 'files' => files}
           when 'validate_profile'
             {'profile' => OceanBoard::Joinery::Cam::MachineProfile.build(request.fetch('machineProfile'))}
           when 'nest'
             packing = OceanBoard::Joinery::ProductionExporter
             {'groups' => request.fetch('groups').map do |group|
               size = group.fetch('stock')
               settings = packing.normalize_options(
                 'sheet_width' => size.fetch('width'), 'sheet_height' => size.fetch('height'),
                 'edge_margin' => request.fetch('edgeMargin'), 'part_gap' => request.fetch('partGap'),
                 'allow_rotation' => group.fetch('allowRotation'), 'dogbone' => false,
                 'pocket_dogbone' => false, 'apply_mortise_allowance' => false
               )
               parts = group.fetch('boards').map do |board|
                 {'id' => board.fetch('id'), 'width' => board.fetch('width'), 'height' => board.fetch('height'),
                  'allow_rotation' => board.fetch('allowRotation', group.fetch('allowRotation'))}
               end
               placements, sheets = packing.nest_same_thickness(parts, settings)
               {'placements' => placements.map { |p| {'id' => p.fetch('part').fetch('id'), 'sheet' => p.fetch('sheet'), 'x' => p.fetch('x'), 'y' => p.fetch('y'), 'rotation' => p.fetch('rotated') ? 90 : 0} },
                'sheets' => sheets.map { |sheet| {'index' => sheet.fetch('index'), 'x' => sheet.fetch('x'), 'y' => sheet.fetch('y'), 'width' => sheet.fetch('width'), 'height' => sheet.fetch('height')} }}
             end}
           else
             raise OceanBoard::Joinery::ParameterError, '未知加工操作'
           end
  STDOUT.write(JSON.generate(result))
rescue OceanBoard::Joinery::ParameterError, KeyError, ArgumentError, JSON::ParserError => error
  STDOUT.write(JSON.generate({'error' => error.message}))
  exit 1
end
