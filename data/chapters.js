(()=>{
const {say,n,bg,cast,card,fx,sfx,set,add,cel,mem,ask,opt,si,goto,end}=K;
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
 ask(opt('Ponértelas y decir «miau»',[add({gato:2}), set({orejas:true,gatoExp:'gato_sonrojado'}), fx('tierna'), M('AY. Mi gatito. MI gatito.'), mem('gato','Su gatito')]),
     opt('Ponértelas con cara de dignidad',[add({gato:1}), set({orejas:true,gatoExp:'gato_serio'}), M('Cara seria, pero no te las quitas.')]),
     opt('«Ni loco»',[set({gatoExp:'gato_neutral'}), cel(7,'Rechazaste las orejas'), M('Ya veremos.')])),
 set({orejas:false}), n('Por un segundo, te olvidas de posar. María José memoriza esa expresión sin decir nada.'),
 set({gatoExp:null}), goto('cap16')];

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
     opt('Buscar el archivo manito.log',[add({pistas:1}), mem('log','manito.log'), n('manito.log: «enviado desde una partida que todavía no empieza».')]),
     opt('Abrir la ruta «Fiebre de celos»',[set({rutaFiebre:true,sin_vesper:false,sin_prisma:false,sin_lucia:false,sin_tung:false}), goto('cap18')])),
 goto('final')];

S.cap18=[card('ADVERTENCIA DE CONTENIDO\nRuptura, obsesión, desapariciones y violencia insinuada, sin gore explícito.'),
 n('Puedes salir de esta ruta en cualquier momento cerrando la partida.'),
 card('CAPÍTULO 18\nEl reencuentro'), bg('bg_habitacion_protagonista'), cast('pro','mj'),
 n('11/11. La pantalla vuelve a una fecha conocida: no es un borrado, sino otra línea de la partida. Hoy van juntos a una sala gamer.'),
 M('Nada de hablar de finales ni de cosas raras. Hoy quiero ganarte en algo normal.'),
 P('¿Normal es elegir un juego en el que llevas tres semanas practicando?'),
 M('Eso no cuenta como trampa si te lo digo antes.'),
 n('Las máquinas parpadean con colores suaves. El ruido de los controles tapa por un rato todo lo demás.'),
 ask(opt('Competir en serio y celebrar cada punto',[P('Te gané por uno.'),M('Por uno. Ya estoy pidiendo revancha.'),cel(2,'La competencia le despierta una puntita de celos')]),
     opt('Dejarla ganar una ronda',[M('Sé que me dejaste ganar.'),P('No tienes pruebas.'),cel(-3,'Eligieron divertirse sin convertirlo en una pelea')]),
     opt('Elegir un juego cooperativo',[P('Esta vez el marcador es de los dos.'),M('Me gusta más así.'),cel(-2,'Jugaron en el mismo equipo')])),
 M('Me dolían las mejillas de tanto reír. No me acordaba de que podía pasarme eso.'),
 P('Yo sí. Solo que no quería decirlo primero.'),
 ask(opt('Guardar una foto de los dos',[M('Esa sí la quiero conservar.'),cel(-2,'Compartieron un recuerdo bonito')]),
     opt('No subir nada; dejarlo solo para ustedes',[M('Entonces será nuestro y ya.'),cel(1,'La privacidad le deja una duda pequeña')]),
     opt('Pedir otra revancha y olvidarse del teléfono',[P('Desempate en la próxima visita.'),M('Trato hecho.'),cel(-1,'Prefirieron seguir jugando')])),
 n('Al apagar la máquina, el marcador vuelve a encenderse solo: JUGADOR 2 — 67 puntos.'),
 goto('cap19')];

S.cap19=[card('CAPÍTULO 19\nLa ruptura'), bg('bg_habitacion_protagonista'), cast('pro'),
 n('14/11. Tres días después. El teléfono vibra cuando todavía tienes la pulsera de la sala gamer en la muñeca.'),
 sfx('phone_message'), M('Tenemos que hablar. No quiero seguir con esto.'),
 P('¿Con qué? ¿Con nosotros?'),
 sfx('phone_message'), M('Lo siento. Estoy saliendo con alguien más.'),
 n('Lees la conversación completa dos veces. La segunda no la vuelve más clara.'),
 ask(opt('Preguntarle si pasó algo que puedas reparar',[sfx('phone_message'),P('Dime qué hice. Quiero entenderlo.'),M('No hiciste nada que puedas arreglar ahora.'),cel(7,'Buscaste una explicación que ella no podía darte')]),
     opt('Decir que respetas su decisión',[P('No voy a obligarte a quedarte. Cuídate.'),M('Gracias.'),cel(-5,'Respetaste el límite aunque te doliera')]),
     opt('Exigir que te diga quién es la otra persona',[P('¿Quién es?'),M('No conviertas esto en una investigación.'),cel(10,'La presión convirtió el dolor en sospecha')])),
 n('El indicador «escribiendo...» aparece, desaparece y no vuelve.'),
 ask(opt('Guardar la conversación y cerrar el chat',[n('La captura queda en una carpeta llamada «después». No sabes qué significa después.'),cel(-2,'Te diste espacio antes de responder')]),
     opt('Mandarle un último mensaje amable',[sfx('phone_message'),P('Ojalá estés bien. No tienes que contestar.'),cel(-4,'Elegiste despedirte sin perseguirla')]),
     opt('Releer el nombre de la otra persona',[n('El nombre es Gael. No lo conoces, pero ya ocupa toda la pantalla.'),cel(8,'Convertiste un nombre desconocido en una obsesión')])),
 goto('cap20')];

S.cap20=[card('CAPÍTULO 20\nEl rival'), bg('bg_calle_ciudad'), cast('pro','rival'),
 n('Buscas a Gael, un adulto ficticio de la universidad que ahora aparece en cada foto de María José.'),
 say('rival','No te debo una explicación. Ella tomó su decisión.'),
 P('Solo quiero oírlo de ti.'),
 ask(opt('Escuchar y marcharte',[say('rival','Entonces ya escuchaste.'),cel(-5,'Te retiraste antes de cruzar un límite')]),
     opt('Exigirle que deje de verla',[say('rival','No soy yo quien decide por ella.'),cel(8,'Confundiste celos con derecho a decidir')]),
     opt('Pedirle que te cuente cómo empezó',[say('rival','No voy a convertirla en un premio.'),cel(2,'La conversación te dio más preguntas que respuestas')])),
 n('La discusión se pierde detrás de una puerta cerrada. La pantalla corta a negro antes de mostrar qué ocurre.'),
 fx('shake'), card('...'),
 n('Cuando vuelve la imagen, Gael ya no está. Quedan su credencial en el suelo y un mensaje sin enviar: «No era necesario».'),
 set({rivalDesaparecio:true}),
 ask(opt('Llevar la credencial a la universidad',[n('La dejas en recepción con tu nombre.'),set({encubrioRival:false,confesoRival:true}),cel(-6,'Dejaste una pista para que alguien investigue')]),
     opt('Esconder la credencial y borrar el mensaje',[n('El celular confirma el borrado. No confirma que hayas hecho lo correcto.'),set({encubrioRival:true,confesoRival:false}),cel(12,'Ocultaste una pista de la desaparición')]),
     opt('Guardar la credencial sin decidir aún',[n('La guardas en el bolsillo. Pesa más que el plástico.'),cel(4,'Te quedaste con una prueba y con la culpa')])),
 goto('cap21')];

S.cap21=[card('CAPÍTULO 21\nEl regreso'), bg('bg_parque_primer_abrazo'), cast('pro','mj'),
 n('María José te busca. No pregunta dónde estuvo Gael. Mira tus manos y entiende que algo no encaja.'),
 M('¿Fue por mí?'),
 P('No sé qué respuesta esperas.'),
 M('No esperaba ninguna. Solo quería saber si todavía te importaba lo suficiente como para hacer algo terrible.'),
 ask(opt('Decirle la verdad sobre Gael',[P('Fui a buscarlo. Después desapareció. No tengo una explicación que lo vuelva menos grave.'),set({confesoRival:true,majoSospecha:true}),M('Gracias por no mentirme.'),cel(-8,'Admitiste lo ocurrido aunque no pudieras repararlo')]),
     opt('Decir que no sabes nada',[P('No sé dónde está.'),set({encubrioRival:true,majoSospecha:true}),M('Te creo. Eso es lo que más me asusta.'),cel(12,'La mentira hizo crecer su sospecha')]),
     opt('Preguntarle qué sabe ella',[M('Sé que regresaste con culpa. Y que pensaste en mí.'),set({majoSospecha:true}),cel(3,'Dejaste que la sospecha llenara el silencio')])),
 n('Ella te abraza. No parece tener miedo. Parece aliviada de que hayas vuelto y preocupada por cuánto le gustó esa sensación.'),
 ask(opt('Aceptar que ella te diga «hazlo todo por mí»',[M('Entonces quédate. Solo conmigo.'),set({aceptoObsesion:true}),cel(9,'Aceptaste una promesa que suena demasiado grande')]),
     opt('Decir que amar no vuelve correcto hacer daño',[P('Quiero estar contigo, pero no quiero que nadie desaparezca por eso.'),M('Lo sé. Quiero creerlo.'),cel(-7,'Pusiste un límite sin dejar de quererla')]),
     opt('Prometer que nunca volverás a apartarte',[M('No voy a pedirte que lo repitas.'),set({aceptoObsesion:true}),cel(5,'La promesa calmó su miedo y alimentó su obsesión')])),
 goto('cap22')];

S.cap22=[card('CAPÍTULO 22\nLa libreta'), bg('bg_universidad'), cast('pro','vesper'),
 n('Vesper espera hasta que María José entra a clase para pedirte hablar a solas.'),
 V('Ella sonríe cuando se despide de ti. Después anota la hora en una libreta.'),
 P('¿Qué estás intentando decirme?'),
 V('Que no quiero que te quedes sin testigos. No es lo mismo que decirte que confíes en mí.'),
 ask(opt('Escuchar lo que sabe',[V('Anota cada encuentro y cada cambio de versión.'),cel(5,'Escuchaste a Vesper en secreto')]),
     opt('Decirle que no quieres otra advertencia',[V('Entonces recuerda que te lo dije.'),cel(-3,'Pusiste un límite a la intrusión de Vesper')])),
 n('Vesper se va. Al otro lado del vidrio, María José sigue sonriendo y escribe algo más.'),
 set({notaVesper:true}),
 M('¿De qué hablaban?'),
 ask(opt('Contarle que Vesper te advirtió sobre sus notas',[P('Dice que estás registrando cada cosa que hago.'),set({ocultoVesper:false}),M('No quería que lo vieras. Ahora ya lo viste.'),cel(-7,'Le hablaste con honestidad')]),
     opt('Decir que hablaron de una clase',[P('Nada importante.'),set({ocultoVesper:true}),M('Claro.'),cel(10,'Ocultaste el encuentro y ella tomó nota')]),
     opt('Preguntarle qué escribió',[M('La hora. Y que me preguntaste qué escribí.'),set({ocultoVesper:true}),cel(6,'Convertiste la libreta en otra prueba') ])),
 goto('cap23')];

S.cap23=[card('CAPÍTULO 23\nEl archivo que parpadea'), bg('bg_camerino_haku'), cast('pro','prisma','exe'),
 H('Encontré algo en los recuerdos guardados. No es un mensaje: es una instrucción que se repite.'),
 n('La pantalla pierde color. Durante un segundo aparece: «si ella vuelve a elegir, empezar de nuevo».'),
 X('Prisma. Cierra eso.'),
 H('No es una amenaza. Es la forma en que el juego intenta que el final parezca inevitable.'),
 ask(opt('Leer la nota completa',[set({prismaSecreto:true}),add({pistas:1}),H('El archivo cambia después de cada partida. Alguien está contando tus elecciones.'),cel(7,'Leíste el secreto junto a Prisma')]),
     opt('Cerrar el archivo',[set({prismaSecreto:false}),H('Está bien. No todo secreto necesita otra persona.'),cel(-4,'Elegiste no alimentar la intrusión')])),
 sfx('phone_message'), fx('glitch'), n('MENSAJE NUEVO: «No abras una puerta que no puedes cerrar».'),
 X('¿Ves? No soy la única que sabe dónde estás.'),
 ask(opt('Contarle a María José lo que apareció',[P('Llegó un mensaje raro. No voy a esconderlo.'),set({ocultoPrisma:false}),M('Gracias por decírmelo.'),cel(-6,'No convertiste el mensaje en otro secreto')]),
     opt('Borrar el aviso antes de que lo vea',[n('El mensaje desaparece de la pantalla, no del historial.'),set({ocultoPrisma:true}),cel(11,'Borraste el aviso para que Majo no lo viera')]),
     opt('Preguntarle a Prisma si lo envió',[H('No. Y tampoco puedo probar quién sí.'),cel(3,'La duda quedó sin resolver')])),
 goto('cap24')];

S.cap24=[card('CAPÍTULO 24\nEl regalo de Lucía'), bg('bg_universidad'), cast('pro','lucia'),
 L('Te traje un llavero. Lo vi y pensé que te haría reír.'),
 P('Tiene forma de una puerta diminuta.'),
 L('Atrás tiene el número de seguridad del campus. Por si alguna vez necesitas pedir ayuda sin buscar un contacto.'),
 L('Era eso o una alarma. No encontré una que no pareciera amenaza.'),
 L('¿Quieres ir por café después? Sin interrogatorios, lo prometo.'),
 ask(opt('Aceptar el regalo y la invitación',[set({luciaRegalo:true}),L('Bien. Un plan sencillo.'),cel(8,'Aceptaste un plan a solas con Lucía')]),
     opt('Aceptar el regalo, pero rechazar la salida',[set({luciaRegalo:true}),L('No pasa nada. El llavero no viene con condiciones.'),cel(-4,'Agradeciste el gesto sin ocultar tus límites')]),
     opt('Devolver el regalo con cuidado',[set({luciaRegalo:false}),L('Entiendo. Igual quería ofrecértelo.'),cel(-2,'Evitaste convertir el regalo en una promesa')])),
 n('Más tarde, María José pregunta por el llavero y por el café.'),
 ask(opt('Decirle la verdad',[P('Lucía me invitó. Le dije que todavía no sé si iré.'),set({mintioLucia:false}),M('Gracias por no hacerme adivinar.'),cel(-6,'Fuiste directo con María José')]),
     opt('Decir que era un regalo de la universidad',[P('Fue parte de una actividad.'),set({mintioLucia:true}),M('No tiene etiqueta de la universidad.'),cel(14,'La mentira hizo que el regalo pesara más')]),
     opt('Cambiar de tema',[n('María José mira el llavero y no insiste. Eso no significa que te creyó.'),set({mintioLucia:true}),cel(7,'Dejaste que el silencio pareciera una mentira')])),
 goto('cap25')];

S.cap25=[card('CAPÍTULO 25\nAcompañante no solicitado'), bg('bg_universidad'), cast('pro','tung'),
 set({tungSiguio:true}),
 n('Tung aparece detrás de ti en la cafetería, en el pasillo y frente al ascensor. Nadie recuerda haberlo invitado.'),
 T('TUNG. TUNG. TUNG.'),
 P('No puedes seguirme hasta el baño.'),
 T('...Tung.'),
 n('Deja una flor junto al llavero de Lucía. La flor tiene un recibo de estacionamiento pegado.'),
 n('En el reverso alguien anotó: «salida norte, cierre 22:00». Tung toca esa línea con la punta de la flor.'),
 ask(opt('Dejar que te acompañe hasta la salida',[T('TUNG.'),P('Bueno. Pero no cargues mi mochila.'),cel(4,'La compañía de Tung también cuenta como compañía')]),
     opt('Pedirle que espere en la entrada',[T('Tung...'),n('Por primera vez, se queda donde se lo pides.'),cel(-3,'Respetó el límite que le marcaste')]),
     opt('Preguntarle quién le dio tu horario',[T('...TUNG.'),fx('glitch'),cel(8,'La coincidencia empezó a parecer vigilancia')])),
 sfx('phone_message'), M('¿Estás solo?'),
 ask(opt('Decirle que Tung te está siguiendo',[P('No estoy solo. Tung no deja de aparecer.'),set({compliceTung:false}),M('¿Y eso te parece gracioso?'),cel(-5,'No escondiste a tu acompañante')]),
     opt('Decir que sí y usar a Tung como excusa',[P('Sí. Estoy solo.'),set({compliceTung:true}),T('TUNG.'),M('Qué raro. Oí algo.'),cel(13,'Usaste a Tung para cubrir una mentira')]),
     opt('Mandarle una foto de la flor',[P('Mira lo que dejó en mi mochila.'),set({compliceTung:true}),M('No es una respuesta.'),cel(6,'La imagen no respondió lo que te preguntó')])),
 goto('cap26')];

S.cap26=[card('CAPÍTULO 26\nLa reunión'), bg('bg_universidad_glitch'), cast('vesper','prisma','lucia','tung'), fx('glitch'),
 n('La universidad está cerrada. Los cuatro están allí: Vesper tiene la libreta, Prisma el archivo, Lucía el llavero y Tung tu horario doblado en cuatro.'),
 V('Quería que alguien más viera lo que ella anota.'),
 H('Yo encontré el registro que aparece después de cada partida.'),
 L('Y yo quería que tuvieras una forma de pedir ayuda sin tener que explicar todo primero.'),
 T('TUNG.'),
 n('Las pistas de la libreta, el archivo, el llavero y el horario encajan. No planearon hacerte daño: planearon que no te quedaras solo con ella.'),
 ask(opt('Creerles y revisar juntos el archivo',[add({verdad:1}),cel(-6,'Escuchaste el plan de los cuatro')]),
     opt('Acusarlos de seguirte',[add({mentiras:1}),cel(9,'Convertiste sus pistas en otra amenaza')]),
     opt('Pedirles que esperen mientras llamas a María José',[cel(2,'Dejaste la decisión para el siguiente momento')])),
 n('María José aparece al final del pasillo. Ya sabe de la libreta, del archivo y del teléfono.'),
 M('No tenían que juntarse a mis espaldas. Yo podía cuidarte.'),
 ask(opt('Invitarla a escuchar la prueba',[M('¿Y si la prueba también está escrita por ella?'),cel(-5,'Intentaste mantener la conversación abierta')]),
     opt('Pedirle que se vaya con ustedes',[M('¿Tú también vas a dejarme aquí?'),cel(12,'La exclusión hizo subir su miedo')]),
     opt('Decir que no hay nada que ocultar',[M('Entonces no te importará que revise todo.'),cel(7,'Le diste permiso sin saber qué buscaba')])),
 si(s=>s.f.rutaFiebre&&s.j>=100&&s.f.encubrioRival&&s.f.ocultoVesper&&s.f.mintioLucia&&s.f.compliceTung,
  [card('FINAL FIEBRE DE CELOS'),bg('bg_universidad_glitch'),n('La luz cae. María José toma el control. La pantalla corta a negro antes de cada golpe: las cuatro decapitaciones quedan fuera de cuadro. Solo se oyen cuatro impactos secos, separados por silencio.'),
   cast('vesper'),V('Te advertí que no te quedaras a solas con ella.'),card('...'),sfx('collapse_transition'),
   cast('prisma'),H('No puedes corregir un final borrando a los demás.'),card('...'),sfx('collapse_transition'),
   cast('lucia'),L('Yo solo quería que las cosas siguieran siendo normales.'),card('...'),sfx('collapse_transition'),
   cast('tung'),T('Tung... esta vez no hace falta que me sigas.'),card('...'),sfx('collapse_transition'),
   end('final_fiebre_de_celos')],
  [goto('cap27')])];

S.cap27=[card('CAPÍTULO 27\nLa sombra'), bg('bg_universidad'), cast('pro','prof'),
 say('prof','Tienes una forma muy seria de escuchar. ¿Siempre eres así o solo conmigo?'),
 P('No sé qué contestar a eso.'),
 say('prof','No tienes que contestar nada. Solo quería que supieras que me caes bien.'),
 ask(opt('Agradecerle y dejar claro que no buscas nada',[P('Gracias, pero prefiero mantenerlo profesional.'),say('prof','Entendido.'),cel(-5,'Marcaste un límite con respeto')]),
     opt('Seguirle el coqueteo',[P('Podría invitarla a un café.'),say('prof','Tal vez cuando termine el semestre.'),cel(8,'La posibilidad de otra relación encendió sus celos')]),
     opt('Cambiar de tema y despedirte',[P('Tengo que irme. Buenas noches.'),cel(-2,'Terminaste la conversación antes de complicarla')])),
 card('A LA MAÑANA SIGUIENTE'),
 n('El pasillo se queda en silencio. En la pared solo se distingue una sombra alta, inmóvil, suspendida fuera del encuadre. Nadie muestra el cuerpo.'),
 set({profesoraMuerta:true}), fx('shake'),
 M('No mires. Quédate conmigo.'),
 P('Voy a avisar a alguien.'),
 ask(opt('Llamar a emergencias y acompañar a Majo',[sfx('phone_message'),n('La llamada se oye en voz baja. Nadie se acerca a la sombra.'),cel(-8,'Pediste ayuda en vez de acercarte')]),
     opt('Seguir a la gente que se aleja',[n('Solo oyes pasos y una puerta que se cierra.'),cel(5,'Te separaste de Majo mientras todos buscaban respuestas')]),
     opt('Preguntarle a Majo qué sabe',[M('Nada que pueda decirte aquí.'),fx('glitch'),cel(9,'La sospecha se convirtió en otra pregunta')])),
 goto('cap28')];

S.cap28=[card('CAPÍTULO 28\nLista vacía'), bg('bg_habitacion_protagonista'), cast('pro','mj'),
 n('María José toma tu teléfono. La interfaz que aparece es una simulación dentro del juego; no se conecta a ninguna cuenta real.'),
 card('INTERFAZ FICTICIA · INSTAGRAM'),
 n('CONTACTOS: 184 → 0. Seleccionar todos. Eliminar.'),
 card('INTERFAZ FICTICIA · TIKTOK'),
 n('SIGUIENDO: 91 → 0. Seleccionar todos. Dejar de seguir.'),
 M('No quiero que nadie pueda apartarte de mí con un mensaje.'),
 ask(opt('Pedirle el teléfono y exigir que restaure los contactos',[P('Eso no es protegerme. Devuélvemelo.'),cel(11,'Intentaste recuperar tu privacidad')]),
     opt('Preguntarle por qué lo hizo',[M('Porque cada nombre se sentía como una puerta abierta.'),cel(4,'Le pediste una explicación antes de decidir')]),
     opt('Dejar que termine, pero pedir una pausa',[M('Una pausa no significa que te vayas, ¿verdad?'),cel(-3,'Intentaste bajar la tensión sin aprobarlo')])),
 set({contactosBorrados:true}),
 n('La pantalla confirma que los contactos se borraron dentro de esta partida. No aparece ninguna solicitud a Instagram ni a TikTok.'),
 ask(opt('Decirle que vas a reconstruir tus contactos con ayuda',[P('No tienes que decidir con quién puedo hablar.'),M('Lo sé. Pero me cuesta creerlo.'),cel(-6,'Defendiste tus límites con claridad')]),
     opt('Prometer que no hablarás con nadie más',[M('Eso quería oír.'),cel(10,'La promesa hizo crecer la dependencia')]),
     opt('Guardar silencio y buscar una salida',[n('María José nota que no respondes. El celular permanece en su mano.'),cel(6,'El silencio aumentó la sospecha')])),
 goto('cap29')];

S.cap29=[card('CAPÍTULO 29\nSolo para ella'), bg('bg_habitacion_encierro'), cast('pro','mj'), fx('glitch'),
 n('Despiertas atado a una silla. No hay heridas visibles; solo una lámpara baja y la puerta cerrada.'),
 M('No te voy a hacer daño si dejas de buscar a los demás. Te quiero solo para mí.'),
 P('María José, mírame. Podemos hablar.'),
 ask(opt('Decirle la verdad: quieres salir y pedir ayuda',[set({sinceridad29:true,fingio29:false}),P('Te quiero, pero no acepto estar encerrado. Necesitamos ayuda.'),M('No sé cómo escucharte sin pensar que te vas.'),cel(-10,'Dijiste lo que querías sin amenazarla')]),
     opt('Fingir que aceptas para calmarla',[set({fingio29:true}),P('Sí. Solo tú. Déjame demostrarlo.'),M('No me lo digas como si fuera un guion.'),cel(-3,'La actuación la calmó por un instante')]),
     opt('Resistirte a las ataduras',[set({resistio29:true}),fx('shake'),P('¡Suéltame!'),M('No hagas que esto sea peor.'),cel(15,'La resistencia elevó la tensión')])),
 M('Si abro la puerta, ¿vas a volver a buscar a alguien?'),
 ask(
  opt('Intentar escapar cuando ella se acerca',[
   set({escapo29:true}),cel(20,'Intentaste escapar de la habitación'),sfx('glitch'),end('final_solo_mio')
  ]),
  opt('Pedir ayuda y decirle que no puedes resolverlo a solas',[
   set({pidioAyuda29:true}),cel(-10,'Pediste ayuda sin intentar hacerle daño'),
   si(s=>s.f.sinceridad29&&!s.f.resistio29&&s.j<100,
    [M('La puerta se abre. Esta vez no la cruzas a solas.'),n('Pides ayuda a una persona de confianza y esperas con la puerta abierta.'),end('final_libertad')],
    [n('Ella todavía no confía en tus palabras. La puerta queda entreabierta; tienes una última oportunidad.'),
     ask(
      opt('Confesar que estabas fingiendo y pedir ayuda de verdad',[
       set({sinceridad29:true,fingio29:false,resistio29:false,pidioAyuda29:true}),cel(-12,'Dejaste de fingir y pediste ayuda'),
       M('No tienes que perdonarme ahora. Solo llama a alguien.'),n('María José deja el teléfono en el suelo y se aparta de la puerta.'),end('final_libertad')
      ]),
      opt('Aprovechar la puerta entreabierta e intentar escapar',[
       set({escapo29:true}),cel(18,'Intentaste escapar cuando se abrió la puerta'),sfx('glitch'),end('final_solo_mio')
      ])
     )
    ])
  ]),
  opt('Seguir fingiendo que te quedas',[
   set({fingio29:true}),P('No voy a irme.'),M('Entonces dímelo sin mirar la puerta.'),cel(6,'La promesa sonó como otra mentira'),
   ask(
    opt('Confesar y pedir que llame a alguien',[
     set({sinceridad29:true,fingio29:false,pidioAyuda29:true}),cel(-12,'Cambiaste la mentira por una petición clara'),
     n('Ella deja el teléfono en el suelo y se aparta.'),end('final_libertad')
    ]),
    opt('Intentar escapar en cuanto se distraiga',[
     set({escapo29:true}),cel(18,'Elegiste huir cuando se distrajo'),sfx('glitch'),end('final_solo_mio')
    ])
   )
  ])
 ),
 n('El juego no decide por ti. Solo registra qué intentaste hacer.'),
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
