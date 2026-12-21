"use strict";
const $=q=>document.querySelector(q);
const docs=[
 {name:"Mario Miranda",short:"Mario",job:"Infectología",c:"#61ebae",sprite:0,price:85,range:160,hit:19,delay:.58,
  desc:"Atiende rápidamente un caso por vez. Ideal para los primeros puestos del recorrido.",
  moves:["Cefotaxime","Ceftriaxona","Piperacilina/tazobactam"],caption:"2 g IV STAT y luego 2 g cada 8 h",
  branches:[["Meropenem","Meropenem + vancomicina","Salpica a los casos cercanos."],["Imipenem","Ceftazidima/avibactam","Concentra un 86 % más de potencia en un solo caso."]],
  ult:"Cobertura para todo",effect:"Lluvia de antibióticos sobre todo el mapa.",line:"¿Y los cultivos?",quip:"Me guardan un campo en el antibiograma."},
 {name:"Felipe Vílchez",short:"Felipe",job:"Medicina Interna",c:"#6fcaff",sprite:2,price:80,range:176,hit:14,delay:.71,
  desc:"Marca los expedientes con estudios. Los marcados reciben un 35 % más de atención de todo el equipo.",
  moves:["Laboratorios de ingreso","Perfil metabólico","Batería ampliada"],branches:[["ANA, ANCA y complemento","Panel de enfermedades raras","Genera órdenes para tres casos."],["TAC de cuerpo entero","PET-TAC","Duplica el alcance de los estudios."]],
  ult:"Estudios para 1.500 patologías",effect:"Detiene la oleada y marca todos los casos por 8 segundos.",line:"Ya que lo van a punzar, agreguémosle una cosita.",quip:"Se me olvidó pedirle una cosita más."},
 {name:"Valeria Molina",short:"Valeria",job:"Endocrinología",c:"#c69bff",sprite:1,price:95,range:151,hit:16,delay:.76,
  desc:"Con insulina simple reduce el ritmo de la fila y da tiempo a los demás médicos.",
  moves:["Insulina simple","Insulina NPH","Glargina"],branches:[["Bomba de insulina","Infusión continua","Mantiene hasta tres casos bajo control."],["Ozempic","Mounjaro","Frena y atiende grupos enteros. Mounjaro da el mayor impacto por disparo."]],
  ult:"Mounjaro celestial",effect:"Una pluma gigante congela todas las filas y reduce sus pendientes.",line:"¿Y cuánto tiene de glicada?",quip:"¡Se liberó una pluma!"},
 {name:"Diana González y Ricardo Rodríguez",short:"Diana y Ricardo",job:"Dermatología",c:"#ff99bf",sprite:4,dual:true,price:115,range:144,hit:15,delay:.82,
  desc:"Diana y Ricardo cubren a la multitud con nubes de bloqueador y sombrillas. Menos potencia por paciente, pero hasta ocho al mismo tiempo.",
  moves:["Nube de bloqueador","Sombrillas al sol","Pantalla solar"],branches:[["Sombrillas XXL","Festival bajo sombra","Mayor radio y hasta diez pacientes por pulso."],["Bloqueador reforzado","Pantalla total","Mayor potencia de toda la nube."]],
  ult:"Tormenta de biológicos",effect:"Una ola rosada resuelve pendientes en las dos filas.",line:"¿Hay foto de la lesión?",quip:"¡Con buena iluminación, porfa!"},
 {name:"Geraldine Chiari",short:"Geraldine",job:"Gastroenterología",c:"#ffad5a",sprite:3,price:105,range:174,hit:22,delay:1.02,
  desc:"El endoscopio salta hasta a tres casos cercanos. Rinde mejor cuando la fila va junta.",
  moves:["Omeprazol","Esomeprazol","Gastroscopía"],branches:[["Ligadura de várices","CPRE","Mayor potencia contra casos complejos."],["Preparación con PEG","Colonoscopías para todos","Recorre hasta ocho expedientes."]],
  ult:"Colonoscopías para todos",effect:"Recorre los pasillos completos con un endoscopio gigante.",line:"¿Desde qué hora está en ayunas?",quip:"¿Quién movió la torre de endoscopía?"},
 {name:"Luis Diego Flores Salazar",short:"Diego",job:"Medicina Paliativa",c:"#4df0ef",sprite:5,price:95,range:156,hit:20,delay:.77,
  desc:"Su bruma confunde a varios pacientes y los hace retroceder unos segundos. Los jefes solo se ralentizan.",
  moves:["Nube de calma","Bruma paliativa","Neblina de alivio"],branches:[["PICC","Port-a-Cath","Conecta puestos cercanos. En nivel 5 potencia a todo el hospital."],["Neblina expansiva","Nube de guardia","Una bruma más amplia hace retroceder hasta siete pacientes; los jefes se ralentizan."]],
  ult:"Interconsulta aceptada",effect:"Libera hasta cuatro camillas, acelera al equipo y hace retroceder a los pacientes normales visibles.",line:"¿Y quién habló con la familia?",quip:"Ahora sí, todo el mundo con acceso."},
 {name:"Silvana López",short:"Silvana",job:"Cardiología",c:"#ff716f",sprite:7,price:110,range:154,hit:17,delay:.74,
  desc:"Los pulsos rebotan. Cada tercer ataque dibuja un sello arcano que estalla y detiene varios casos brevemente.",
  moves:["Electrocardiograma","Troponinas seriadas","Ecocardiograma para todos"],branches:[["Cardioversión","Descarga sincronizada","El pulso salta hasta a cinco casos."],["Marcapasos transitorio","Marcapasos definitivo","Dispara al doble de frecuencia."]],
  ult:"Marcapasos para todos",effect:"Propaga pulsos eléctricos que detienen todos los casos por 5 segundos.",line:"Mándenme el electro.",quip:"¡Ya encontré el eco!"}
];
// Short tactical comparisons correspond to the formulas in engine.js.
const routeCards=[
 [['Salpicadura','Alcanza vecinos en 86 de radio · 61 % por vecino.','A nivel 5: radio 118.'],['Golpe concentrado','Un solo paciente · 86 % más de potencia.','Ideal para un caso resistente, no para bandadas.']],
 [['Marca en grupo','Estudios para hasta 3 pacientes por ataque.','Los marca durante 4,5 s y quita sus escudos.'],['Diagnóstico a distancia','Doble alcance y 48 % más de potencia.','Marca y quita el escudo de un solo paciente.']],
 [['Control sostenido','Ralentiza hasta 3 pacientes por 2,3 s.','La alianza con Felipe duplica la duración.'],['Pulso de área','Salpica en 80 de radio y gana 40 % de potencia en el blanco principal.','Nivel 5: radio 127 y más potencia, pero con recarga más lenta.']],
 [['Sombrillas XXL','Hasta 10 pacientes por pulso · radio más amplio (+24).','Ideal para las bandadas del concierto y el Tope.'],['Bloqueador reforzado','Hasta 8 pacientes por pulso · 22 % más potencia que A por paciente.','Menos cobertura a cambio de más potencia en cada impacto.']],
 [['Casos complejos','Hasta 3 pacientes · casi triple potencia contra casos pesados y jefes.','Rinde mejor contra camillas y jefes.'],['Cadena larga','Salta entre hasta 5 pacientes consecutivos.','A nivel 5: hasta 8 pacientes.']],
 [['Apoyo al equipo','Acelera un 42 % a los puestos cercanos.','A nivel 5: el apoyo abarca todo el mapa.'],['Bruma de confusión','Hasta 7 pacientes en vez de 5 · +16 de radio · retroceso 0,8 s más largo.','Conserva el apoyo de corto alcance; ideal para frenar bandadas.']],
 [['Cadena y sello','Descarga hasta 5 blancos y sello de hasta 7.','La alianza con Diego agrega un salto a la descarga.'],['Ritmo rápido','Casi duplica la frecuencia. Descarga hasta 2 blancos y sello de hasta 5.','Ideal para mantener el pulso contra grupos pequeños.']]
];
// The first line is the introduction. Both dermatologists share a post and alternate.
const rounds=[
 ["¿Ya limpiaron la mesa?",
  "El único cultivo listo es el de la taza de café.",
  "Yo dije «aislamiento» y me dejaron almorzando solo.",
  "¿Quién le puso «por si acaso» a la indicación?",
  "La mesa está limpia. ¿Y ese estetoscopio?",
  "El antibiograma salió sensible al aguinaldo.",
  "Me ofrecieron un abrazo. Pregunté si era de contacto.",
  "Ese táper ya amerita interconsulta a Infectología."],
 ["Nunca es lupus.",
  "Hay que estudiarlo por PTT.",
  "Me faltan dos estudios. Bueno, dos páginas.",
  "¿Normal? Qué raro. Repitámoslo.",
  "Ya descarté 1.499. Adivinen cuál queda.",
  "En el EDUS ya me sale «¿sos un robot?».",
  "El diagnóstico cabe en una línea. El plan, en seis hojas.",
  "¿Quién puso límite al diagnóstico diferencial?"],
 ["Póngale bomba de insulina.",
  "La glicada sí se acuerda de diciembre.",
  "¿Café sin azúcar? ¿Y ese tres leches de testigo?",
  "Me dijeron que llegó una pluma. Era de la impresora.",
  "«Solo una empanada» no es una unidad de medida.",
  "Hoy cuento carbohidratos. Mañana cuento las horas de sueño.",
  "El ayuno termina donde empieza el gallo pinto.",
  "¿Quién bautizó «light» al fresco de cas?"],
 ["No se dice rash, es brote.",
  "Y no se dice «cosita». ¿Dónde está la foto?",
  "Sin filtro, porfa. Esa piel ya viene con diagnóstico.",
  "No se dice rash, se dice brote.",
  "¿La foto la tomaron con la calculadora?",
  "¿Quién escribió «ronchilla de aspecto raro»?",
  "Me mandaron tres fotos. En las tres sale el dedo de Felipe.",
  "Para la crema de rosas sí hay presupuesto.",
  "Acercá la cámara, no al paciente al teléfono.",
  "No me dibujés la lesión. Mandame la foto.",
  "La biopsia está lista. La foto sigue cargando."],
 ["Le falta omeprazol.",
  "La que está en ayunas desde ayer soy yo.",
  "¿Quién trajo chicharrones al pase de Gastro?",
  "Preparación excelente. Qué lindo soñar.",
  "Llegué al ciego antes que el ascensor al segundo.",
  "Me pidieron una gastro y me mandaron el menú.",
  "Colonoscopías para todos. Hagan fila en orden alfabético.",
  "La torre de endoscopía tiene más salidas que yo."],
 ["La morfina no se le niega a nadie.",
  "¿Un PICC rapidito? ¿Y de una vez les canalizo el San Juan?",
  "¿Dolor de cero a diez? «Doctor, hoy estoy en diciembre».",
  "El único acceso difícil era el parqueo.",
  "Me llamaron para un bloqueo. Era el del EDUS.",
  "¿Quién ocupa contención, el paciente o el residente?",
  "El pase duró tanto que ya toca otra reunión familiar.",
  "A esta hora el que necesita una silla soy yo."],
 ["A mí nadie me quiere en cardiología.",
  "Me llaman por el corazón y nunca para salir.",
  "Ese electro está al revés. Otra vez.",
  "El eco me contestó. Por fin alguien.",
  "¿Palpitaciones? Llevo cuatro cafés y dos traslados.",
  "Me mandaron el electro en audio.",
  "Mi único ritmo regular es el de las guardias.",
  "A las seis cincuenta y nueve todo el mundo se acuerda de mí."]
].map((set,i)=>[...set,docs[i].line,docs[i].quip,...[
 ["Antes del pase: transparencia. ¿De quién es ese táper?","Ese microbio lleva más guardias que nosotros."],
 ["El resultado no está pendiente. Está en contemplación.","Tranquilos, falta descartar una cosita. También son dos páginas."],
 ["La bomba está lista. La del café era la otra.","Que conste en el pase: ese queque se repartió sin consentimiento."],
 ["Si sale borroso hasta el nombre, vuelva a mandar la foto.","Eso tiene tres colores y ninguno es «como raro»."],
 ["El comité de Gastro se reúne donde haya gallo pinto.","Ese ascensor hace más pausas que una endoscopía."],
 ["El café del servicio debería venir con escala de dolor.","Una cama libre a las seis es un fenómeno que merece estudio."],
 ["Vi un ritmo regular: cada vez que me siento, suena el teléfono.","Si el electro sale derechito, fíjense si es de este año."]
 ][i]]);
const banter=[
 [[1,"Mario, ¿te pido un cultivo?"],[0,"De la mesa, Felipe. De la mesa."]],
 [[1,"Le pedí un perfil completo."],[2,"¿Y la glicada?"],[1,"Ahora sí está completo."]],
 [[1,"Tengo una interconsulta por rash."],[3,"Felipe, te voy a bloquear.",0],[3,"Por brote, Felipe. Por brote.",1]],
 [[1,"Falta un estudio."],[4,"Si es otra gastro, la hacés vos."]],
 [[1,"¿Pedimos otra opinión?"],[5,"Sí. La del paciente."]],
 [[6,"¿Alguien me quiere en este grupo?"],[1,"Yo, Silvana. Ocupo un eco."]],
 [[0,"¿Quién me tocó la mesa?"],[5,"Yo. Le estaba buscando una vena."]],
 [[4,"¿Desde cuándo está en ayunas?"],[5,"¿El paciente o nosotros?"]],
 [[6,"¿Me guardaron pizza?"],[2,"Te guardé la información nutricional."]],
 [[0,"¿Y ese frasco sin rotular?"],[3,"¡Mi crema de rosas!",1]],
 [[5,"Silvana, yo sí te quiero."],[6,"Diego, no te voy a prestar el ultrasonido."]],
 [[4,"Tengo campo para uno más."],[0,"¿En endoscopía?"],[4,"En el carro. Ya me voy."]],
 [[3,"Ricardo, ¿ya viste la foto?",0],[3,"Sí. Diagnóstico diferencial entre codo y rodilla.",1]]
];
const maps=[
 {name:"Admisión",sign:"EMERGENCIAS",paint:["#84acc7","#6598ac","#165671","#2acebd","#daf2ef"],paths:[[[-20,112],[620,112],[620,272],[174,272],[174,432],[820,432]]],
  slots:[[99,193],[256,193],[398,193],[536,193],[707,193],[92,352],[259,352],[404,352],[546,352],[698,352]]},
 {name:"Observación",sign:"OBSERVACIÓN",paint:["#92a7d9","#6a86b7","#354876","#a798ff","#e3e8f9"],paths:[[[-20,112],[321,112],[321,272],[480,272],[480,112],[724,112],[724,432],[118,432],[118,273],[-20,273]]],
  slots:[[90,192],[235,192],[400,166],[562,193],[642,304],[495,352],[322,352],[198,316],[52,416]]},
 {name:"Pasillo central",sign:"MEDICINA",paint:["#75cbbb","#5e9e98","#135572","#49dd9e","#def5da"],paths:[[[-20,112],[250,112],[250,272],[553,272],[553,432],[820,432]],[[-20,432],[250,432],[250,272],[553,272],[553,112],[820,112]]],
  slots:[[86,193],[168,282],[334,190],[469,190],[641,190],[333,354],[469,354],[642,354],[84,351]]},
 {name:"Sala de shock",sign:"SALA DE SHOCK",paint:["#b499aa","#92768c","#492d56","#fb778b","#ffebda"],paths:[[[820,114],[121,114],[121,433],[403,433],[403,270],[820,270]]],
  slots:[[47,201],[209,193],[363,193],[527,193],[687,193],[208,349],[325,349],[489,349],[661,349]]},
 {name:"Cambio de turno",sign:"GRUPO D",paint:["#7495bc","#4c6c98","#24385e","#ffb355","#d6e5f7"],paths:[[[-20,113],[535,113],[535,272],[270,272],[270,433],[820,433]],[[820,113],[535,113],[535,272],[270,272],[270,433],[-20,433]]],
  slots:[[95,193],[274,193],[449,193],[628,193],[720,307],[531,352],[365,352],[182,352],[70,342]]}
];
const levels=["Primera guardia","Sala llena","Dos ingresos","Se activa el código","El referido sin referencia","A media tarde","Falta una cama","Dos por uno","No hay campo","Muestra hemolizada","Turno de noche","El último café","Interconsulta urgente","Código nocturno","La interconsulta eterna","Sin relevo","Madrugada","Llamada de traslados","Emergencias al límite","La caída del EDUS","Guardia de domingo","Nochebuena","Navidad en el San Juan","Un minuto más","El traslado de las 6:59"];
const groups=["Ingreso","Observación","Noche","Madrugada","Guardia de Navidad"];
const routeTypes=["Infección","En estudio","Descontrol metabólico","Brote cutáneo","Dolor abdominal","Síntomas complejos","Arritmia"];
const events=[
 ["Llegó la pizza","El equipo trabaja más rápido durante 12 s."],
 ["Se cayó el EDUS","Durante 10 s la atención es más lenta."],
 ["Laboratorio a tope","Los estudios de Felipe tardan más durante 10 s."],
 ["Llegó el relevo","Recibís 60 monedas de presupuesto."],
 ["«Qué tranquila está la guardia»","Entra un 53 % más de pacientes y requieren menos atención por caso."],
 ["Se perdió el ultrasonido","Los procedimientos de Diego tardan el doble por 10 s."],
 ["Traslado urgente","Los primeros ingresos avanzan un 30 % más rápido."],
 ["Sin reactivos","El primer caso trae el doble de pendientes."]
];
const combos=[[0,1,"Fiebre de origen desconocido","Mario atiende un 55 % más a los casos marcados."],[1,2,"Perfil metabólico infinito","El efecto de Valeria dura el doble."],[1,4,"Anemia en estudio","Geraldine gana un 40 % de alcance."],[1,6,"Síncope en estudio","Silvana detiene la fila más tiempo."],[0,5,"Vía para antibióticos","Mario dispara un 50 % más rápido."],[4,5,"Procedimiento coordinado","Geraldine atiende un 45 % más rápido."],[5,6,"Acceso vascular avanzado","Cada descarga de Silvana gana un salto."]];
const prizes=[["Primer ingreso","Resolvé tu primer caso.","care",1],["Posguardia merecida","Terminá una guardia con todas las camillas.","perfect",1],["Harrison estaría orgulloso","Pedí 1.500 estudios con Felipe.","orders",1500],["Cobertura para todo","Usá carbapenémicos 100 veces.","carba",100],["Mounjaro celestial","Desbloqueá Mounjaro con Valeria.","mon",1],["Piel de porcelana","Llevá a Diana y Ricardo al nivel 5.","derm",1],["Hasta el ciego","Realizá 100 colonoscopías.","scope",100],["Todo el mundo con acceso","Conectá siete puestos con Diego.","link",1],["Ritmo sinusal","Activá 100 pulsos del marcapasos.","pace",100],["Junta médica extraordinaria","Reuní a los ocho médicos en una misma guardia.","full",1],["Nunca digás tranquila","Superá la oleada triple.","triple",1],["Leyenda del San Juan","Completá la campaña.","win",1]];
const costs=[0,60,95,150,230,330,350,390,430,470];
const TOP=costs.length;
const impact=[0,1,1.54,2.22,2.92,4.22,5.6,6.8,8.2,9.8,11.8];
const recharge=lv=>24-2*Math.max(0,lv-6);
const ability=(t)=>t.lv>=6?docs[t.id].ult:t.lv<4?docs[t.id].moves[t.lv-1]:docs[t.id].branches[t.path][t.lv-4];
const costUp=(t,path=t.path)=>costs[t.lv]+(t.lv===4&&path===1&&t.id===2?70:0);
const meters=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const pick=(n,m)=>((n%m)+m)%m;
const color=(i)=>docs[i].c;
const get=(id)=>document.getElementById(id);
