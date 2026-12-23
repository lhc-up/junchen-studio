export function activate(api){
  let output=null;
  const update=()=>{if(output)output.textContent='选中 '+api.document.selection().length+' 个对象；工程共 '+api.document.read().entities.length+' 个对象。';};
  api.registerPanel({id:'selection-report.panel',title:'选择报告',render(container){output=document.createElement('p');container.append(output);update();}});
  api.on('selection',update);api.on('change',update);
  api.registerCommand({id:'selection-report.inspect',label:'查看选中对象',execute:()=>api.ui.message(JSON.stringify(api.document.selection()))});
  return ()=>{output=null;};
}
