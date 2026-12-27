// Atajos para escribir el guion.
window.K = {
  say:(who,t)=>({k:'say',who,t}),
  n:t=>({k:'say',who:'',t}),
  bg:id=>({k:'bg',id}),
  cast:(...c)=>({k:'cast',c}),
  card:t=>({k:'card',t}),
  fx:f=>({k:'fx',f}),
  sfx:id=>({k:'sfx',id}),
  set:o=>({k:'set',o}),
  add:o=>({k:'add',o}),
  cel:(v,why)=>({k:'cel',v,why}),
  mem:(id,t)=>({k:'mem',id,t}),
  ask:(...o)=>({k:'ask',o}),
  opt:(t,go,extra)=>Object.assign({t,go:go||[]},extra||{}),
  si:(c,a,b)=>({k:'if',c,a:a||[],b:b||[]}),
  goto:s=>({k:'goto',s}),
  end:id=>({k:'end',id})
};
