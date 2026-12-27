window.Scene=(()=>{
 const $=id=>document.getElementById(id);
 const files={};MANIFEST.backgrounds.forEach(b=>files[b.id]='assets/'+b.file);
 let want='';
 const provisional=id=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%360;return `linear-gradient(160deg,hsl(${h} 35% 24%),hsl(${(h+60)%360} 40% 9%))`};
 function load(id,nivel){
  // Con celos altos se usa la variante corrupta, si existe el archivo.
  const list=(nivel>=4&&files[id+'_glitch'])?[id+'_glitch',id]:[id];
  want=list.join();const mine=want,el=$('bg');
  const tryAt=k=>{
   if(k>=list.length){el.style.backgroundImage=provisional(id);$('bglabel').textContent='Fondo provisional · falta '+(files[id]||id);return}
   const img=new Image();
   img.onload=()=>{if(mine!==want)return;el.style.backgroundImage=`url("${img.src}")`;$('bglabel').textContent=''};
   img.onerror=()=>{if(mine===want)tryAt(k+1)};
   img.src=files[list[k]]||'';
  };
  tryAt(0);
 }
 function cast(ids,state){
  const box=$('sprites');box.innerHTML='';
  const alive=ids.filter(i=>!state.f['sin_'+i]);
  const pos={1:[50],2:[30,70],3:[20,50,80],4:[12,37,63,88]}[alive.length]||[];
  alive.forEach((id,k)=>{const c=CHARS[id];let el;
   const giftVariant=id==='pro'&&((state.scene==='cap15'&&state.f.orejas)||state.f.finalCatboy);
   const routeSilhouette=id==='tung'&&state.f&&state.f.rutaFiebre;
   const expression=id==='pro'&&!giftVariant&&state.f.gatoExp&&c.expressions&&c.expressions[state.f.gatoExp];
   const src=routeSilhouette?null:giftVariant&&c.giftImg?c.giftImg:expression?null:c.img;
   const ph=()=>{const d=document.createElement('div');d.className='sprite ph';d.style.setProperty('--c',c.color);d.textContent=c.name+' (sprite provisional)';return d};
   if(routeSilhouette)el=ph();
   else if(expression&&c.expressionBase){
    el=document.createElement('div');el.className='sprite sprite-stack';el.setAttribute('role','img');el.setAttribute('aria-label',`${c.name}: ${expression.label}`);
    let failed=false;
    const fallback=()=>{
     if(failed)return;failed=true;
     const img=new Image();img.className='sprite';img.alt=c.name+' — '+expression.label;img.src=expression.img;
     img.onerror=()=>{console.error('No se pudo cargar el sprite compuesto de Gatito:',expression.img);const d=ph();d.style.left=el.style.left;d.dataset.id=id;el.replaceWith(d);el=d};
     img.style.left=el.style.left;img.dataset.id=id;el.replaceWith(img);el=img;
    };
    [c.expressionBase,expression.eyes,expression.mouth].forEach((file,index)=>{
     const img=new Image();img.alt=index?'':'';
     if(index)img.setAttribute('aria-hidden','true');
     img.onerror=()=>{console.error('No se pudo cargar una capa facial de Gatito:',file);fallback()};
     img.src=file;el.appendChild(img);
    });
   }
   else if(src){el=new Image();el.className='sprite';el.src=src;el.alt=c.provisional?c.name+' (sprite provisional)':c.name;el.title=c.provisional?c.name+' — sprite provisional':c.name;el.onerror=()=>{const d=ph();d.style.left=el.style.left;d.dataset.id=id;el.replaceWith(d)}}
   else el=ph();
   el.style.left=(pos[k]-(giftVariant&&alive.length>1?2.5:0))+'%';if(alive.length===4)el.style.height='60%';el.dataset.id=id;
   if(id==='exe')el.classList.add('mj-oscura');
   box.appendChild(el)});
 }
 function focus(who){document.querySelectorAll('#sprites .sprite').forEach(e=>{const id=e.dataset.id;e.classList.toggle('dim',!!who&&id!==who&&!(who==='mj'&&id==='exe'))})}
 function fx(f){
  const g=$('game'),el=$('sprites').querySelector('[data-id="mj"],[data-id="exe"]');
  if(f==='glitch'||f==='shake'){g.classList.remove(f);void g.offsetWidth;g.classList.add(f);setTimeout(()=>g.classList.remove(f),700);Sound.sfx(f)}
  else if(f==='sangre')g.classList.add('sangre');
  else if(f==='limpiar')g.classList.remove('sangre');
  else if(el){el.classList.remove('mj-tierna','mj-seria','mj-oscura');el.classList.add('mj-'+f)}
 }
 // Partículas ambientales
 const cv=$('fx'),cx=cv.getContext('2d');cv.width=480;cv.height=270;
 const ps=Array.from({length:40},()=>({x:Math.random()*480,y:Math.random()*270,v:.1+Math.random()*.3}));
 (function draw(){cx.clearRect(0,0,480,270);if(CFG.fx){const n=+$('game').dataset.nivel||0;cx.fillStyle=n>=3?'#ff335599':'#ffd0e888';ps.forEach(p=>{p.y+=n>=3?p.v:-p.v;if(p.y<0)p.y=270;if(p.y>270)p.y=0;cx.fillRect(p.x,p.y,1.5,1.5)})}requestAnimationFrame(draw)})();
 return{load,cast,focus,fx};
})();
