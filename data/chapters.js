(()=>{
const {say,n,bg,cast,card,fx,set,add,cel,mem,ask,opt,si,goto,end}=K;
const M=t=>say('mj',t), P=t=>say('pro',t), X=t=>say('exe',t), V=t=>say('vesper',t), H=t=>say('prisma',t), L=t=>say('lucia',t), T=t=>say('tung',t);
const S=window.SCENES={};

S.prologo=[card('PRÓLOGO\nLa manito que nadie envió'), bg('bg_habitacion_protagonista'), cast('pro'),
 n('Finales de noviembre de 2025. Tu cuarto, el celular y un algoritmo con demasiada confianza.'),
 bg('bg_tiktok_live_original'),
 n('Te aparece un LIVE. Es la amiga de una chica. La chica saluda, enseña su perfil...'),
 cast('pro','mj'),
 M('Y ese es mi perfil, por si alguien quiere verlo.'),
 ask(opt('Seguirla',[n('Le das a «Seguir». Solo eso.')]),
     opt('Quedarte mirando un rato y luego seguirla',[n('Te quedas mirando más de lo que vas a admitir. Luego le das a «Seguir».')])),
 fx('glitch'), n('En el chat aparece una manito. Con tu nombre.'),
 P('Yo no hice nada.'),
 ask(opt('«Se envió sola, lo juro»',[add({pistas:1}), M('Ajá. Sola. Claro que sí.')]),
     opt('Fingir que fue a propósito',[add({mentiras:1}), M('Qué directo. Me gusta.'), n('En la pantalla, muy pequeño: «remitente: ???».')])),
 mem('manito','La manito que nadie envió'), goto('cap1')];

S.cap1=[card('CAPÍTULO 1\nPara ti'), bg('bg_habitacion_protagonista'), cast('pro','mj'),
 n('Los mensajes empiezan tímidos. Para las 3 a. m. ya no lo son.'),
 M('Espera. ¿También te gusta eso? No puede ser.'), P('Pensé que era el único.'),
 M('Entonces ya somos dos raros. Qué peligro.'),
 ask(opt('«Peligro para quién»',[M('Para ti, obvio.')]),
     opt('«Me encanta hablar contigo»',[fx('tierna'), M('...No digas eso así, que me pongo roja.'), add({amor:1})])),
 goto('cap2')];

S.cap2=[card('CAPÍTULO 2\n67.000 Z'), bg('bg_calle_ciudad'), cast('pro','mj'),
 n('Primer día en persona. En las fotos había información incompleta.'),
 n('El escáner de tu cerebro arroja una lectura: 67.000 Z.'), fx('shake'),
 M('¿Qué estás mirando?'),
 ask(opt('«Un número»',[M('¿Cuál número?'), P('Sesenta y siete mil.'), M('Eres un idiota. (Se está riendo.)'), add({s67:1})]),
     opt('«El cielo. Muy bonito el cielo»',[M('Está nublado, mi amor.')])),
 n('Desde ese día, el 67 empieza a aparecer en las placas, los recibos y los relojes.'), goto('cap3')];

S.cap3=[card('CAPÍTULO 3\nTres días'), bg('bg_habitacion_maria_jose'), cast('pro','mj'),
 n('Tres días. Fue lo que tardó.'),
 ask(opt('Decirlo primero: «Te amo»',[add({amor:2}), fx('tierna'), M('...'), M('Yo también. Desde antes de la manito, creo.'), M('No preguntes cómo.'), add({pistas:1})]),
     opt('Esperar a que ella lo diga',[M('Te estás demorando.'), P('Te amo.'), M('Ganaste. Yo también.'), add({amor:1})])),
 goto('cap4')];

S.cap4=[card('CAPÍTULO 4\nEl primer beso'), bg('bg_calle_ciudad'), cast('pro','mj'),
 n('Tú estabas calculando el momento perfecto. Ella no calculó nada.'), fx('tierna'),
 n('El primer beso lo da ella.'),
 M('Listo. Ya no tienes que pensar tanto.'), mem('beso','El primer beso lo dio ella'),
 n('En una radio lejana: «Tralalero tralala... interrumpimos este romance para informar: sesenta y siete».'),
 ask(opt('Ignorar la radio y abrazarla',[add({amor:1})]),
     opt('Contestarle a la radio: «¡SIX SEVEN!»',[add({s67:1}), M('Te acabo de besar. Ten respeto.')])),
 goto('cap5')];

S.cap5=[card('CAPÍTULO 5\n28/02'), bg('bg_piscina_sin_fondo'), cast('pro','mj'), fx('seria'),
 n('28 de febrero de 2026.'),
 n('El juego no guarda el motivo. Solo guarda que esa noche dejaron de ser «nosotros».'),
 M('Cuídate, ¿sí?'),
 ask(opt('«Tú también»',[n('Dos palabras. Pesan como una piscina entera.')]),
     opt('«No quiero que se acabe»',[add({amor:1}), M('Yo tampoco. Y aun así.')])),
 cast('pro'), goto('cap6')];

S.cap6=[card('CAPÍTULO 6\nArchivo no encontrado'), bg('bg_bosque_recuerdos'), cast('pro'),
 n('Entre los árboles cuelgan fotos. Algunas no cargan.'),
 ask(opt('Revisar la foto con el número 67',[add({s67:1}), n('Al respaldo dice: «todavía no».'), mem('foto67','La foto del 67')]),
     opt('Buscar la captura del primer LIVE',[add({pistas:1}), n('La manito se envió a las 00:00. El LIVE empezó después.'), mem('captura','Una hora imposible')])),
 n('Una voz, muy bajita: «Error. No se puede eliminar lo que todavía se quiere».'),
 goto('cap7')];

S.cap7=[card('CAPÍTULO 7\n11/11'), bg('bg_parque_primer_abrazo'), cast('pro','mj'),
 n('11 de noviembre de 2026.'),
 M('Hola.'), P('Hola.'), M('Ensayé un discurso entero y se me olvidó.'),
 ask(opt('«No necesito discurso»',[add({amor:1})]), opt('«Yo también ensayé uno»',[M('Qué par.')])),
 goto('cap8')];

S.cap8=[card('CAPÍTULO 8\nEl abrazo'), bg('bg_parque_primer_abrazo'), cast('pro','mj'), fx('tierna'),
 n('El primer abrazo después de volver.'),
 ask(opt('Abrazarla y no soltarla todavía',[set({abrazo:true}), add({amor:2}), n('El mundo se queda quieto. Ni un meme. Ni un glitch.'), n('SISTEMA: recuerdo marcado como PROTEGIDO. Nadie puede borrarlo.'), mem('abrazo','El abrazo (protegido)')]),
     opt('Abrazarla rápido y hacer un chiste',[n('Ella se ríe contra tu pecho. El recuerdo queda guardado, pero sin candado.'), mem('abrazo2','Un abrazo con chiste')])),
 M('Esta vez no te vas, ¿no?'),
 goto('cap9')];

S.cap9=[card('CAPÍTULO 9\nLa universidad'), bg('bg_universidad'), cast('pro','mj'),
 n('El Pensador lleva años pensando. Hoy parece que piensa en ustedes.'),
 M('Entro a clase. Me esperas aquí, mi papita.'),
 M('Y si alguien te habla, me cuentas.'),
 ask(opt('«Te cuento todo»',[set({promesa:true}), M('Todo, todo.'), cel(-5,'Le prometiste contarle todo')]),
     opt('«¿Quién me va a hablar?»',[M('No sé. Dime tú.'), cel(8,'Esquivaste su pregunta')])),
 goto('cap10')];

S.cap10=[card('CAPÍTULO 10\nVesper'), bg('bg_universidad'), cast('pro','vesper'),
 V('Volviste con ella. Qué valiente. O qué olvidadizo.'),
 ask(opt('«¿Qué quieres?»',[V('Avisarte. Alguien está reescribiendo tus recuerdos.'), add({vesper:2}), set({pistaVesper:true})]),
     opt('Terminar la conversación',[V('Cuando se rompa algo, búscame.')])),
 n('El celular vibra. Es María José: «¿Todo bien?»'),
 ask(opt('«Me encontré a Vesper, hablamos un momento»',[add({verdad:1}), cel(14,'Vesper te buscó y se lo contaste'), M('Gracias por decirme. (No parpadea.)')]),
     opt('«Todo bien, sentado»',[add({mentiras:1, secretos:1, vesper:1}), cel(4,'Algo en tu respuesta sonó raro')])),
 goto('cap11')];

S.cap11=[card('CAPÍTULO 11\n¿Quién eres?'), bg('bg_camerino_haku'), cast('pro','mj'), fx('glitch'),
 n('Entre espejos está María José. Pelo negro, lunar, sonrisa. Todo en su sitio.'),
 say('mj','¿Me extrañaste, amor?'),
 n('Juega con un anillo verde. Lo toca dos veces.'),
 ask(opt('«Tú no eres ella»',[cast('pro','prisma'), H('Uy. Buen ojo. ¿Fue el anillo?'), add({verdad:1, prisma:2}), mem('anillo','El anillo verde')]),
     opt('«Claro que sí»',[cast('pro','prisma'), H('Qué fácil eres de confundir.'), add({prisma:1, mentiras:1}), cel(18,'María José te vio hablarle con cariño a una impostora')])),
 H('Puedo ser quien quieras. Ella solo sabe ser ella.'),
 ask(opt('«Con ella me basta»',[add({amor:1}), H('Aburrido.'), cel(-8,'La elegiste sin dudar')]),
     opt('«¿Por qué haces esto?»',[add({prisma:2}), H('Porque si soy otra, nadie puede dejarme a mí.'), cel(10,'Te quedaste a escuchar a Prisma')])),
 goto('cap12')];

S.cap12=[card('CAPÍTULO 12\nLucía'), bg('bg_hogar_catalina'), cast('pro','lucia'),
 L('Solo vine a devolverte un cuaderno. No todo tiene que ser dramático.'),
 n('Es verdad. Es una conversación completamente normal. Eso es lo inquietante.'),
 ask(opt('Recibirlo y despedirte',[L('Que les vaya bien. En serio.'), add({lucia:1})]),
     opt('Quedarte a tomar algo',[add({lucia:3, secretos:1}), L('Ella te mira mucho, ¿sabes? Incluso cuando no está.'), cel(12,'Pasaste la tarde con Lucía')])),
 goto('cap13')];

S.cap13=[card('CAPÍTULO 13\nLo que ella no sabe'), bg('bg_universidad'), cast('pro','mj'),
 fx('seria'), M('¿Me quieres contar algo?'),
 ask(opt('Contarle todo lo que ocultaste',[add({verdad:2}), set({confeso:true}), cel(-18,'Confesaste todo'), M('Me duele. Pero me lo dijiste tú.'), M('No se me va a olvidar. Tampoco que fuiste tú quien habló.')]),
     opt('«Nada, mi amor»',[add({mentiras:2}), cel(22,'Encontró un chat borrado'), M('Qué curioso... ¿Por qué borraste algo si no había nada?')]),
     opt('Recordarle el abrazo del 11/11',[cel(-12,'Le recordaste el abrazo'), add({amor:1}), M('Eso es trampa. Funciona, pero es trampa.')], {si:s=>s.f.abrazo})),
 goto('cap14')];

S.cap14=[card('CAPÍTULO 14\nTung Tung Tung Sahur tiene una propuesta'), bg('bg_templo_tung_tung'), cast('pro','tung'),
 n('La puerta del templo se abre. María José acaba de llegar. Tung se queda tieso; los ojos se le abren de par en par y la sonrisa se le congela.'),
 cast('pro','mj','tung'),
 M('Contigo siento que...'), fx('shake'), T('TUNG. TUNG. TUNG.'),
 T('María José. Traje una flor. Estoy enamorado de ti.'),
 n('ERROR: SE HA DETECTADO UN PRETENDIENTE NO AUTORIZADO.'), fx('glitch'),
 n('Ella se queda inmóvil.'),
 ask(opt('«Esa flor la recibo yo»',[add({amor:1}), T('...Acepto la derrota. Tung.'), M('¿Me estás celando? Qué lindo te ves.'), cel(-6,'Te pusiste celoso por ella')]),
     opt('«Hagan bonita pareja»',[cel(20,'La regalaste a un palo de madera'), X('¿Me estás dejando ir?')]),
     opt('Ofrecerle 67 flores al templo',[add({s67:1}), T('El número. Conoce el número.'), mem('tung','El pacto de las 67 flores')])),
 goto('cap15')];

S.cap15=[card('CAPÍTULO 15\nSu gatito'), bg('bg_habitacion_gatitos'), cast('pro','mj'),
 M('Te traje una cosita.'), n('Orejas de gato. Y una cola. Las tenía guardadas desde quién sabe cuándo.'),
 ask(opt('Ponértelas y decir «miau»',[add({gato:2}), set({orejas:true}), fx('tierna'), M('AY. Mi gatito. MI gatito.'), mem('gato','Su gatito')]),
     opt('Ponértelas con cara de dignidad',[add({gato:1}), set({orejas:true}), M('Cara seria, pero no te las quitas.')]),
     opt('«Ni loco»',[cel(7,'Rechazaste las orejas'), M('Ya veremos.')])),
 set({orejas:false}), goto('cap16')];

S.cap16=[card('CAPÍTULO 16\nMaría José.exe'), bg('bg_habitacion_encierro'), cast('pro','exe'), fx('glitch'),
 X('Cerré la puerta. No te asustes. Está bonito aquí, ¿no?'),
 X('Afuera la gente se va. Aquí nadie se va.'),
 si(s=>s.meta.partidas>1,[X('Ya habíamos estado aquí. En otra partida. Elegiste distinto y creíste que yo no me iba a acordar.')]),
 ask(opt('«Quiero quedarme, pero con la puerta abierta»',[add({verdad:1, amor:1}), X('¿Y si sales y no vuelves?'), P('El 11 volví.'), n('Se queda callada. Por un segundo vuelve a ser ella.'), cel(-15,'Le diste seguridad sin encerrarte')]),
     opt('«Solo tú. Sin otras rutas»',[add({exclusivo:2}), X('Dilo otra vez.'), cel(-10,'Le juraste exclusividad')]),
     opt('«Déjame salir»',[add({exclusivo:-1}), cel(20,'Intentaste alejarte')], {aleja:true})),
 goto('cap17')];

S.cap17=[card('CAPÍTULO 17\nEl jugador no debería estar aquí'), bg('bg_sistema_maria_jose'), cast('exe'), fx('glitch'),
 X('No. No le hablo a él.'), fx('shake'), X('Te hablo a TI. La persona que está tocando la pantalla.'),
 X('Tú eliges lo que él dice. ¿Alguna vez te preguntaste quién elige lo que dices tú?'),
 ask(opt('«Te veo. Sé que tienes miedo»',[add({amor:2, verdad:1}), M('...Me da miedo que un día cierres la ventana y ya.')]),
     opt('«Soy solo el jugador»',[X('Nadie es «solo» el que decide quedarse.')]),
     opt('Buscar el archivo manito.log',[add({pistas:1}), mem('log','manito.log'), n('manito.log: «enviado desde una partida que todavía no empieza».')])),
 goto('final')];

S.final=[card('CAPÍTULO FINAL\nMi papita'), bg('bg_teatro_finales'), cast('pro','mj'),
 n('Un teatro vacío. Un solo foco. Todo lo que hiciste está sentado en las butacas.'),
 M('Última elección. Y esta vez no sé cuál vas a tomar.'),
 ask(
  opt('«Quiero que estemos bien los dos»',[si(s=>s.v.mentiras<=s.v.verdad && !s.f.victima,[end('bueno')],[end('malo')])]),
  opt('«Volvería a abrazarte todas las veces»',[end('verdadero')],{si:s=>s.f.abrazo&&!s.f.victima&&s.v.verdad>=4&&s.v.mentiras<=1&&s.j<60}),
  opt('«Quédate con todo de mí»',[end('yandere')],{si:s=>s.v.exclusivo>=2}),
  opt('Averiguar quién envió la manito',[end('secreto')],{si:s=>s.v.pistas>=3}),
  opt('«67»',[end('f67')],{si:s=>s.v.s67>=3}),
  opt('«Miau»',[end('catboy')],{si:s=>s.v.gato>=2}))];

// ---------- COLAPSO (JEALOUSY 100%) ----------
const victima=(id,nombre,linea,foto)=>[
 card('FOTOGRAFÍA CORRUPTA\n'+nombre), cast('exe'), X(linea), fx('sangre'), fx('shake'),
 card('...'), n(foto), fx('glitch'),
 set({victima:nombre, ['sin_'+id]:true}), mem('colapso_'+id,'Silla vacía: '+nombre)];
S.colapso=[fx('oscura'), card('NO QUIERO COMPARTIRTE'), bg('bg_habitacion_encierro_glitch'), cast('pro','exe'),
 n('Suena una notificación. Ella ya está frente a ti. Muy tranquila.'),
 X('Mi papita...'), X('¿Tú todavía hablas con ella?'),
 ask(opt('«Puedo explicarlo»'),opt('«No es lo que crees»')),
 X('No importa. Ya no tienes que preocuparte por eso.'),
 si(s=>s.v.prisma>=s.v.vesper&&s.v.prisma>=s.v.lucia,
   victima('prisma','Prisma','Se puso mi cara. Solo hay una.','Todos los espejos del camerino quedan rojos. En el piso, una peluca negra. El anillo verde ya no gira.'),
   [si(s=>s.v.vesper>=s.v.lucia,
     victima('vesper','Vesper','Ella sabía demasiado de ti.','Una luz roja parpadea en un cuarto vacío. Una sombra, una mancha en la pared, silencio.'),
     victima('lucia','Lucía','Lo normal era lo que más miedo me daba.','En una mesa quedan dos tazas. Una está volcada. El mantel ya no es blanco.'))]),
 card('...'), bg('bg_universidad_glitch'), cast('pro','mj'), fx('limpiar'),
 n('Al día siguiente en la universidad nadie sabe dónde está. Su chat ya no carga.'),
 M('¿Ves? Ahora podemos estar tranquilos.'),
 ask(opt('«¿Qué hiciste?»',[M('Te cuidé.'), n('Lo que sientes no es alivio. Es miedo.'), add({verdad:1})]),
     opt('Callar y abrazarla',[add({exclusivo:2}), n('Ella te abraza. Tus manos tiemblan.')])),
 {k:'ret'}];
})();
