window.Store={
 get(k,d){try{const v=localStorage.getItem('love67_'+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem('love67_'+k,JSON.stringify(v));return true}catch(e){return false}}
};
window.META=Object.assign({endings:{},mems:{},partidas:0},Store.get('meta',{}));
window.CFG=Object.assign({
 bar:true,sound:true,fx:true,speed:18,
 masterVolume:1,musicVolume:1,sfxVolume:1
},Store.get('cfg',{}));
