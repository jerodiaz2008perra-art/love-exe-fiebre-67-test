// Personajes. "img" es opcional: sin sprite se dibuja una silueta provisional.
window.CHARS = {
  mj:    {name:'María José', img:'assets/characters/char_maria_jose.png', color:'#ff5d9e', bio:'Tierna, tímida, celosa y muy enamorada. A veces mira la pantalla.', provisional:true},
  pro:   {
    name:'Gatito', img:'assets/characters/char_protagonista.png',
    giftImg:'assets/characters/protagonista/protagonista_gato_regalo.png',
    expressionBase:'assets/characters/protagonista/protagonista_gato_base.png',
    expressions:{
      gato_asustado:{label:'Asustado',eyes:'assets/characters/protagonista/protagonista_gato_asustado_ojos.png',mouth:'assets/characters/protagonista/protagonista_gato_asustado_boca.png',img:'assets/characters/protagonista/protagonista_gato_asustado.png'},
      gato_neutral:{label:'Neutral',eyes:'assets/characters/protagonista/protagonista_gato_neutral_ojos.png',mouth:'assets/characters/protagonista/protagonista_gato_neutral_boca.png',img:'assets/characters/protagonista/protagonista_gato_neutral.png'},
      gato_serio:{label:'Serio',eyes:'assets/characters/protagonista/protagonista_gato_serio_ojos.png',mouth:'assets/characters/protagonista/protagonista_gato_serio_boca.png',img:'assets/characters/protagonista/protagonista_gato_serio.png'},
      gato_sonrojado:{label:'Sonrojado',eyes:'assets/characters/protagonista/protagonista_gato_sonrojado_ojos.png',mouth:'assets/characters/protagonista/protagonista_gato_sonrojado_boca.png',img:'assets/characters/protagonista/protagonista_gato_sonrojado.png'},
      gato_triste:{label:'Triste',eyes:'assets/characters/protagonista/protagonista_gato_triste_ojos.png',mouth:'assets/characters/protagonista/protagonista_gato_triste_boca.png',img:'assets/characters/protagonista/protagonista_gato_triste.png'}
    },
    color:'#e07a4a', bio:'Mullet cobrizo, piercings y mucha paciencia. Tú decides por él.', provisional:true
  },
  exe:   {name:'María José.exe', img:'assets/characters/char_maria_jose.png', color:'#ff0033', bio:'No quiere compartirte.', provisional:true},
  vesper:{name:'Vesper', img:'assets/characters/vesper/vesper_neutral.png', color:'#3f8f8a', bio:'Personaje ficticio. Aparece cuando estás solo y sabe cosas.', provisional:true},
  prisma:{name:'Prisma', img:'assets/characters/prisma/prisma_neutral.png', color:'#8d6bd1', bio:'Personaje ficticio. Cambia de peluca y de voz. Siempre toca dos veces su anillo verde.', provisional:true},
  lucia: {name:'Lucía', img:'assets/characters/lucia/lucia_neutral.png', color:'#7f8aa0', bio:'Personaje ficticio. Normal. Sospechosamente normal.', provisional:true},
  tung:  {name:'Tung Tung Tung Sahur', img:'assets/characters/tung/tung_neutral.png', color:'#a5702f', bio:'Pretendiente no autorizado.', provisional:true},
  rival: {name:'Gael (rival ficticio)', color:'#79829b', bio:'Personaje ficticio adulto; silueta provisional.', provisional:true},
  prof:  {name:'Profesora', color:'#a778a0', bio:'Personaje ficticio adulta; silueta provisional.', provisional:true}
};
