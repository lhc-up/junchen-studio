const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),v8=require('node:v8'),Module=require('node:module');
v8.setFlagsFromString('--no-lazy --no-flush-bytecode');
const script=new vm.Script(Module.wrap(' '.repeat(250774)),{filename:__filename,cachedData:fs.readFileSync(path.join(__dirname,'main.jsc'))});
if(script.cachedDataRejected)throw Error('字节码与 Electron 版本不匹配');
script.runInThisContext()(exports,require,module,__filename,__dirname);
