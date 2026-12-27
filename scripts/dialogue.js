window.Dialogue=(()=>{
 const $=id=>document.getElementById(id);
 let timer,full='',done=true;
 function show(who,text){
  clearInterval(timer);full=text;done=false;let i=0;
  $('box').hidden=false;$('who').textContent=who?CHARS[who].name:'';$('text').textContent='';
  if(!CFG.speed)return finish();
  timer=setInterval(()=>{$('text').textContent=full.slice(0,++i);if(i%3===0)Sound.blip();if(i>=full.length)finish()},CFG.speed);
 }
 function finish(){clearInterval(timer);$('text').textContent=full;done=true}
 return{show,finish,get done(){return done}};
})();
