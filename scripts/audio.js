window.Sound=(()=>{
 const defaults={
  scenes:{
   menu:{music:'menu'},
   prologo:{music:'conversation',ambience:'room'},
   cap1:{music:'bedroom',ambience:'room'},
   cap2:{music:'city',ambience:'city'},
   cap3:{music:'romance',ambience:'room'},
   cap4:{music:'first_kiss',ambience:'city'},
   cap5:{music:'breakup',ambience:'void'},
   cap6:{music:'memories',ambience:'void'},
   cap7:{music:'reunion',ambience:'park'},
   cap8:{music:'first_hug',ambience:'park'},
   cap9:{music:'university',ambience:'university'},
   cap10:{music:'jealousy',ambience:'university'},
   cap11:{music:'jealousy_exe'},
   cap12:{music:'conversation'},
   cap13:{music:'argument',ambience:'university'},
   cap14:{music:'happiness'},
   cap15:{music:'happiness',ambience:'room'},
   cap16:{music:'confinement',ambience:'void'},
   cap17:{music:'maria_jose_exe',ambience:'void'},
   cap18:{music:'happiness',ambience:'room'},
   cap19:{music:'breakup',ambience:'void'},
   cap20:{music:'jealousy_exe',ambience:'city'},
   cap21:{music:'reunion',ambience:'room'},
   cap22:{music:'jealousy',ambience:'university'},
   cap23:{music:'maria_jose_exe',ambience:'void'},
   cap24:{music:'conversation',ambience:'university'},
   cap25:{music:'happiness',ambience:'university'},
   cap26:{music:'jealousy_exe',ambience:'university'},
   cap27:{music:'jealousy_exe',ambience:'university'},
   cap28:{music:'confinement',ambience:'room'},
   cap29:{music:'confinement',ambience:'void'},
   final:{music:'main_theme'},
   colapso:{music:'collapse',ambience:'void'},
   ending_bueno:{music:'ending_bueno'},
   ending_malo:{music:'ending_malo'},
   ending_yandere:{music:'ending_yandere'},
   ending_secreto:{music:'ending_secreto'},
   ending_f67:{music:'ending_f67'},
   ending_catboy:{music:'ending_catboy'},
   ending_verdadero:{music:'ending_verdadero'},
   ending_final_fiebre_de_celos:{music:'collapse'},
   ending_final_solo_mio:{music:'ending_yandere'},
   ending_final_libertad:{music:'ending_verdadero'}
  }
 };
 const sfxPaths={
  button:'ui/button',choice:'ui/choice',notification:'notifications/notification',
  phone_message:'notifications/phone_message',scene_change:'transitions/scene_change',
  chapter:'transitions/chapter',glitch:'glitch/glitch',impact:'events/impact',
  jealousy_up:'events/jealousy_up',collapse_transition:'events/collapse_transition',
  ending_unlock:'events/ending_unlock'
 };
 const aliases={ping:'notification',shake:'impact'};
 const musicPlayers={music:{element:null,id:null,generation:0},ambience:{element:null,id:null,generation:0}};
 const notes=[[523,659,784,659,880,784],[523,622,784,622,831,784],[440,523,659,523,698,659],[415,494,587,494,622,587],[330,349,466,349,494,466],[220,233,311,233,330,311]];
 let catalog=null,ac,timer,nivel=0,i=0,unlocked=false,enabled=true,currentScene='',sceneMusic=null;
 const warned=new Set(),fadeFrames=new WeakMap();
 const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
 function volumes(){return{
  master:clamp(CFG.masterVolume),music:clamp(CFG.musicVolume),sfx:clamp(CFG.sfxVolume)
 }}
 function warnOnce(key,error){
  if(warned.has(key))return;
  warned.add(key);
  console.warn(`[LOVE.exe audio] No se pudo cargar "${key}"; se usará el audio procedural cuando corresponda.`,error||'');
 }
 function tone(f,d,type,vol,channel='sfx'){
  if(!ac||!enabled)return;
  const v=vol*volumes().master*volumes()[channel];
  if(v<=0)return;
  const o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(v,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d);
 }
 function stopFallback(){clearTimeout(timer);timer=null}
 function fallbackLoop(){
  stopFallback();
  if(!unlocked||!enabled||musicPlayers.music.element)return;
  const s=notes[nivel];
  tone(s[i%s.length],1.1,nivel>3?'sawtooth':'triangle',nivel>3?.018:.035,'music');
  if(i%3===0)tone(s[0]/4,1.6,'sine',.05,'music');
  i++;timer=setTimeout(fallbackLoop,620-nivel*55);
 }
 function fade(audio,target,duration){
  if(!audio)return Promise.resolve();
  const old=fadeFrames.get(audio);
  if(old)cancelAnimationFrame(old);
  const from=audio.volume,start=performance.now();
  return new Promise(resolve=>{
   const tick=now=>{
    const p=Math.min(1,(now-start)/duration);
    audio.volume=clamp(from+(target-from)*p);
    if(p===1){fadeFrames.delete(audio);resolve()}
    else fadeFrames.set(audio,requestAnimationFrame(tick));
   };
   fadeFrames.set(audio,requestAnimationFrame(tick));
  });
 }
 function definition(kind,id){
  const item=catalog?.[kind]?.[id];
  if(item)return item;
  if(kind==='music'){
   const file=id.startsWith('ending_')?`endings/${id}.ogg`:`${id}.ogg`;
   return{path:`assets/audio/music/${file}`,loop:true,volume:0.7};
  }
  if(kind==='ambience')return{path:`assets/audio/ambience/${id}.ogg`,loop:true,volume:0.3};
  const path=sfxPaths[id];
  return path?{path:`assets/audio/sfx/${path}.ogg`,loop:false,volume:0.7}:null;
 }
 function targetVolume(kind,item){
  const v=volumes();
  return clamp(v.master*v[kind]*(item.volume??1));
 }
 function fallbackSfx(name){
  if(name==='glitch')[90,1400,200].forEach((f,k)=>setTimeout(()=>tone(f,.09,'square',.04),k*60));
  else if(name==='shake'||name==='impact')tone(70,.5,'sawtooth',.12);
  else if(name==='ping'||name==='notification'){tone(988,.15,'sine',.08);setTimeout(()=>tone(1319,.25,'sine',.08),110)}
  else if(name==='phone_message'){tone(740,.1,'sine',.05);setTimeout(()=>tone(988,.13,'sine',.05),100)}
  else if(name==='scene_change'){tone(440,.18,'sine',.035);setTimeout(()=>tone(660,.22,'sine',.025),100)}
  else if(name==='chapter'){tone(523,.22,'triangle',.04);setTimeout(()=>tone(659,.3,'triangle',.04),140)}
  else if(name==='jealousy_up'){tone(180,.2,'sawtooth',.045);setTimeout(()=>tone(140,.28,'sawtooth',.05),150)}
  else if(name==='collapse_transition'){tone(110,.7,'sawtooth',.045);setTimeout(()=>tone(55,.8,'sine',.06),180)}
  else if(name==='ending_unlock'){tone(659,.16,'sine',.05);setTimeout(()=>tone(880,.3,'sine',.045),130)}
  else if(name==='button'||name==='choice')tone(900,.04,'square',.008);
 }
 async function switchTrack(kind,id){
  const player=musicPlayers[kind],token=++player.generation;
  if(!unlocked)return;
  if(!enabled){
   if(player.element){player.element.pause();player.element=null}
   player.id=id;
   if(kind==='music')stopFallback();
   return;
  }
  if(player.id===id&&player.element&&!player.element.paused)return;
  const old=player.element;
  if(old){
   await fade(old,0,260);
   if(token!==player.generation)return;
   old.pause();old.removeAttribute('src');old.load();
   player.element=null;player.id=null;
  }
  if(!id){if(kind==='music')fallbackLoop();return}
  const item=definition(kind,id);
  if(!item||typeof Audio==='undefined'){
   warnOnce(`${kind}:${id}`,'Audio playback is unavailable.');
   if(kind==='music')fallbackLoop();
   return;
  }
  const audio=new Audio(item.path);
  audio.preload='auto';audio.loop=item.loop!==false;audio.volume=0;
  player.element=audio;player.id=id;
  let failed=false;
  const fail=error=>{
   if(failed)return;failed=true;warnOnce(`${kind}:${id}`,error);
   if(token!==player.generation)return;
   audio.pause();player.element=null;player.id=null;
   if(kind==='music')fallbackLoop();
  };
  audio.onerror=()=>fail(new Error(`No se pudo decodificar o encontrar ${item.path}`));
  try{
   await audio.play();
   if(token!==player.generation){audio.pause();return}
   if(kind==='music')stopFallback();
   await fade(audio,targetVolume(kind,item),260);
  }catch(error){fail(error)}
 }
 function selectedSceneMusic(scene){
  const selection=catalog?.scenes?.[scene]||defaults.scenes[scene];
  if(!selection)return null;
  if(nivel>=4&&!scene.startsWith('ending_')&&scene!=='menu'&&scene!=='colapso')return'jealousy_exe';
  return selection.music||null;
 }
 function applyScene(scene){
  if(!unlocked)return;
  const selection=catalog?.scenes?.[scene]||defaults.scenes[scene];
  if(!selection)return;
  const next=selectedSceneMusic(scene);
  sceneMusic=next;
  switchTrack('music',next);
  switchTrack('ambience',selection.ambience||null);
 }
 function start(){
  unlocked=true;
  if(!ac){
   const AudioContext=window.AudioContext||window.webkitAudioContext;
   if(AudioContext)ac=new AudioContext();
  }
  if(ac&&ac.state==='suspended')ac.resume().catch(error=>warnOnce('AudioContext',error));
  if(currentScene)applyScene(currentScene);
  else fallbackLoop();
 }
 function setVolumes(next){
  if(next.master!==undefined)CFG.masterVolume=clamp(next.master);
  if(next.music!==undefined)CFG.musicVolume=clamp(next.music);
  if(next.sfx!==undefined)CFG.sfxVolume=clamp(next.sfx);
  for(const kind of ['music','ambience']){
   const player=musicPlayers[kind];
   if(player.element){
    const item=definition(kind,player.id);
    player.element.volume=item?targetVolume(kind,item):0;
   }
  }
 }
 function setEnabled(value){
  enabled=!!value;
  for(const [kind,player] of Object.entries(musicPlayers)){
   if(!enabled){
    player.generation++;
    if(player.element)player.element.pause();
   }else if(unlocked&&player.element){
    player.element.play().catch(error=>warnOnce(`resume:${player.id}`,error));
   }else if(unlocked&&player.id){
    switchTrack(kind,player.id);
   }
  }
  if(enabled&&!musicPlayers.music.element&&!musicPlayers.music.id&&unlocked)fallbackLoop();
  else if(!enabled)stopFallback();
 }
 function sfx(name){
  if(!unlocked||!enabled)return;
  const id=aliases[name]||name,item=definition('sfx',id);
  if(item&&typeof Audio!=='undefined'){
   const audio=new Audio(item.path);
   audio.preload='auto';audio.volume=targetVolume('sfx',item);
   let usedFallback=false;
   const fallback=error=>{
    if(usedFallback)return;usedFallback=true;warnOnce(`sfx:${id}`,error);
    fallbackSfx(name);
   };
   audio.onerror=()=>fallback(new Error(`No se pudo cargar ${item.path}`));
   audio.play().catch(fallback);
   return;
  }
  fallbackSfx(name);
 }
 function setScene(scene){
  currentScene=scene;
  if(unlocked)applyScene(scene);
 }
 function music(id){
  if(!unlocked)return;
  sceneMusic=id;
  switchTrack('music',id);
 }
 function ambience(id){if(unlocked)switchTrack('ambience',id)}
 if(window.location.protocol!=='file:'&&typeof fetch==='function'){
  fetch('assets/audio/manifest.json?v=20261227-fiebre-final').then(response=>{
   if(!response.ok)throw new Error(`HTTP ${response.status} al cargar assets/audio/manifest.json`);
   return response.json();
  }).then(data=>{
   catalog=data;
   if(currentScene)applyScene(currentScene);
  }).catch(error=>console.warn('[LOVE.exe audio] Se conserva el catálogo local de respaldo.',error));
 }
 return{
  start,
  level(n){
   nivel=Math.max(0,Math.min(5,n|0));
   if(currentScene&&unlocked)applyScene(currentScene);
   else if(unlocked&&!musicPlayers.music.element)fallbackLoop();
  },
  blip(){tone(900,.04,'square',.008)},
  sfx,
  music,
  ambience,
  setScene,
  setVolumes,
  setEnabled,
  stopMusic(){sceneMusic=null;switchTrack('music',null)}
 };
})();
