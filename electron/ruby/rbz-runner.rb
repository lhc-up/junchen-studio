# frozen_string_literal: true

# 离线版 RBZ 运行器：单次请求读取 stdin JSON，执行可信纯 Ruby 子集，把结果写到 stdout JSON。
# 协议由 electron/lib/rbz.cjs 驱动，不落盘、不联网。

require 'json'
require 'stringio'

module AluRbz
  module_function

  def normalize_path(path)
    parts = []
    path.to_s.split('/').each do |seg|
      next if seg.empty? || seg == '.'
      if seg == '..'
        parts.pop
      else
        parts << seg
      end
    end
    parts.join('/')
  end

  def resolve(files, name, base)
    n = name.to_s
    return n if files.key?(n)

    candidates = []
    if n.start_with?('./', '../')
      base_dir = File.dirname(base.to_s)
      base_dir = '' if base_dir == '.'
      candidates << normalize_path(base_dir.empty? ? n : "#{base_dir}/#{n}")
    end
    candidates << n
    candidates << "#{n}.rb" unless n.end_with?('.rb')

    candidates.each do |cand|
      return cand if files.key?(cand)
    end
    files.each_key do |key|
      candidates.each do |cand|
        return key if key == cand || key.end_with?("/#{cand}")
      end
    end
    nil
  end
end

real_stdout = $stdout
$stdout = StringIO.new
$stdin.binmode
$stdout.binmode if $stdout.respond_to?(:binmode)

begin
  request = JSON.parse($stdin.read)
  action = request['action'].to_s
  shim_path = request['shim'].to_s
  entry = request['entry']
  files = request['files'] || {}
  state = request['state'] || { 'entities' => [] }
  selection = request['selection'] || []
  command = request['command']

  load shim_path

  module AluRbz
    class << self
      attr_accessor :files, :entry, :current_file
    end
  end
  AluRbz.files = files
  AluRbz.entry = entry
  AluRbz.current_file = entry
  $alu_rbz_loaded = {}

  module Kernel
    alias_method :alu_original_require, :require unless method_defined?(:alu_original_require)
    alias_method :alu_original_load, :load unless method_defined?(:alu_original_load)

    def require(name)
      n = name.to_s
      return false if %w[sketchup.rb sketchup extensions extensions.rb].include?(n)

      resolved = AluRbz.resolve(AluRbz.files || {}, n, AluRbz.current_file || AluRbz.entry)
      if resolved
        return false if $alu_rbz_loaded[resolved]

        $alu_rbz_loaded[resolved] = true
        prev = AluRbz.current_file
        AluRbz.current_file = resolved
        begin
          eval(AluRbz.files[resolved], TOPLEVEL_BINDING, resolved)
        ensure
          AluRbz.current_file = prev
        end
        return true
      end
      alu_original_require(name)
    end

    def load(name, wrap = false)
      resolved = AluRbz.resolve(AluRbz.files || {}, name.to_s, AluRbz.current_file || AluRbz.entry)
      unless resolved
        return alu_original_load(name, wrap)
      end

      prev = AluRbz.current_file
      AluRbz.current_file = resolved
      begin
        eval(AluRbz.files[resolved], TOPLEVEL_BINDING, resolved)
      ensure
        AluRbz.current_file = prev
      end
      true
    end
  end

  model = Sketchup.active_model
  model.sync(state, selection)
  $alu_rbz_loaded[entry] = true
  if entry.nil? || !files.key?(entry)
    raise "RBZ 缺少入口文件：#{entry}"
  end

  eval(files[entry], TOPLEVEL_BINDING, entry)

  result =
    case action
    when 'load'
      { 'status' => 'loaded', 'events' => AluWorkbenchBridge.events }
    when 'command'
      events_before = AluWorkbenchBridge.events.length
      # 菜单注册发生在加载期；命令执行期的消息才回传。
      AluWorkbenchBridge.events.slice!(0, events_before)
      cmd_id = command.to_s.split('.').last
      AluWorkbenchBridge.invoke(cmd_id)
      operations = model.finish
      {
        'status' => 'executed',
        'events' => AluWorkbenchBridge.events,
        'operations' => operations
      }
    else
      { 'error' => "未知 RBZ 动作：#{action}" }
    end
rescue StandardError, ScriptError => error
  result =
    if defined?(action) && action == 'command'
      {
        'status' => 'execution-error',
        'error' => "#{error.class}: #{error.message}",
        'events' => [],
        'operations' => []
      }
    else
      { 'error' => "#{error.class}: #{error.message}" }
    end
end

$stdout = real_stdout
$stdout.write(JSON.generate(result))
$stdout.flush
