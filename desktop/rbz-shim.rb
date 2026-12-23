require 'json'
require 'securerandom'
module AluWorkbenchBridge
  @callbacks={}; @events=[]; @loaded={}
  class << self
    attr_accessor :events
    def register(menu,name,block)
      raise '菜单项需要回调' unless block
      id=(@callbacks.length+1).to_s; @callbacks[id]=block
      @events << {type:'command',payload:{id:id,menu:menu,name:name.to_s}}; id
    end
    def invoke(id); @callbacks.fetch(id).call; end
    def loaded?(file); @loaded[file]; end
    def loaded(file); @loaded[file]=true; end
  end
end
def file_loaded?(file); AluWorkbenchBridge.loaded?(file); end
def file_loaded(file); AluWorkbenchBridge.loaded(file); end
class Numeric
  def mm; to_f/25.4; end
  def cm; to_f/2.54; end
  def m; to_f/0.0254; end
  def inch; to_f; end
  alias inches inch
  def degrees; to_f*Math::PI/180; end
  def radians; to_f; end
end
module UI
  class Menu
    def initialize(name); @name=name; end
    def add_item(name,&block); AluWorkbenchBridge.register(@name,name,block); end
    def add_submenu(name); Menu.new(@name+'/'+name.to_s); end
  end
  def self.menu(name); Menu.new(name.to_s); end
  def self.messagebox(text,*); AluWorkbenchBridge.events << {type:'message',payload:{text:text.to_s}}; 1; end
end
module Geom
  class Point3d
    attr_accessor :x,:y,:z
    def initialize(*args); a=args.length==1 ? (args[0].respond_to?(:to_a) ? args[0].to_a : [args[0],0,0]) : args; @x,@y,@z=(a+[0,0,0]).take(3).map(&:to_f); end
    def to_a; [@x,@y,@z]; end
    def distance(other); Math.sqrt(to_a.zip(Point3d.new(other).to_a).sum{|a,b|(a-b)**2}); end
    def transform(t); Point3d.new(t.apply(to_a)); end
    def +(v); Point3d.new(to_a.zip(v.to_a).map{|a,b|a+b}); end
    def -(v); Vector3d.new(to_a.zip(v.to_a).map{|a,b|a-b}); end
  end
  class Vector3d < Point3d
    def transform(t); t*self; end
    def length; Math.sqrt(to_a.sum{|v|v*v}); end
    def normalize; raise '零向量' if length==0; Vector3d.new(to_a.map{|v|v/length}); end
    def normalize!; n=normalize; @x,@y,@z=n.to_a; self; end
    def dot(v); to_a.zip(v.to_a).sum{|a,b|a*b}; end
    def cross(v); Vector3d.new(@y*v.z-@z*v.y,@z*v.x-@x*v.z,@x*v.y-@y*v.x); end
  end
  class Transformation
    def initialize(array=nil); @matrix=array ? array.to_a.map(&:to_f) : [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]; raise '变换矩阵需要16项' unless @matrix.length==16; end
    def to_a; @matrix.dup; end
    def *(other)
      return Vector3d.new((0...3).map{|r|@matrix[r]*other.x+@matrix[4+r]*other.y+@matrix[8+r]*other.z}) if other.is_a?(Vector3d)
      return Point3d.new(apply(other.to_a)) if other.is_a?(Point3d)
      b=other.to_a; Transformation.new((0...16).map{|i|r=i%4;c=i/4;(0...4).sum{|k|@matrix[k*4+r]*b[c*4+k]}})
    end
    def apply(v); (0...3).map{|r|@matrix[r]*v[0]+@matrix[4+r]*v[1]+@matrix[8+r]*v[2]+@matrix[12+r]}; end
    def origin; Point3d.new(@matrix[12,3]); end
    def self.translation(vector); t=new; a=t.to_a;a[12,3]=vector.to_a.map(&:to_f);new(a); end
    def self.rotation(point,axis,angle)
      x,y,z=Vector3d.new(axis).normalize.to_a;c=Math.cos(angle);s=Math.sin(angle);v=1-c
      r=new([x*x*v+c,y*x*v+z*s,z*x*v-y*s,0,x*y*v-z*s,y*y*v+c,z*y*v+x*s,0,x*z*v+y*s,y*z*v-x*s,z*z*v+c,0,0,0,0,1]);p=Point3d.new(point).to_a
      translation(p)*r*translation(p.map{|n|-n})
    end
  end
end
ORIGIN=Geom::Point3d.new(0,0,0)
X_AXIS=Geom::Vector3d.new(1,0,0);Y_AXIS=Geom::Vector3d.new(0,1,0);Z_AXIS=Geom::Vector3d.new(0,0,1)
module Sketchup
  class Color
    def initialize(*value)
      if value.length==1 && value[0].is_a?(String)
        names={'red'=>'#ff0000','green'=>'#008000','blue'=>'#0000ff','black'=>'#000000','white'=>'#ffffff','yellow'=>'#ffff00'};@hex=names[value[0].downcase]||value[0];raise '不支持的颜色' unless @hex.match?(/\A#[a-f\d]{6}\z/i)
      else
        a=value.length==1 ? value[0].to_a : value;raise '颜色需要RGB' unless a.length>=3;@hex='#'+a.take(3).map{|n|raise 'RGB范围无效' unless (0..255).cover?(n);n.to_i.to_s(16).rjust(2,'0')}.join
      end
    end
    def to_s; @hex; end
    def to_a; @hex[1..].scan(/../).map{|h|h.to_i(16)}; end
  end
  class Entity
    attr_reader :entityID
    def initialize(model,id); @model=model;@entityID=id; end
    alias persistent_id entityID
    def data; @model.state.fetch('entities').find{|e|e['id']==@entityID} || (raise '对象已失效'); end
    def typename; return data['depth'].abs<1e-8 ? 'Face' : 'Group' if data['type']=='face'; {'component'=>'ComponentInstance','line'=>'Edge','panel'=>'Group','dimension'=>'DimensionLinear'}.fetch(data['type']); end
    def valid?; @model.state['entities'].any?{|e|e['id']==@entityID}; end
    def name; data['name']; end
    def transformation
      return @model.transforms[@entityID] if @model.transforms[@entityID]
      x,y,z,w=data['quaternion'];p=data['position'].map{|n|n/25.4};Geom::Transformation.new([1-2*y*y-2*z*z,2*x*y+2*w*z,2*x*z-2*w*y,0,2*x*y-2*w*z,1-2*x*x-2*z*z,2*y*z+2*w*x,0,2*x*z+2*w*y,2*y*z-2*w*x,1-2*x*x-2*y*y,0,*p,1])
    end
    def transform!(transformation); @model.edit(type:'transform',ids:[@entityID],matrix:transformation.to_a); self; end
    def material; data['materialId']; end
    def material=(value); @model.edit(type:'material',id:@entityID,material:value.respond_to?(:name) ? value.name : value); end
  end
  class Selection
    include Enumerable
    def initialize(model); @model=model; end
    def each; return enum_for(:each) unless block_given?;@model.ids.each{|id|yield Entity.new(@model,id)};self; end
    def length; @model.ids.length; end
    alias count length
    def empty?; length==0; end
    def [](i); to_a[i]; end
  end
  class Entities
    include Enumerable
    def initialize(model); @model=model; end
    def each; return enum_for(:each) unless block_given?;@model.state['entities'].each{|e|yield Entity.new(@model,e['id'])};self; end
    def length; @model.state['entities'].length; end
    alias count length
    def [](i); to_a[i]; end
    def add_line(a,b)
      id='rbz-'+SecureRandom.uuid;@model.edit(type:'line',id:id,a:Geom::Point3d.new(a).to_a,b:Geom::Point3d.new(b).to_a);Entity.new(@model,id)
    end
    def add_edges(*points); points.each_cons(2).map{|a,b|add_line(a,b)}; end
    def transform_entities(t,items); @model.edit(type:'transform',ids:Array(items).map(&:entityID),matrix:t.to_a); true; end
  end
  class Material
    attr_reader :name
    def initialize(model,name); @model=model;@name=name; end
    def color=(value); color=value.is_a?(Color) ? value : Color.new(value);@model.edit(type:'material-register',material:{id:@name,name:@name,color:color.to_s}); end
  end
  class Materials
    def initialize(model); @model=model; end
    def add(name); name='rbz-'+name.to_s.downcase.gsub(/[^a-z0-9._-]/,'-');Material.new(@model,name[0,64]); end
    def [](name); Material.new(@model,name); end
  end
  class Model
    attr_reader :state,:ids,:operations,:transforms
    def initialize; sync({'entities'=>[],'materials'=>[]},[]); end
    def sync(state,ids); @state=state;@ids=ids;@operations=[];@pending=nil;@transforms={}; end
    def entities; Entities.new(self); end
    def selection; Selection.new(self); end
    def materials; Materials.new(self); end
    def start_operation(*); raise '不能嵌套operation' if @pending;@backup=JSON.parse(JSON.generate(@state));@backup_transforms=@transforms.dup;@pending=[];true; end
    def edit(operation)
      raise '编辑必须位于start_operation/commit_operation内' unless @pending
      case operation[:type]
      when 'line'
        a=operation[:a];b=operation[:b];@state['entities'] << {'id'=>operation[:id],'type'=>'line','name'=>'RBZ线段','position'=>a.map{|n|n*25.4},'end'=>a.zip(b).map{|x,y|(y-x)*25.4},'quaternion'=>[0,0,0,1]}
      when 'transform'
        operation[:ids].each do |id|
          entity=Entity.new(self,id);@transforms[id]=Geom::Transformation.new(operation[:matrix])*entity.transformation
          entity.data['position']=@transforms[id].origin.to_a.map{|n|n*25.4}
        end
      when 'material'; Entity.new(self,operation[:id]).data['materialId']=operation[:material]
      when 'material-register';@state['materials'][operation[:material][:id]]=operation[:material]
      end
      @pending << operation
    end
    def commit_operation; raise '没有活动operation' unless @pending;@operations.concat(@pending);@pending=nil;true; end
    def abort_operation; if @pending;@state=@backup;@transforms=@backup_transforms;@pending=nil;end;true; end
    def finish; raise 'operation尚未提交' if @pending; @operations; end
  end
  def self.active_model; @model ||= Model.new; end
end
