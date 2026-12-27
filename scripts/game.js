(()=>{
const $=id=>document.getElementById(id);
// Compila cada escena a una lista plana: así se puede guardar en cualquier línea.
const PROG={};
for(const [name,steps] of Object.entries(SCENES)){
 const out=[];
 const comp=list=>list.forEach(s=>{
  if(s.k==='ask'){const node={k:'ask',o:[]};out.push(node);const jumps=[];
   s.o.forEach(o=>{node.o.push({t:o.t,si:o.si,aleja:o.aleja,at:out.length});comp(o.go);const j={k:'jmp'};out.push(j);jumps.push(j)});
   jumps.forEach(j=>j.to=out.length)}
  else if(s.k==='if'){const node={k:'ifn',c:s.c};out.push(node);comp(s.a);const j={k:'jmp'};out.push(j);node.no=out.length;comp(s.b);j.to=out.length}
  else out.push(s)});
 comp(steps);PROG[name]=out;
}
const fresh=()=>({scene:'prologo',pc:0,bg:'bg_habitacion_protagonista',cast:[],j:0,log:[],hist:[],ret:null,sangre:false,f:{
 rutaFiebre:false,colapso:false,rivalDesaparecio:false,encubrioRival:false,confesoRival:false,
 majoSospecha:false,aceptoObsesion:false,notaVesper:false,ocultoVesper:false,
 prismaSecreto:false,ocultoPrisma:false,luciaRegalo:false,mintioLucia:false,
 tungSiguio:false,compliceTung:false,profesoraMuerta:false,contactosBorrados:false,
 sinceridad29:false,fingio29:false,resistio29:false,pidioAyuda29:false,escapo29:false,
 sin_vesper:false,sin_prisma:false,sin_lucia:false,sin_tung:false,gatoExp:null},
 v:{verdad:0,mentiras:0,secretos:0,amor:0,pistas:0,s67:0,gato:0,exclusivo:0,vesper:0,prisma:0,lucia:0}});
let S=fresh(),wait=null,playing=false;
const view=()=>Object.assign({meta:META},S);
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3200)}
const snapshot=()=>JSON.parse(JSON.stringify(S));
const autosave=()=>Store.set('auto',snapshot());

function step(){
 for(let guard=0;guard<500;guard++){
  // Colapso: interrumpe la historia y luego regresa.
  if(S.j>=100&&!S.f.colapso&&!S.f.rutaFiebre){S.f.colapso=true;S.ret={scene:S.scene,pc:S.pc,bg:S.bg,cast:S.cast};S.scene='colapso';S.pc=0;Sound.setScene('colapso');Sound.sfx('collapse_transition')}
  const s=PROG[S.scene][S.pc];
  if(!s)return;
  switch(s.k){
   case 'say':wait='say';if(S.scene==='cap10'&&s.t.startsWith('El celular vibra'))Sound.sfx('phone_message');Dialogue.show(s.who,s.t);Scene.focus(s.who);S.hist.push([s.who,s.t]);if(S.hist.length>200)S.hist.shift();autosave();return;
   case 'card':wait='card';$('card').textContent=s.t;$('card').hidden=false;$('box').hidden=true;if(s.t.startsWith('CAPÍTULO')||s.t.startsWith('PRÓLOGO'))Sound.sfx('chapter');autosave();return;
   case 'ask':wait='ask';choices(s);autosave();return;
   case 'end':return ending(s.id);
   case 'bg':{const changed=S.bg!==s.id;S.bg=s.id;Scene.load(s.id,Jealousy.level(S.j));if(changed)Sound.sfx('scene_change');break}
   case 'cast':S.cast=s.c;Scene.cast(s.c,S);break;
   case 'fx':if(s.f==='sangre')S.sangre=true;if(s.f==='limpiar')S.sangre=false;Scene.fx(s.f);break;
   case 'sfx':Sound.sfx(s.id);break;
   case 'set':Object.assign(S.f,s.o);if(Object.prototype.hasOwnProperty.call(s.o,'orejas')||Object.prototype.hasOwnProperty.call(s.o,'gatoExp'))Scene.cast(S.cast,S);break;
   case 'add':for(const k in s.o)S.v[k]+=s.o[k];break;
   case 'cel':{const before=Jealousy.level(S.j),msg=Jealousy.change(S,s.v,s.why);toast(msg);Sound.sfx('ping');if(Jealousy.level(S.j)>before)Sound.sfx('jealousy_up');break}
   case 'mem':META.mems[s.id]=s.t;Store.set('meta',META);toast('Recuerdo guardado: '+s.t);break;
   case 'goto':S.scene=s.s;S.pc=0;Sound.setScene(S.scene);continue;
   case 'jmp':S.pc=s.to;continue;
   case 'ifn':S.pc=s.c(view())?S.pc+1:s.no;continue;
   case 'ret':{const r=S.ret;S.ret=null;S.j=55;S.log.push({v:0,why:'Después del colapso',total:55});Jealousy.paint(55);
     Object.assign(S,{scene:r.scene,pc:r.pc,bg:r.bg,cast:r.cast});Sound.setScene(S.scene);Scene.load(S.bg,2);Scene.cast(S.cast,S);continue}
  }
  S.pc++;
 }
}
function choices(node){
 const c=$('choices');c.innerHTML='';
 node.o.filter(o=>!o.si||o.si(view())).forEach(o=>{const b=document.createElement('button');b.textContent=o.t;
  if(o.aleja){const no=()=>{b.textContent=S.j>=40?'«Quiero quedarme»  (no quieres irte)':'¿De verdad vas a elegir eso?';setTimeout(()=>b.textContent=o.t,900);Scene.fx('glitch')};b.onmouseenter=no}
  b.onclick=()=>{Sound.sfx('choice');c.innerHTML='';wait=null;S.hist.push(['pro','➤ '+o.t]);S.pc=o.at;step()};c.appendChild(b)});
}
function advance(){
 if(wait==='say'){if(!Dialogue.done)return Dialogue.finish();wait=null;S.pc++;step()}
 else if(wait==='card'){wait=null;$('card').hidden=true;S.pc++;step()}
}
function ending(id){
 const keepCatGift=id==='catboy'&&S.v.gato>=2;
 S.f.finalCatboy=keepCatGift;
 if(keepCatGift)Scene.cast(S.cast,S);
 const e=ENDINGS[id];META.endings[id]=true;Store.set('meta',META);
 Sound.setScene('ending_'+id);Sound.sfx('ending_unlock');
 playing=false;wait='end';$('box').hidden=true;
 $('card').textContent=`${e.t}\n\n${e.x}\n\n(Finales: ${Object.keys(META.endings).length}/${Object.keys(ENDINGS).length} · toca para volver)`;$('card').hidden=false;
}
function restore(data){
 const saved=JSON.parse(JSON.stringify(data)),defaults=fresh(),defaultF=defaults.f,defaultV=defaults.v;
 S=Object.assign(defaults,saved);
 S.f=Object.assign(defaultF,saved.f||{});
 S.v=Object.assign(defaultV,saved.v||{});
 S.log=Array.isArray(saved.log)?saved.log:defaults.log;
 S.hist=Array.isArray(saved.hist)?saved.hist:defaults.hist;
 playing=true;wait=null;
 $('menu').hidden=$('panel').hidden=$('card').hidden=true;$('box').hidden=true;$('choices').innerHTML='';
 $('game').classList.toggle('sangre',S.sangre);$('toast').classList.remove('on');$('hud').hidden=false;$('jbar').hidden=!CFG.bar;
 Jealousy.paint(S.j);Sound.start();Sound.setScene(S.scene);Scene.load(S.bg,Jealousy.level(S.j));Scene.cast(S.cast,S);step();
}
function menu(){
 playing=false;wait=null;$('hud').hidden=$('jbar').hidden=$('box').hidden=$('card').hidden=true;$('choices').innerHTML='';
 $('game').classList.remove('sangre');Jealousy.paint(0);
 Sound.setScene('menu');
 const despierta=Object.keys(META.endings).length>0;
 Scene.load('bg_universidad',0);Scene.cast(['mj'],{f:{}});$('sprites').firstChild.style.left='74%';
 const m=$('menu');m.hidden=false;m.innerHTML='<h1>LOVE.exe<br>FIEBRE 67</h1>';
 const btn=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{Sound.start();Sound.sfx('button');fn()};m.appendChild(b)};
 const auto=Store.get('auto',null);
 if(auto)btn('Continuar',()=>restore(auto));
 btn(despierta?'Nueva partida (¿otra vez sin mí?)':'Nueva partida',()=>{META.partidas++;Store.set('meta',META);restore(fresh())});
 btn('Cargar partida',()=>slots(false));
 btn('Galería',gallery);btn('Personajes',people);btn('Historial',history);btn('Configuración',config);
 btn('Créditos',()=>panel('Créditos','<p>Historia e idea: tú. Para María José.</p><p>Programación y guion base: todo salió de mi cabeza (o algo así).</p><p>Arte: Gemini hizo todo porque yo no voy a dibujar una mrd, qué pereza.</p>'+(despierta?'<p><i>...¿Y yo? ¿No salgo en los créditos? — MJ</i></p>':'')));
}
function panel(t,html){$('ptitle').textContent=t;$('pbody').innerHTML=html;$('panel').hidden=false}
const esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function slots(saving){
 Sound.music('save_select');
 const data=saving?snapshot():null;panel(saving?'Guardar':'Cargar partida','');
 [1,2,3].forEach(i=>{const d=Store.get('slot'+i,null),b=document.createElement('button');
  b.textContent=`Espacio ${i}: `+(d?`${d.scene} · celos ${d.j}% · ${d.when}`:'vacío');b.style.cssText='display:block;margin:.4em 0';
  b.onclick=()=>{Sound.sfx('button');if(saving){const ok=Store.set('slot'+i,Object.assign(data,{when:new Date().toLocaleString('es-CO')}));$('panel').hidden=true;Sound.setScene(playing?S.scene:'menu');toast(ok?'Partida guardada':'Este navegador no permite guardar')}else if(d)restore(d)};
  $('pbody').appendChild(b)});
}
function gallery(){
 Sound.music('gallery');
 const mems=Object.values(META.mems).map(t=>`<div class="tile">${esc(t)}</div>`).join('')||'<p>Aún no hay recuerdos.</p>';
 const ends=Object.entries(ENDINGS).map(([k,e])=>`<div class="tile">${META.endings[k]?'<b>'+e.t+'</b>':'??? <br><small>Pista: '+e.h+'</small>'}</div>`).join('');
 panel('Galería',`<h3>Recuerdos</h3><div class="grid">${mems}</div><h3>Finales</h3><div class="grid">${ends}</div>`);
}
function people(){
 Sound.music('gallery');
 const roster=Object.entries(CHARS).map(([id,c])=>`<p><b style="color:${c.color}">${c.name}</b>: ${c.bio}${c.provisional||!c.img?' <i>[SPRITE PROVISIONAL]</i>':''}${S.f['sin_'+id]?' <i>[DESAPARECIDA]</i>':''}</p>`).join('');
 const expressions=Object.values(CHARS.pro.expressions).map(e=>`<div class="tile"><div class="expression-preview"><img src="${CHARS.pro.expressionBase}" alt=""><img src="${e.eyes}" alt=""><img src="${e.mouth}" alt=""></div><b>${esc(e.label)}</b><small> Provisional · pendiente de aprobación</small></div>`).join('');
 panel('Personajes',`${roster}<h3>Expresiones provisionales de Gatito</h3><div class="grid">${expressions}</div>`);
}
function history(){Sound.music('gallery');panel('Historial',(S.hist.map(([w,t])=>`<p>${w?'<b>'+CHARS[w].name+':</b> ':''}${esc(t)}</p>`).join('')||'<p>Vacío.</p>')+'<h3>Registro de celos</h3>'+S.log.map(l=>`<p>${l.v>0?'+':''}${l.v} · ${esc(l.why)} (${l.total}%)</p>`).join(''))}
function config(){
 panel('Configuración','');
 const opt=(label,key,vals,names)=>{const b=document.createElement('button');b.style.cssText='display:block;margin:.4em 0';
  const paint=()=>b.textContent=label+': '+names[vals.indexOf(CFG[key])];paint();
  b.onclick=()=>{CFG[key]=vals[(vals.indexOf(CFG[key])+1)%vals.length];Store.set('cfg',CFG);apply();Sound.sfx('button');paint()};$('pbody').appendChild(b)};
 opt('Barra de celos','bar',[true,false],['visible','oculta']);
 opt('Sonido','sound',[true,false],['sí','no']);
 opt('Efectos','fx',[true,false],['sí','no']);
 opt('Velocidad del texto','speed',[35,18,0],['lenta','normal','instantánea']);
 const volume=(label,key)=>opt(label,key,[1,.75,.5,.25,0],['100%','75%','50%','25%','0%']);
 volume('Volumen general','masterVolume');
 volume('Volumen de música','musicVolume');
 volume('Volumen de SFX','sfxVolume');
}
function apply(){document.body.classList.toggle('sinfx',!CFG.fx);if(playing)$('jbar').hidden=!CFG.bar;Sound.setVolumes({master:CFG.masterVolume,music:CFG.musicVolume,sfx:CFG.sfxVolume});Sound.setEnabled(CFG.sound)}
$('box').onclick=advance;
$('card').onclick=()=>wait==='end'?menu():advance();
document.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'&&$('panel').hidden){e.preventDefault();advance()}});
$('hud').onclick=e=>{const a=e.target.dataset.a;e.target.blur();Sound.sfx('button');if(a==='save')slots(true);if(a==='log')history();if(a==='menu')menu()};
$('pclose').onclick=()=>{$('panel').hidden=true;Sound.sfx('button');Sound.setScene(playing?S.scene:'menu')};
window.__game={get S(){return S},get wait(){return wait},advance,restore,fresh};
apply();menu();
})();
