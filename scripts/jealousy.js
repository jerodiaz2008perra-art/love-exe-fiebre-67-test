window.Jealousy=(()=>{
 const $=id=>document.getElementById(id);
 const NAMES=['Tranquila','Inquietud','Sospechas','Obsesión','Peligro','COLAPSO'];
 const level=v=>v>=100?5:v>=80?4:Math.floor(v/20);
 function paint(v){
  const l=level(v);$('game').dataset.nivel=l;Sound.level(l);
  $('jfill').style.width=v+'%';$('jfill').style.background=['#ff9ec4','#ff6f9f','#ff4570','#ec1c47','#c4001f','#ff0000'][l];
  $('jval').textContent=v+'% · '+NAMES[l];$('jbar').className=l===4?'critico':l===5?'colapso':'';
  $('jname').textContent=l===5?'J̷E̷A̷L̷O̷U̷S̷Y̷':'JEALOUSY.exe';
 }
 function change(state,v,why){
  const before=state.j;state.j=Math.max(0,Math.min(100,state.j+v));
  state.log.push({v,why,total:state.j});paint(state.j);
  return `${v>0?'▲':'▼'} JEALOUSY ${v>0?'+':''}${v} · ${why}`+(level(before)!==level(state.j)?` → ${NAMES[level(state.j)]}`:'');
 }
 return{paint,change,level};
})();
