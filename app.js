"use strict";
const icons={
 cross:'<path fill="#911e3d" d="M5 1h10v4h4v11h-4v4H5v-4H1V5h4Z"/><path fill="#ff4255" d="M6 1h8v5h5v8h-5v5H6v-5H1V6h5Z"/><path fill="#fff8e8" d="M8 3h4v5h5v4h-5v5H8v-5H3V8h5Z"/>',
 play:'<path d="M3 1h3v2h3v2h3v2h3v2h3v3h-3v2h-3v2H9v2H6v2H3Z"/>',
 sound:'<path d="M1 7h4V5h2V3h2V2h2v16H9v-1H7v-2H5v-2H1zM13 7h2v6h-2zM15 4h2v2h-2zM17 6h2v8h-2zM15 14h2v2h-2z"/>',
 mute:'<path d="M1 7h4V5h2V3h2V2h2v16H9v-1H7v-2H5v-2H1zM13 7h2v2h-2zM15 9h2v2h-2zM17 7h2v2h-2zM13 11h2v2h-2zM17 11h2v2h-2z"/>',
 help:'<path d="M6 2h8v2h2v6h-3v2h-2v2H8v-4h3V8h2V5H7v3H4V4h2zm2 14h3v3H8z"/>',
 install:'<path d="M8 1h4v7h4v2h-2v2h-2v2H8v-2H6v-2H4V8h4zM2 13h3v3h10v-3h3v6H2Z"/>',
 cup:'<path fill="#e2802b" d="M1 3h18v6h-2v2h-3v2h-3v3h4v3H5v-3h4v-3H6v-2H3V9H1z"/><path fill="#ffd444" d="M1 2h18v6h-2V4h-2v5h-2v2h-2v5h3v1H6v-1h3v-5H7V9H5V4H3v4H1Z"/><path fill="#fff6b0" d="M5 2h10v1H5zM6 4h2v4H6zM5 16h6v1H5z"/>',
 map:'<path fill="#f69b54" d="M1 4h3V2h4v2h5V2h6v14h-4v2h-4v-2H7v-1H5v2H1z"/><path fill="#ffdc86" d="M2 4h3V3h2v11H5v1H2zm11 0h3V3h2v11h-3v2h-2z"/><path fill="#55caab" d="M2 6h4v3H4v2H2zm12 6h4v2h-4zM8 12h4v3H8z"/><path fill="#e04848" d="M13 5h2v1h1V5h2v2h-1v1h1v2h-2V9h-1v1h-2V8h1V7h-1z"/><path fill="#975748" d="M5 11h2v2H5zm4-2h2v2H9z"/>',
 users:'<path fill="#a79bff" d="M12 3h4v1h2v6h-6zm0 8h5v2h2v5h-7z"/><path fill="#42c8ae" d="M3 4h8v6H3zm0 8h8v1h2v5H1v-4h2z"/><path fill="#84faed" d="M5 2h4v1h2v5H3V3h2zM3 12h7v1h1v2H3v2H1v-3h2z"/><path fill="#e0ceff" d="M13 4h3v1h1v3h-4zm1 7h3v2h-3z"/>',
 close:'<path stroke="currentColor" stroke-width="3" d="m4 4 12 12M16 4 4 16"/>',
 pause:'<path d="M4 3h4v14H4zm8 0h4v14h-4z"/>',
 coin:'<path fill="#b75b22" d="M6 1h8v2h3v3h2v9h-2v2h-3v2H6v-2H3v-2H1V6h2V3h3Z"/><path fill="#ffde56" d="M6 1h8v2h3v3h2v7h-2v2h-3v2H6v-2H3v-2H1V6h2V3h3Z"/><path fill="#e48623" d="M7 4h6v2h2v6h-2v2H7v-2H5V6h2Z"/><path fill="#ffef92" d="M7 1h6v2H7zm1 5h3v6H8z"/>',
 heart:'<path fill="#ee4562" d="M1 4h2V2h5v2h4V2h5v2h2v8h-2v2h-3v2h-2v2H8v-2H6v-2H3v-2H1Z"/><path fill="#ffaaa0" d="M3 5h4v2H5v2H3Z"/>',
 waves:'<path fill="#79e8ff" d="M1 4h13v2h3v2h2v4h-2v2h-3v2H1v-3h12v-2H5V9h8V7H1Z"/>',
 cafe:'<path fill="#93dfee" d="M2 7h17v6h-3v2h-3v2H5v-2H2Z"/><path fill="#ffffeb" d="M2 7h11v6H2zm14 2h2v2h-2zM4 2h2v3H4zm4-1h2v4H8Z"/><path fill="#ae5a47" d="M3 7h10v2H3Z"/>',
 bed:'<path fill="#8adbec" d="M1 4h2v7h16v6h-2v-3H3v3H1zm3 3h4v3H4Z"/><path fill="#fdf7dd" d="M9 6h8v2h2v2H9z"/>',
 lock:'<path fill="#8da3c2" d="M6 2h8v2h2v5h2v9H2V9h2V4h2zm1 3v4h6V5z" fill-rule="evenodd"/><path fill="#243b61" d="M9 11h2v4H9z"/>'
};
const icon=n=>'<i aria-hidden="true"><svg viewBox="0 0 20 20" fill="currentColor" shape-rendering="crispEdges">'+icons[n]+'</svg></i>';
document.querySelectorAll("[data-i]").forEach(el=>el.outerHTML=icon(el.dataset.i));
const blocks={
 A:[14,27,27,31,27,27,27],B:[30,27,27,30,27,27,30],C:[15,24,24,24,24,24,15],D:[30,27,27,27,27,27,30],E:[31,24,24,30,24,24,31],G:[15,24,24,27,27,27,15],I:[15,6,6,6,6,6,15],J:[15,3,3,3,3,27,14],L:[24,24,24,24,24,24,31],M:[17,27,31,31,27,27,27],N:[19,27,31,31,31,27,25],O:[14,27,27,27,27,27,14],R:[30,27,27,30,28,30,27],T:[31,31,6,6,6,6,6],U:[27,27,27,27,27,27,14],Ú:[27,27,27,27,27,27,14]
};
function pixel(txt,gap=1){
 let d='',x=0;
 for(let a of txt){
  if(a===' '){x+=3;continue}
  if(a==='Ú')d+='M'+(x+2)+' -2h2v1h-2z';
  let k=blocks[a]||[];
  k.forEach((r,y)=>{for(let b=0;b<5;b++)if((16>>b)&r)d+='M'+(x+b)+' '+y+'h1v1h-1z'});
  x+=5+gap;
 }
 return '<svg aria-hidden="true" viewBox="0 0 '+(x-gap)+' 7" style="overflow:visible" shape-rendering="crispEdges"><path fill="currentColor" d="'+d+'"/></svg>'
}
$('.tagline span').textContent='LA ÚLTIMA GUARDIA';
$('.tagline').setAttribute("aria-label","La última guardia");
const m=get('modal'),content=get('content'),note=get('notice'),screenGame=get("game"),home=get('home');
let docSel=-1,slotSel=-1,paused=false,visibleGame=false,kindModal='',saveOK=true,savedGame=null,installPrompt=null,currentBio=-1;
const key="grupo-d-hsjd-v1";
try{
 const f=JSON.parse(localStorage.getItem(key)||"null");
 if(f?.profile&&f.profile.stars?.length===25){Object.assign(profile,f.profile);savedGame=f.session||null}
}catch{saveOK=false}
profile.autoWaves=profile.autoWaves===true;
for(const [k,v] of [['musicVolume',.64],['effectsVolume',.78]])if(!Number.isFinite(profile[k]))profile[k]=v;
if(!['baja','media','alta','ultra'].includes(profile.quality))profile.quality='alta';
 if(![1,2,3].includes(profile.speed))profile.speed=1;
 restoreProgress(savedGame);
 // The countdown uses real seconds, not simulation speed.
 let autoLeft=null,autoDisplay=-1;
 function tickAuto(dt){
  if(!S||S.phase!=='prep'||!profile.autoWaves||!S.towers.length||!S.w){
   autoLeft=null;autoDisplay=-1;return
  }
  if(autoLeft===null)autoLeft=5;
  else autoLeft=Math.max(0,autoLeft-dt);
  const shown=Math.ceil(autoLeft);
  if(shown!==autoDisplay){autoDisplay=shown;hud()}
  if(!autoLeft){autoLeft=null;autoDisplay=-1;doAction('wave')}
 }
function save(){
 if(S)savedGame=['wave','prep'].includes(S.phase)?S:null;
 try{localStorage.setItem(key,JSON.stringify({profile,session:savedGame}))}catch{if(saveOK)toast("El navegador bloqueó el guardado local.");saveOK=false}
}
const avatar=id=>'<img alt="" class="face" draggable="false" src="'+avatars[id]+'">';

const btn=(a,label,cl='',arg='')=>`<button class="big ${cl}" data-act="${a}" data-val="${arg}">${label}</button>`;
const money=n=>icon('coin')+n;
let toastTimer,evTimer;
function toast(s,d=2700){
 clearTimeout(toastTimer);note.textContent=s;note.hidden=false;
 toastTimer=setTimeout(()=>note.hidden=true,d)
}
// Messages use real reading time, even at 3× speed. Pausing also pauses the text.
const waitingLines=[];
let chatTime=0;
function resetChat(){
 waitingLines.length=0;chatTime=0;get('chat').hidden=true;
}
function presentLine(dt){
 chatTime=Math.max(0,chatTime-dt);
 if(chatTime>0)return;
 const chat=get("chat");
 if(!waitingLines.length){if(!chat.hidden)chat.hidden=true;return}
 const {id,side,text}=waitingLines.shift();
 const name=document.createElement("b");
 name.textContent=speaker(id,side);name.style.color=color(id);
 chat.replaceChildren(name,document.createTextNode('  '+text));chat.hidden=false;
 chatTime=Math.max(3,Math.min(5,text.length*.066+1.25));
}
function chatHistory(){
 show("chat","Chat del Grupo D",'<p>Conversaciones de esta guardia · El mensaje más reciente aparece al final.</p><div id="transcript"></div>'+btn('close',S.phase==='prep'||S.phase==='wave'?'Volver a la pausa':'Volver al resultado','gold follow'));
 const list=get("transcript");
 if(!S.chat.history.length)list.textContent="Elegí un médico para que empiece la conversación.";
 for(const {id,side,text,time} of S.chat.history){
  if(!docs[id])continue;
  const row=document.createElement("div"),name=document.createElement("b"),stamp=document.createElement("small");
  name.style.color=color(id);
  name.textContent=id===3?(side?'Ricardo Rodríguez':'Diana González'):docs[id].name;
  stamp.textContent=time;
  row.append(stamp,name,document.createTextNode(text));list.append(row);
 }
 content.scrollTop=content.scrollHeight;
}
function teamProgress(){
 const n=profile.stats.waves||0,lv=teamLevel(),max=lv===36;
 return `<section class="rank"><div class="roundrow"><strong>Equipo · Nivel ${lv}</strong><b>${max?'Máximo':(n%10)+' / 10 oleadas'}</b></div>
 <div class="progress"><b style="width:${max?100:(n%10)*10}%"></b></div>
 <small>${lv===1?'Completá 10 oleadas y ganá 5 monedas extra al iniciar cada guardia.':'+'+startingBonus()+' monedas al iniciar cada guardia de campaña.'}</small></section>`;
}
function banner(s,d=3200){
 const e=get("event");
 clearTimeout(evTimer);e.textContent=s;e.hidden=false;evTimer=setTimeout(()=>e.hidden=true,d)
}
function show(kind,title,html,required=false){
 paused=true;kindModal=kind;note.hidden=true;get('mTitle').textContent=title;
 get('close').hidden=required;content.innerHTML=html;
 if(!m.open)m.showModal();
 content.scrollTop=0;
 if(!required)get("close").focus({preventScroll:true})
}
function closeDialog(){
 if(m.open)m.close();
 kindModal="";paused=false
}
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function unlocked(){
 let u=profile.stars.findIndex(s=>!s);
 return u===-1?24:u
}
function campaign(){
 let rows='';
 groups.forEach((label,g)=>{
   let cells='';
   for(let n=g*5;n<g*5+5;n++){
    const open=n<=unlocked(),star=profile.stars[n];
    cells+=`<button class="${!open?"locked":star?"":"new"}" data-act="mission" data-val="${n}" ${open?'':'disabled'} title="${levels[n]}" aria-label="Nivel ${n+1}, ${levels[n]}, ${star} estrellas">${n+1}<small>${!open?icon("lock"):star?stars(star):'Jugar'}</small></button>`
   }
   rows+=`<div class="roundrow"><strong>${label}</strong><small class="mint">${waveTotal(g*5)} oleadas</small></div><div class="levels">${cells}</div>`;
 });
 show("campaign","Campaña",`<p>${profile.stars.reduce((a,b)=>a+b,0)} de 75 estrellas · 25 guardias · 350 oleadas</p>${teamProgress()}${rows}${btn('infinite','Modo infinito · Récord de '+profile.best+' oleadas','gold')}`)
}
function team(){
 show('team','Equipo del Grupo D',`<p>Ocho médicos en siete especialidades. Elegí a quién querés conocer.</p><div class="teamlist">${docs.map((d,i)=>`<button data-act="bio" data-val="${i}">${avatar(i)}<span>${d.name}<small style="color:${d.c}">${d.job}</small></span></button>`).join('')}<button data-act="combos">${icon("users")} Combinaciones</button></div><div class="credits">Personajes y diálogos de ficción. Los poderes son parte del juego y no constituyen indicaciones médicas.</div>`)
}
function bio(id){
 const d=docs[id];currentBio=id;
 show('bio',d.job,`<div class="bio">${avatar(id)}<div><h3>${d.name}</h3><span style="color:${d.c}">«${rounds[id][0]}»</span></div></div>
 <p>${d.desc}</p><div class="block"><b>Niveles 1 a 3</b>${d.moves.join(" · ")}${d.caption?'<br><small>Animación inicial · '+d.caption+'</small>':''}</div>
 ${d.branches.map((b,i)=>`<div class="branch"><b>Ruta ${i?"B":"A"} · Niveles 4 y 5</b><span>${b[0]} · ${b[1]}</span><small>${b[2]}</small></div>`).join('')}
 <div class="branch"><b class="goldtext">Nivel 6 · ${d.ult}</b><small>${d.effect}</small></div>
 <div class="branch"><b class="goldtext">Niveles 7 a 10</b><small>Más potencia, más alcance y 2 s menos de recarga en cada nivel. En el 10, el poder vuelve en 16 s.</small></div>
 <details class="quotes"><summary>Frases de guardia (${rounds[id].length})</summary>${rounds[id].map((text,n)=>`<div><b style="color:${d.c}">${speaker(id,n)}</b> ${text}</div>`).join('')}</details>
 <div class="pair follow">${btn("team","Equipo")}${btn("bio","Siguiente","",(id+1)%7)}</div>`)
}
function synergy(){
 show("combos","Combinaciones",`<p>Colocá estos puestos cerca, a una distancia de hasta 222 unidades, para activar sus ventajas. Repetir una especialidad no crea alianzas ni multiplica el bono de un puesto.</p>${combos.map(([a,b,title,desc],i)=>`<div class="branch"><b>${docs[a].short} + ${docs[b].short}${visibleGame&&hasLink(i)?" · Activa":""}</b><span>${title}</span><small>${desc}</small></div>`).join('')}
 <div class="branch"><b>Junta médica</b><small>Reuní las siete especialidades para resolver todos los casos en pantalla una vez por guardia.</small></div>${btn(visibleGame?"close":"team",visibleGame?"Volver al mapa":"Equipo")}`)
}
function achievements(){
 let done=prizes.filter(p=>profile.stats[p[2]]>=p[3]).length;
 show("achievements","Logros · "+done+" de "+prizes.length,`<div class="prizelist">${prizes.map(([title,detail,key,total])=>{
  let n=Math.min(total,profile.stats[key]||0);
  return `<div class="prizeitem">${icon(n>=total?'cup':'lock')}<div><b class="${n>=total?'goldtext':''}">${title}</b><small>${detail}</small><div class="progress"><b style="width:${100*n/total}%"></b></div><small>${n>=total?'Conseguido':n+' / '+total}</small></div></div>`
 }).join('')}</div>`)
}
function studio(){
 const arts=cinemaCopy.map(([title,quip],i)=>`<button class="studio-card" data-act="previewclip" data-val="${i}"><img alt="" src="${cinemaIcon(i).toDataURL('image/png')}"><span><small>${docs[i].job}</small><strong>${title}</strong><small>${quip}</small></span></button>`).join('');
 show('studio','Cortos del Grupo D',`<p>Escenas animadas de los poderes del equipo. Tocá una para verla.</p><div class="studio-grid">${arts}</div>${btn('close','Volver','gold follow')}`);
}
function previewclip(id){
 if(!cinemaCopy[id])return;
 show('clip',cinemaCopy[id][0],`<canvas id="clip-canvas" width="800" height="178" aria-hidden="true"></canvas><p>${cinemaCopy[id][1]}</p><div class="pair">${btn('previewclip','Repetir','',id)}${btn('studio','Ver los demás','gold')}</div>`);
 const cv=get('clip-canvas'),g=cv.getContext('2d'),t0=performance.now();
 const frame=t=>{
  if(!cv.isConnected||!m.open)return;
  const k=Math.min(.84,(t-t0)/3600);
  g.clearRect(0,0,800,178);cinemaCard(g,id,calm?.55:Math.max(.03,k),calm);
  if(k<.84&&!calm)requestAnimationFrame(frame)
 };
 requestAnimationFrame(frame);
}
function guide(){
 const instructions=[
  ['users','Armá el equipo','Tocá un puesto con el signo + y elegí un médico. Podés contratar al mismo médico en varios puestos. Cada puesto se mejora por separado. Conviene cubrir las curvas para atender dos tramos.'],
  ['waves','Iniciá la oleada','Los pacientes siguen las flechas. Cada barra muestra los pendientes. Cuando llega a cero, el caso se resuelve y recibís monedas. El color indica qué especialidad tiene ventaja.'],
  ['heart','Cuidá las camillas','Un caso sin resolver ocupa una camilla. Los complejos ocupan dos y los jefes cuatro. Si no quedan libres, perdés. Conservá las ocho para ganar tres estrellas.'],
  ['coin','Mejorá los puestos','Tocá a un médico. Tras el nivel 3, elegí una ruta. Desde el 6 podés activar su poder. Hasta el 10 ganás potencia y alcance y reducís la recarga. Si lo retirás recuperás un 80 %.'],
  ['cup','Subí de nivel con el Grupo D','Cada 10 oleadas superadas, el equipo sube un nivel hasta el 36. Cada nivel suma 5 monedas al presupuesto inicial de las próximas guardias de campaña. Cada cinco oleadas, si la guardia sigue, recibís un bono de 150 monedas en campaña.'],
  ['users','Leé el chat','Cada especialidad tiene sus ocurrencias. Hay conversaciones que solo salen si juntás a ciertos médicos. En Pausa podés releer los últimos 60 mensajes.'],
  ['cafe','Guardá tus refuerzos','Usá el café para acelerar la atención, liberá tres camillas o convocá una junta con todo el grupo. Cada refuerzo se usa una vez por guardia.']
 ];
 show('help','Cómo jugar',instructions.map(([i,h,p])=>`<div class="rule">${icon(i)}<div><h3>${h}</h3><p>${p}</p></div></div>`).join('')+
 `<p>Elegí 1×, 2× o 3×. Si activás las oleadas automáticas, la siguiente comienza cinco segundos después de terminar la anterior. Usá la barra espaciadora para iniciar o pausar. Con Esc cerrás la ventana actual.</p>
 ${btn('combos','Ver combinaciones')}<div class="credits">Universo de ficción inspirado en el Hospital San Juan de Dios de Costa Rica. Creado por Luis Diego Flores Salazar. Las habilidades son una parodia y no son una guía clínica. El progreso se guarda en este navegador.</div>
 ${btn('close',visibleGame?'Volver a la guardia':'Entendido','gold follow')}`)
}
function install(){
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 let tips=[["iPhone o iPad","En Chrome, tocá Compartir, elegí Agregar a la pantalla principal y confirmá con Agregar. Si aparece Abrir como app web, activalo."],["Android","En Chrome, abrí el menú de tres puntos y elegí Agregar a la pantalla principal. Seleccioná Instalar si aparece esa opción."],["Computadora","En Chrome, abrí el menú de tres puntos, buscá Transmitir, guardar y compartir y elegí Instalar página como app. También puede aparecer el icono de instalación en la barra de direcciones."]];
 if(!ios)tips.unshift(tips.splice(/Android/.test(navigator.userAgent)?1:2,1)[0]);
 show('install','Instalar Grupo D',`<div class="bio"><img src="icon-192.png" width="66" height="66" alt=""><div><h3>Grupo D</h3><span class="mint">La última guardia</span></div></div>
 ${installPrompt?btn('prompt','Instalar ahora','gold'):''}
 ${tips.map(([a,b])=>'<div class="branch"><b>'+a+'</b><span>'+b+'</span></div>').join('')}
 <div class="credits">Podés jugar sin cuenta. Tu avance se guarda en este dispositivo. La copia descargada y la app instalada pueden guardar partidas por separado.</div><a class="portable" download="Grupo-D.html" href="./Grupo-D.html">Descargar juego para computadora</a>`)
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e});
window.addEventListener('appinstalled',()=>{installPrompt=null;$('.install').hidden=true;closeDialog();toast('Grupo D instalado')});
function coverCredits(){
 show('cover','Arte de portada',`<p>Ilustración nocturna de la fachada del Hospital San Juan de Dios, con una aparición ficticia al fondo.</p>
 <p class="follow">Basada en una <a href="https://commons.wikimedia.org/wiki/File:Hospital_San_Juan_de_Dios._San_Jos%C3%A9._Costa_Rica.jpg" target="_blank" rel="noopener noreferrer">fotografía de Rodtico21</a> (Wikimedia Commons). Adaptación de noche, con iluminación, lluvia y una monja ficticia.</p>
 <p class="follow">La imagen de portada se publica bajo <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</p>${btn('close','Volver','gold follow')}`);
}
function comicCue(kind,id=-1,duration=1.75){
 if(!S)return;
 // Small moments can coexist with gameplay; a boss or a legend takes precedence.
 const important=['boss','mariana','ghost','intern'].includes(kind);
 if(S.comic?.remaining>.30&&!important)return;
 S.comic={kind,id,start:S.comicClock||0,remaining:duration,duration};
}
function mainLabel(){
 let lbl=get("playlabel"),a=savedGame?"CONTINUAR":"JUGAR";
 lbl.textContent=a;lbl.classList.toggle("resume",!!savedGame);
 lbl.parentNode.setAttribute("aria-label",savedGame?'Continuar':'Jugar');
}
function menu(){
 gdStats.flush();save();closeDialog();S=null;fx.length=0;visibleGame=false;home.hidden=false;screenGame.hidden=true;get('chat').hidden=get('event').hidden=note.hidden=true;mainLabel();resetSky();window.scrollTo(0,0)
}
function chooseMission(level,inf=false){
 if(savedGame){
   const same=inf===savedGame.infinite&&(inf||level===savedGame.level);
   show("replace",same?"Guardia en curso":"Empezar otra guardia",`<p>Hay una partida guardada en ${savedGame.infinite?'modo infinito':'el nivel '+(savedGame.level+1)}, oleada ${Math.max(1,savedGame.w)}. Empezar otra reemplaza esa partida. Conservás las estrellas y los logros.</p>${btn('resume','Continuar la partida guardada','gold')}${btn('new',same?'Reiniciar guardia':'Empezar '+(inf?'modo infinito':'nivel '+(level+1)),'',inf?-1:level)}`)
 }else startGame(level,inf)
}
function startGame(level=0,inf=false,resume=false){
 if(resume&&savedGame){S=savedGame;computeLinks(true)}
 else fresh(level,inf);
 autoLeft=null;autoDisplay=-1;resetChat();clearTimeout(evTimer);clearTimeout(toastTimer);
 slotSel=-1;docSel=-1;fx.length=0;
 closeDialog();visibleGame=true;home.hidden=true;screenGame.hidden=false;gdStats.start(resume,S.level,S.infinite);
 note.hidden=get('chat').hidden=get('event').hidden=true;window.scrollTo(0,0);
 renderPanel();updateBoard();hud();save();
 if(resume&&S.phase==='wave')pauseMenu();
}
const selectedTower=()=>S.towers.find(t=>t.slot===slotSel);
function updateBoard(){
 get("targets").innerHTML=maps[S.map].slots.map(([x,y],i)=>{
   const t=S.towers.find(a=>a.slot===i);
   return `<button type="button" data-act="slot" data-val="${i}" style="left:${x/8}%;top:${y/5.44}%" aria-label="${t?docs[t.id].name+' · puesto '+(i+1)+' · nivel '+t.lv+(t.path>=0?' · ruta '+(t.path===0?'A':'B'):''):'Puesto libre '+(i+1)}"></button>`
 }).join("");
 drawFrame(performance.now()/1000);
}
function pickSlot(idx){
 const t=S.towers.find(t=>t.slot===idx);
 if(t){
  slotSel=slotSel===idx?-1:idx;docSel=-1;
 }else if(docSel!==-1){
  if(!hire(docSel,idx))toast("Te falta presupuesto para este puesto.");
  docSel=slotSel=-1;
 }else slotSel=slotSel===idx?-1:idx;
 refresh();
}
function pickDoc(idx){
 const d=docs[idx];
 if(S.towers.length>=maps[S.map].slots.length){toast('No quedan puestos libres. Tocá un médico del mapa para mejorarlo.');return}
 if(d.price>S.cash){toast('Te faltan '+(d.price-S.cash)+' monedas.');return}
 if(slotSel>=0&&!selectedTower()){hire(idx,slotSel);docSel=slotSel=-1}
 else {slotSel=-1;docSel=docSel===idx?-1:idx}
 refresh();
}
function refresh(){
 renderPanel();updateBoard();hud();save()
}
function renderPanel(){
 const t=selectedTower();
 if(t)info(t);
 else{
  let hint=slotSel!==-1?"Puesto elegido. <em>Elegí un médico.</em>":docSel!==-1?'Tocá un <em>+</em> para ubicar a '+docs[docSel].short+'.':S.towers.length>=maps[S.map].slots.length?"Mapa lleno. <em>Tocá un médico para mejorarlo.</em>":!S.towers.length?'Tocá un <em>+</em> y elegí un médico.':S.phase==='wave'?'Tocá un médico para <em>mejorarlo</em>.':'Sumá un médico o <em>mejorá</em> un puesto.';
  let extra=docSel!==-1?docs[docSel].job+' · '+docs[docSel].moves[0]:!S.towers.length?"Las curvas cubren dos tramos.":S.phase!=='wave'&&nextBoss()?'Jefe · '+bossName():S.phase!=='wave'&&futureEvent()!==-1?'Próxima · '+events[futureEvent()][0]:S.links.length?S.links.length+' combinaciones activas':S.resolved+' casos resueltos';
   const preview=forecastGuest();
  if(slotSel===-1&&docSel===-1&&S.phase==='prep'&&preview){hint='Aviso de ingreso: '+preview.name;extra=preview.tip}
 if(slotSel===-1&&docSel===-1&&S.phase==='prep'&&nextCrowd()>=0){const c=crowdThemes[nextCrowd()];hint='Próxima · '+c.title;extra=c.hint}
 if(slotSel===-1&&docSel===-1&&S.towers.length>0&&S.phase==='prep'&&nextBoss()){hint='<em>Jefe</em> · '+bossName(); extra='Reforzá las curvas y reservá el café.'}
  get('roster').innerHTML=`<div class="pick"><div class="hint">${hint}<span>${extra}</span></div>
   <div id="grid">${docs.map((d,i)=>{
    const count=S.towers.filter(a=>a.id===i).length;
    return `<button style="--ac:${d.c}" class="pickbtn ${count?'inplace ':''}${i===docSel?'active ':''}${d.dual?'dbl':''}" data-act="doc" data-val="${i}" title="${d.job} · ${d.moves[0]}" aria-label="${d.name} · ${d.job} · ${d.price} monedas${count?' · '+count+' en el mapa':''}">${avatar(i)}<span><small>${d.short}</small><span class="role">${["Infectología","Interna","Endocrino","Derma","Gastro","Paliativos","Cardiología"][i]}</span><strong>${money(d.price)}${count?' <span class="copies">×'+count+'</span>':''}</strong></span></button>`
   }).join('')}<button class="pickbtn" data-act="combos"><span class="face" style="text-align:center;color:var(--mint)">${icon('users')}</span><span><small>Combos</small><strong class="mint">${S.links.length} / 7</strong></span></button></div></div>`
 }
 get('roster').scrollTop=0;
 get('powers').innerHTML=[["cafe","Café","Duplica la velocidad por 9 segundos"],["bed","Camas","Libera tres camillas"],["users","Junta","Resuelve los casos en pantalla con las siete especialidades"]].map(([a,b,c],i)=>`<button data-act="power" data-val="${i}" title="${c}" ${S.used[i]?'disabled':''} class="${S.phase==='wave'&&(i!==2||completeTeam())&&!S.used[i]?'ready':''}">${icon(a)} ${S.used[i]?'Usado':b}</button>`).join('');
 hud()
}
function info(t){
 const d=docs[t.id],price=costUp(t),next={...t,lv:t.lv+1};
 const upgrade=(a,label,sub)=>`<button class="up" data-act="upgrade" data-val="${a}"><span>${label}<small>${sub}</small></span><strong>${money(price)}</strong></button>`;
 const linked=(t.links||[]).map(i=>combos[i][2]);
 let options='';
 if(t.lv===3)options='<div class="route-choices" aria-label="Comparar rutas A y B">'+d.branches.map((b,i)=>{
  const [role,lead,later]=routeCards[t.id][i],letter=i?'B':'A';
  return `<button class="route-choice route-${letter.toLowerCase()}" data-act="upgrade" data-val="${i}" aria-label="Ruta ${letter}: ${role}, ${price} monedas"><span class="route-heading"><b>${letter} · ${role}</b><strong>${money(price)}</strong></span><span class="route-drug">${b[0]}</span><span class="route-lead">${lead}</span><small>${later}</small></button>`
 }).join('')+'</div>';
 else if(t.lv>=6){
  options=`<button data-act="ult" class="up special" id="ult">Activar poder</button>`;
  if(t.lv<TOP)options+=upgrade(-1,"Mejorar a nivel "+next.lv,'+'+Math.round((impact[next.lv]/impact[t.lv]-1)*100)+' % potencia · +6 de alcance base · −2 s de recarga');
 }
 else {
  const boost=Math.round((impact[next.lv]/impact[t.lv]-1)*100);
  const milestone=t.lv===4?routeCards[t.id][t.path]?.[2]:'';
  options=upgrade(-1,"Mejorar a nivel "+(t.lv+1),`+${boost} % potencia base · +6 de alcance base${milestone?' · '+milestone:' · '+ability(next)}`);
 }
 get("roster").innerHTML=`<div class="info ${t.lv===3?"split":""}" style="--tcolor:${d.c}">
 <div class="infohead">${avatar(t.id)}<div><strong>${d.short} · Niv. ${t.lv}</strong><small>${d.job} · Puesto ${t.slot+1}</small></div><button class="mini" data-act="deselect" aria-label="Volver al equipo">${icon('close')}</button></div>
 ${t.path>=0?`<div class="route-selected route-${t.path===0?'a':'b'}">${t.path===0?'A':'B'} · ${routeCards[t.id][t.path][0]}</div>`:''}
 <div class="tierbar" aria-label="Nivel ${t.lv} de ${TOP}">${Array.from({length:TOP},(_,i)=>`<span class="${i>=t.lv?'':i<5?'earned':'legend'}"></span>`).join("")}</div>
 ${options}
 <details class="post-details"><summary>${ability(t)} · detalles</summary><p class="infocopy">${t.lv===3?'Elegí una ruta para el resto de la guardia.':t.lv>=6?d.effect+' <b class="goldtext">'+(t.lv===TOP?'Nivel máximo · ':'')+'Recarga de '+recharge(t.lv)+' s.</b>':t.lv>3?d.branches[t.path][2]:d.desc}</p></details>
 <button class="micro" data-act="sell"><span>Retirar puesto</span><span>+${refund(t)} monedas</span></button>
 ${linked.length?'<div class="linktext">✦ '+linked.join(' · ')+'</div>':''}
 <small class="dim">Alcance ${Math.round(t.range)} · <span id="shots">${t.shots}</span> atenciones</small></div>`
}
function privacyOptions(){
 if(!gdStats.available())return;
 show('privacy','Estadísticas opcionales',`<p>¿Nos ayudás a mejorar el juego? Umami registra visitas aproximadas, fecha de ingreso, segundos de juego activo y resultados de guardias. No enviamos nombres, correos ni tu partida guardada; Umami procesa la IP para estimar visitantes sin guardarla en los registros estándar.</p><p>Podés jugar igual sin compartir estadísticas y cambiar esta decisión en Ajustes.</p>${btn('stats-choice','Permitir estadísticas','gold',1)}${btn('stats-choice','Jugar sin estadísticas','',0)}<p class="credits"><a href="https://umami.is/privacy" target="_blank" rel="noopener noreferrer">Privacidad de Umami</a></p>`);
}
function options(){
 const ranges=[['musicVolume','Volumen de música'],['effectsVolume','Volumen de efectos']].map(([key,label])=>
   `<label>${label}<input aria-label="${label}" type="range" data-adjust="${key}" min="0" max="100" value="${Math.round(profile[key]*100)}"></label>`).join('');
 const choices=['baja','media','alta','ultra'].map((q,j)=>`<button data-act="quality" data-val="${j}" aria-pressed="${profile.quality===q}">${q}</button>`).join('');
 show('options','Ajustes de la guardia',`<div class="gd-options">${ranges}<p>Calidad gráfica</p><div class="gd-quality" role="group" aria-label="Calidad gráfica">${choices}</div><small>Bajá la calidad si tu teléfono necesita más fluidez.</small></div>${gdStats.available()?btn('privacy','Estadísticas: '+(gdStats.enabled()?'activadas':'desactivadas')):''}${btn('close','Volver','gold follow')}`);
}
function syncQuality(){
 const scale={baja:1,media:1.35,alta:2,ultra:2.5}[profile.quality]||2;
 const width=Math.round(800*scale),height=Math.round(544*scale);
 if(gameCanvas.width!==width||gameCanvas.height!==height){gameCanvas.width=width;gameCanvas.height=height}
 ctx.setTransform(width/800,0,0,height/544,0,0);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=scale<2?'low':'medium';
}
document.addEventListener('input',e=>{
 const key=e.target.dataset.adjust;
 if(!['musicVolume','effectsVolume'].includes(key))return;
 profile[key]=Math.max(0,Math.min(1,Number(e.target.value)/100));soundInfo();save();
});
function hud(){
 if(!S||!visibleGame)return;
 const set=(id,value)=>{const el=get(id);if(el.textContent!==String(value))el.textContent=value};
 set("stage",S.infinite?"Infinito":(S.level+1)+" · "+maps[S.map].name);
 set("clock",clockText()+(window.innerWidth>800&&!S.infinite?" · "+levels[S.level]:"")+(window.innerWidth>800?" · Equipo "+teamLevel():""));
 set('cash',S.cash);set('beds',S.beds);set('wave',(S.phase==='prep'?S.w+1:S.w)+(S.infinite?'':'/'+S.total));
 for(const b of get('speeds').querySelectorAll('button'))b.setAttribute('aria-pressed',Number(b.dataset.val)===profile.speed);
 const auto=get('autowaves');
 auto.setAttribute('aria-pressed',profile.autoWaves);
 set('autowaves','Auto: '+(profile.autoWaves?'ON':'OFF'));
 auto.setAttribute('aria-label','Oleadas automáticas: '+(profile.autoWaves?'activadas':'desactivadas'));
 set('countdown',autoDisplay>0?'Siguiente oleada en '+autoDisplay+' s':'');
 get('countdown').hidden=autoDisplay<=0;
 const go=get('go'),wave=S.phase==='wave';
 const leadBoss=wave?S.enemies.find(p=>p.wardBoss&&p.hp>0):null;
 const infoBoss=get('ward-boss');infoBoss.hidden=!(leadBoss||(wave&&S.boss));
 if(leadBoss){
  set('ward-boss-label','★ '+wardBossLabel(leadBoss));get('ward-boss-bar').hidden=false;
  get('ward-boss-bar').value=Math.max(0,Math.round(leadBoss.hp/leadBoss.max*100));
  infoBoss.title=wardBossProfiles[leadBoss.wardBoss].tip;
 }else if(wave&&S.boss){
  set('ward-boss-label',S.enemies.some(p=>p.type===3)?'★ '+bossName():S.queue.some(p=>p.type===3)?'Se acerca: '+bossName():'Jefe atendido · '+bossName());
  get('ward-boss-bar').hidden=true;infoBoss.title='';
 }
 go.classList.toggle('running',wave);
 if(wave){
  const n=S.count-S.queue.length-S.enemies.length;
  const pending=S.enemies.length+S.queue.length;
  set('go',!pending?'Cerrando · Pausar':'Pausar · '+pending+' pendientes');
  const timeRatio=S.waveWindow?Math.min(.985,(S.waveClock||0)/S.waveWindow):0;
  const fraction=Math.min(99,Math.floor(100*Math.max(n/S.count*.95,timeRatio*.90)));
  go.title='Pausar guardia';go.style.setProperty('--n',fraction+'%');
  get('wave-progress').value=fraction;
  set('pending-patients',pending+' pendientes · '+n+' procesados');
 }else{
  const label=(S.w?'Iniciar oleada '+(S.w+1):'Iniciar oleada');
  if(go.textContent!==label)go.innerHTML=icon('play')+label;
  go.title="Iniciar oleada"
 }
 get('wave-status').hidden=!wave;
 const crowd=wave?crowdThemes[S.crowd]:null;
 get('crowd-label').hidden=!crowd;
 if(crowd){set('crowd-label',crowd.title);get('crowd-label').style.setProperty('--crowd',crowd.accent)}
 const consult=get('consult');
 const left=consultLeft();
 set('consult',left?'Interconsulta '+left:'Interconsulta 0');
 consult.setAttribute('aria-label',left?'Pedir interconsulta, '+left+' disponibles':'Sin interconsultas disponibles');
 consult.disabled=!left||!wave;
 const offer=wave&&S.marOffer>0;
 const active=!!(S.mariana?.remaining>0);
 get('mariana-notice').hidden=!offer;
 get('mariana-status').hidden=!active;
 get('jose-status').hidden=!(S.joseBuff>0);
 if(S.joseBuff>0)set('jose-status','☕ Café de José · '+Math.ceil(S.joseBuff)+' s'+(wave?'':' de combate'));
 if(offer)set('mariana-clock',Math.ceil(S.marOffer)+' s para activar');
 if(active)set('mariana-status','✦ Mariana · '+Math.ceil(S.mariana.remaining)+' s de combate');
 const t=selectedTower();
 if(get("shots")&&t)set("shots",t.shots);
 if(get('ult')&&t)set('ult',t.reload>0?'Recarga · '+Math.ceil(t.reload)+' s':'Activar poder');
 document.querySelectorAll('.pickbtn[data-act="doc"]').forEach(el=>{
  const id=Number(el.dataset.val);el.style.opacity=(docs[id].price>S.cash)?.6:1
 })
}
function pauseMenu(){
 if(!S||!['prep','wave'].includes(S.phase))return;
 save();
 show('pause','Guardia en pausa',`<p>${S.infinite?'Modo infinito':'Nivel '+(S.level+1)+' · '+levels[S.level]} · ${S.resolved} casos resueltos</p>
 ${teamProgress()}
 ${btn("close","Seguir jugando","gold")}
 ${btn("chat","Chat del Grupo D · "+S.chat.history.length)}
 ${btn("patient-guide","Tipos de pacientes")}
 <div class="pair">${btn("sound",profile.sound?'Silenciar':'Activar sonido')}${btn("help","Cómo jugar")}</div>
 ${btn("options","Ajustes de audio y gráficos")}
 <div class="pair">${btn("restart","Reiniciar")}${btn("menu",saveOK?"Guardar y salir":"Ir al inicio")}</div>
 <div class="credits">${saveOK?'Guardado automático activo en este navegador.':'Almacenamiento no disponible. El avance solo durará hasta que cerrés esta página.'} Las frases del chat son ficticias.</div>`)
}
function finish(won){
 save();
 let starCount=S.beds===MAXBEDS?3:S.beds>=4?2:1;
 let title=won?S.level===24?'¡Sobreviviste al San Juan!':'¡Guardia completada!':S.infinite?'Fin de la guardia':'Sin camillas libres';
 let lead=won?'07:00 · Llegó el relevo':S.infinite?'Oleadas superadas · '+(S.w-1):'Se llenó Emergencias';
 show("end",title,`<div class="score"><div class="huge">${won?stars(starCount):icon(S.infinite?'cup':'heart')}</div><h3>${lead}</h3><div>${S.resolved} casos resueltos · ${S.beds} camillas libres</div><div>${S.score.toLocaleString("es-CR")} puntos</div></div>
 ${teamProgress()}
 ${!won&&!S.infinite?(raEligible()?`<p><strong>RA llega al reintentar.</strong> Trae refuerzos y presupuesto para ordenar la casa.</p>`:`<p>Intentos sin completar esta guardia: ${guardLosses(S.level)}/5. Con 5 derrotas se suma RA en el siguiente intento.</p>`):''}
 ${won?(S.level===24?btn("new","Jugar modo infinito","gold",-1):btn("new","Siguiente nivel · "+(S.level+2),"gold",S.level+1)):btn("new","Reintentar","gold",S.infinite?-1:S.level)}
 <div class="pair">${won?btn('new','Repetir nivel','',S.level):btn("menu","Menú principal")}${btn("returnCampaign","Campaña")}</div>${btn("chat","Chat del Grupo D")}${won?btn("menu","Menú principal"):''}`,true)
}
function closeAction(){
 if(kindModal==='end')menu();
 else if(kindModal==='chat'&&visibleGame){if(S.phase==='won'||S.phase==='over')finish(S.phase==='won');else pauseMenu()}
 else if(kindModal==='clip')studio();
 else if(['bio','combos'].includes(kindModal)&&!visibleGame)team();
 else if(kindModal==='privacy'&&visibleGame)pauseMenu();
 else if(visibleGame&&['help','restart','options','patient-guide'].includes(kindModal))pauseMenu();
 else closeDialog()
}
m.addEventListener('cancel',e=>{e.preventDefault();closeAction()});
m.addEventListener('click',e=>{if(e.target===m&&kindModal!=='end')closeAction()});
function doAction(a,v){
 if(a==='stats-choice'){gdStats.choose(v===1);return visibleGame?pauseMenu():closeDialog()}
 if(a==='privacy')return privacyOptions();
 if(a==='play'||a==='resume')return startGame(unlocked(),false,!!savedGame);
 if(a==="new")return startGame(v<0?0:v,v<0);
 if(a==='returnCampaign'){menu();return campaign()}
 if(a==="mission")return chooseMission(v);
 if(a==="infinite")return chooseMission(0,true);
 if(a==='prompt'&&installPrompt){installPrompt.prompt();installPrompt.userChoice.then(()=>{installPrompt=null;closeDialog()});return}
 if(a==='sound'){profile.sound=!profile.sound;save();soundInfo();unlockAudio();if(profile.sound)noise('tap');if(kindModal==='pause')pauseMenu();return}
 const ui={close:closeAction,campaign,team,bio,install,combos:synergy,help:guide,achievements,menu,studio,previewclip,options,covercredit:coverCredits};
 if(ui[a])return ui[a](v);
 if(a==='quality'){
  const q=['baja','media','alta','ultra'][v];if(!q)return;
  profile.quality=q;syncQuality();save();if(S&&visibleGame)drawFrame(0);options();return;
 }
 if(!S)return;
 const t=selectedTower();
 switch(a){
 case 'patient-guide':show('patient-guide','Tipos de pacientes',Object.values(patientCards).map(p=>`<p class="patient-guide-card" style="--patient:${p.color}"><strong>${p.tag} · ${p.name}</strong><br>${p.tip}</p>`).join('')+btn('close','Volver'));break;
 case 'consult':show('consult','Interconsulta de guardia',`<p>Te quedan ${consultLeft()} de ${consultLimit()} llamadas gratis. Elegí a un especialista durante una oleada.</p>${[0,1].map(i=>consultReady(i)?btn('consult-call',i===0?'Llamar a Mariana · Reumatología':'Llamar a José Benavides · Neurología','gold',i):'<p class="dim">'+(i===0?'Mariana':'José Benavides')+' no está disponible en este momento.</p>').join('')}${btn('close','Volver')}`);break;
 case 'consult-call':if(requestConsult(v)){closeDialog();save();hud()}break;
 case 'mariana':if(marianaActivate()){save();hud()}break;
 case 'prop':
  noise(v===0?'guardia-return':'tap');toast(v===0?'Cafetería · El café cuenta como supervivencia.':'Monitor del Grupo D · '+S.beds+' de 8 camillas libres.');
  effects('ring',v===0?210:505,505,v===0?'#ffdab3':'#7afce4');break;
 case "pause":pauseMenu();break;
 case "chat":chatHistory();break;
 case "restart":show("restart","¿Reiniciar la guardia?",'<p>Se perderá el avance de esta partida. Tus estrellas y logros se conservan.</p>'+btn("new","Reiniciar","gold",S.infinite?-1:S.level)+btn('close','Cancelar'));break;
 case "deselect":slotSel=docSel=-1;renderPanel();break;
 case "speed":if([1,2,3].includes(v)){profile.speed=v;hud();save()}break;
 case "auto":profile.autoWaves=!profile.autoWaves;autoLeft=null;autoDisplay=-1;hud();save();break;
 case "slot":pickSlot(v);break;
 case "doc":pickDoc(v);break;
 case "upgrade":
   if(!improve(t,v))toast('Te faltan '+(costUp(t)-S.cash)+' monedas para la mejora.');
   else refresh();
   break;
 case "sell":show("sell","Retirar puesto",`<p>Recuperás ${refund(t)} monedas por el puesto de ${docs[t.id].job}. Si volvés a contratarlo, empezará en nivel 1.</p>${btn("sold","Retirar y recuperar "+refund(t),"gold")}${btn('close','Cancelar')}`);break;
 case "sold":closeDialog();release(t);slotSel=-1;refresh();break;
 case "ult":if(!ultimate(t))toast(guardiaAway(t)?'Ese médico está fuera del puesto.':t.reload?'El poder se está recargando.':'Activá el poder cuando haya casos en el mapa.');else refresh();break;
 case "wave":
   if(S.phase==='wave')pauseMenu();
   else if(!launch())toast('Elegí un médico y tocá un puesto + para empezar.');
   else{autoLeft=null;autoDisplay=-1;slotSel=docSel=-1;refresh()}
   break;
 case "power":
   if(!powerup(v)){
    if(S.phase!=='wave')toast(['El café acelera al equipo durante 9 segundos.','Liberá tres camillas durante una oleada.','Reuní las siete especialidades y activá la junta durante una oleada.'][v]);
    else if(v===1)toast('Todas las camillas están disponibles.');
    else if(v===2)toast(!completeTeam()?'La junta necesita las siete especialidades.':'Esperá a que ingresen los pacientes.');
   }else refresh();
 }
}
document.addEventListener('click',e=>{
 let el=e.target.closest('button[data-act]');if(!el||el.disabled)return;
 unlockAudio();if(el.dataset.act!=="sound")noise('tap');
 doAction(el.dataset.act,Number(el.dataset.val))
});
document.addEventListener('keydown',e=>{
 if(m.open||!visibleGame||e.repeat)return;
 if(e.key==='Escape'){e.preventDefault();if(slotSel>=0||docSel>=0)doAction('deselect');else pauseMenu()}
 if(e.code==='Space'&&(e.target===document.body||!e.target.matches('button:focus-visible'))){e.preventDefault();unlockAudio();doAction("wave")}
});
let ac=null,master=null,gdMusicBus=null,gdFxBus=null,lastNote=-Infinity;
function unlockAudio(){
 if(!profile.sound)return;
 try{
   if(!ac){const AC=window.AudioContext||window.webkitAudioContext;ac=new AC();master=ac.createGain();master.gain.value=.44;master.connect(ac.destination);gdMusicBus=ac.createGain();gdFxBus=ac.createGain();gdMusicBus.connect(master);gdFxBus.connect(master);soundInfo()}
   if(ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{}
}
function soundInfo(){
 document.querySelectorAll(".sound").forEach(el=>{
  el.innerHTML=icon(profile.sound?'sound':'mute');el.title=profile.sound?'Silenciar':'Activar sonido';el.setAttribute("aria-label",el.title);el.setAttribute("aria-pressed",String(profile.sound))
 });
 if(master){
  master.gain.setTargetAtTime(profile.sound?.44:0,ac.currentTime,.04);
  gdMusicBus.gain.setTargetAtTime(profile.musicVolume,ac.currentTime,.05);
  gdFxBus.gain.setTargetAtTime(profile.effectsVolume,ac.currentTime,.05)
 }
}
function beep(hz,secs=.13,wave='sine',volume=.09,delay=0,to=0){
 if(!ac||!profile.sound||ac.state!=='running')return;
 const a=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+delay;
 a.type=wave;a.frequency.setValueAtTime(hz,t);if(to)a.frequency.exponentialRampToValueAtTime(to,t+secs);
 v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(volume,t+.009);v.gain.exponentialRampToValueAtTime(.0001,t+secs);
 a.connect(v);v.connect(gdFxBus);a.start(t);a.stop(t+secs+.03)
}
function noise(k,i=0,lv=1){
 if(!profile.sound||!ac)return;
 if(k==='shot'){if(ac.currentTime-lastNote<.088)return;lastNote=ac.currentTime}
 if(guardiaSfx(ac,gdFxBus,k,i,lv))return;
 if(k==='shot'){
  const f=[494,740,587,659,392,330,784][i], ratio=[.6,1.6,1.2,.88,.49,.73,2.1][i];
  beep(f,.11+lv*.006,['triangle','sine','square','sine','triangle','sine','sawtooth'][i],.032,0,f*ratio);
  if(lv>=5)beep(f*(i%2?1.5:2),.13,'sine',.026,.039,f*.93);
  if(lv>=9)beep(f*.48,.19,'triangle',.026,.064,f*.31)
 }else if(k==='haunt'){
  beep(126,.92,'sine',.064,0,73);beep(179,1.15,'triangle',.025,.17,103);
  if(i)beep(211,.8,'sine',.04,.46,68);
 }else if(k==='tap')beep(510,.078,'triangle',.08,0,652);
 else if(k==='clear')beep(889,.12,'sine',.068,0,1155);
 else if(k==='bad')beep(268,.4,'triangle',.24,0,75);
 else {
  const tune={up:[523,659,784],go:[392,523,659,784],win:[523,659,784,1046,784,1046],power:[440,554,659,880]}[k]||[523,660];
  tune.forEach((f,j)=>beep(f,.2,"square",.053,j*.092))
 }
}
function music(){if(ac&&gdMusicBus)guardiaMusic(ac,gdMusicBus,S,visibleGame,paused)}
eventsOut=(k,v,q,i,lv)=>{
 switch(k){
 case 'session':save();break;
 case 'consult':save();hud();break;
 case 'patient-arrival':banner(patientCards[v.role].line,4200);noise('tap');break;
 case 'ra':
   banner('RA · '+q,3500);
   if(v==='bonus'){noise('up');effects('ult',400,236,'#ffde92','+'+i+' monedas',0,0,0,1.4);renderPanel();hud()}
   save();break;
 case 'jefferson':
   banner('San Jefferson · '+q,3150);
   if(v==='scold'){noise('guardia-intern')}else noise('up');
   save();break;
 case 'jose':
   if(v==='arrival')comicCue('coffee',-1,1.75);
   if(v==='boost')noise('up');
   if(v==='arrival'||v==='deliver'||v==='tape')banner('José · '+q,v==='tape'?3300:2250);
   save();break;
 case 'jcup':
   effects('jose-toast',q[0],q[1]-27,'#ffd295','',0,0,0,1.0);noise('tap');break;
 case 'guardia':
   if(v==='intern')comicCue('intern',-1,2.55);
   if(v==='depart'&&i===5)comicCue('coffee',5,1.95);
   if(v==='depart'&&i===2)comicCue('ubp',2,2.1);
   if(v==='intern')noise('guardia-intern');
   else if(v==='return')noise('guardia-return');
   banner(q,2950);break;
 case 'mariana':
   if(v==='enter'||v==='supernatural')comicCue('mariana',-1,2.15);
   if(v==='expire'){hud();break}
   if(v!=='offer'){
    banner((v==='supernatural'?'Tormenta reumatológica sobrenatural · ':'')+q,v==='supernatural'?4700:2600);
    if(v==='enter'||v==='supernatural'||v==='storm')S.cameraKick=.8;
   }
   noise('mariana-'+v);hud();break;
 case 'marfx':
   effects('mar-'+v,q.x,q.y-30,'#e7abff','',i?.x||0,i?.y||0,lv||0,
    v==='storm'||v==='supernatural'?2.2:1.1);
   break;
 case 'marflash':effects('number',v.x+12,v.y-20,'#ffe2ad','✦',0,0,0,.48);break;
 case 'route-shot': {
   const renders=t=>t===3||t===5||t===6;
   if(profile.quality==='baja'&&v.shots%2===0)break;
   effects('route-shot',v.x,v.y-19,v.path===0?'#a4ffe9':'#ffda8a',String(v.path),q.x,q.y-11,v.id,renders(v.id)?.62:.45);
   break;
 }
 case "shot":effects("shot",v.x,v.y-21,color(i),String(lv),q.x,q.y-15,i,i===1?.40:.31);noise("shot",i,lv);break;
 case "impact":
   effects("impact",v.x,v.y-13,color(i),String(lv.lv),0,0,i,.36);
   if(lv.critical&&v.i%4===0)effects('comic-hit',v.x+12,v.y-25,color(i),'',0,0,i,.59);
   effects(lv.critical?"critical":"number",v.x-8+(v.i%4)*5,v.y-35,lv.critical?"#ffdd86":"#e4fbff",String(q),0,0,i,.67);
   break;
 case "clear":
   if(v.bonus)effects("number",v.x+4,v.y-52,"#ffe4a3","Magapa · +"+v.bonus+" extra",0,0,0,1.35);
   if(v.type===3){
    noise('boss-win');S.cameraKick=.8;for(const t of S.towers)t.celebrate=2.1;
    effects('celebrate',v.x,v.y-45,'#ffe3b2',v.nunBoss?'La sombra se disipa':'¡Jefe resuelto!',0,0,0,1.8)
   }
   effects("number",v.x+14,v.y-20,"#81ffd7","+"+q);effects("discharge",v.x,v.y,"#6fffce","",Math.sign(v.dir)||1,0,v.type,.7);noise("clear");break;
 case "haunt":if(v.secret)comicCue('ghost',-1,2);noise("haunt",v.secret?1:0);if(v.secret)banner("Evento secreto · Ronda de medianoche",4500);break;
 case "leak":effects("number",Math.max(30,Math.min(771,v.x)),v.y-30,"#ff929a","−"+wardBossCamillas(v));noise('bad');break;
 case 'build':case 'upgrade':case 'sell':
   effects("ring",v.x,v.y-15,color(v.id));noise(k==='sell'?'tap':'up');
   if(k==='upgrade'&&v.lv===TOP){v.celebrate=3;effects('celebrate',v.x,v.y-52,color(v.id),'¡Rango máximo!',0,0,v.id,1.7)}
   if(k==='build')v.celebrate=1.3;
   if(k==="upgrade")banner(docs[v.id].short+' · '+(v.lv===TOP?'Nivel máximo':"Nivel "+v.lv)+' · '+ability(v),2100);
   break;
 case 'line':{waitingLines.push(v);const t=S?.towers.find(t=>t.id===v.id);if(t)t.talking=2.5;break}
 case 'combo':banner('Combo · '+v,2300);break;
 case 'arcane-pop':noise('power');break;
 case 'crowdGroup':
   if(q===0)banner(crowdThemes[v].title+' · ¡Llegó la primera bandada!',3500);
   if(q<6)noise('tap');break;
 case 'launch':
   comicCue('launch',-1,1.7);
   get('event').hidden=true;noise('go');
   if(S.event===1)gameCanvas.classList.add("paper");
   if(S.boss)banner('Última oleada · '+bossName(),3400);
   else if(S.event!==-1)banner(events[S.event].join(' · '),3900);
   else if(S.w===1)banner(S.infinite?'Modo infinito':levels[S.level],2100);
   break;
 case "relapse":banner("Muestra hemolizada · ¡Hay que repetirla!");noise('bad');break;
 case "boss":
   comicCue('boss',-1,2.1);noise('bad');
   banner('★ '+wardBossLabel(v)+(v.wardBoss?' · '+wardBossProfiles[v.wardBoss].line:''),4000);hud();break;
 case "award":banner("Logro · "+v);noise('up');break;
 case "rest":
   comicCue('clear',-1,1.7);
   noise("wave-win");for(const t of S.towers)t.celebrate=2.2;
   banner('Oleada '+S.w+' · +'+restPay(S.w)+' monedas'+(!S.infinite&&S.w%5===0?' (incluye bono de 150)':''));
   if(profile.stats.waves%10===0&&profile.stats.waves<=350)toast('¡El equipo subió a nivel '+teamLevel()+'!');
   renderPanel();save();break;
 case "end": {
   gdStats.finish(v,S.level,S.infinite);const session=S;save();noise(v?'win':'bad');
   if(v){effects('celebrate',400,248,'#ffe5a5','¡Llegó el relevo!',0,0,0,1.45);for(const t of S.towers)t.celebrate=2}
   else for(const t of S.towers)t.react=2;
   setTimeout(()=>{if(S===session&&visibleGame)finish(v)},v?1000:480);break;
 }
 case "special":S.cameraKick=.62;effects("ult",q?.x??400,q?.y??272,color(v),docs[v].ult,0,0,v,2.75);noise('power');break;
 case "power":noise("power");if(v===2){effects("ult",400,272,"#68ffdf","Junta médica extraordinaria",0,0,7,1.4);effects('icu',415,300,'#78ffff','Soporte vital',0,0,0,1.7);S.cameraKick=.55;}
   else banner(v===1?"Se liberaron camillas":"Café de guardia · 9 s");break;
 }
};
const sky=get("sky"),sg=sky.getContext('2d');
let starscape=[],last=0,lastHud=0,lastSave=0,lastSky=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resetSky(){
 sky.width=home.offsetWidth;sky.height=home.offsetHeight;
 starscape=Array.from({length:Math.floor(sky.width/14)},()=>[Math.random()*sky.width,Math.random()*sky.height*.36,Math.random()*10])
}
function animateSky(t){
 sg.clearRect(0,0,sky.width,sky.height);
 for(const [x,y,p] of starscape){
   if(x>sky.width*.56||y>sky.height*.26&&x<sky.width*.35)continue;
   sg.globalAlpha=.38+.35*Math.sin(t+p);
   rect(sg,x,y,2,2,"#f9eeac");
   if(p<1.3){rect(sg,x-2,y,6,2,'#ffffff99');rect(sg,x,y-2,2,6,'#ffffff99')}
 }
}
function loop(ts){
 const realDt=last?Math.min(.5,Math.max(0,(ts-last)/1000)):0,dt=Math.min(.10,realDt);last=ts;
 gdStats.sample(visibleGame&&S&&!paused&&(S.phase==='wave'||S.phase==='prep'),ts);
 if(visibleGame&&S&&!paused){
  S.comicClock=(S.comicClock||0)+dt;
  if(S.comic)S.comic.remaining=Math.max(0,S.comic.remaining-dt);
  presentLine(dt);
  tickAuto(realDt);
  marianaOfferStep(realDt);
  S.cameraKick=Math.max(0,(S.cameraKick||0)-dt);
  for(const t of S.towers){t.celebrate=Math.max(0,(t.celebrate||0)-dt);t.talking=Math.max(0,(t.talking||0)-dt)}
  if(S.phase!=='wave'&&S.jose)joseStep(dt,false);
  if(S.phase!=='wave'&&S.jefferson)jeffersonStep(dt,false);
  if(S.phase!=='wave'&&S.mariana?.exit>0)marianaStep(dt,Math.random,false);
  if(S.phase==="wave"){
   let time=dt*profile.speed;
   while(time>0){const d=Math.min(1/45,time);step(d);time-=d;if(S.phase!=='wave')break}
   if(ts-lastSave>1800){save();lastSave=ts}
  }
  if(ts-lastHud>130){gameCanvas.classList.toggle('paper',S.event===1&&S.evTime>0);hud();lastHud=ts}
  drawFrame(calm?0:ts/1000,dt)
 }else if(!visibleGame&&!calm&&ts-lastSky>65&&!m.open){animateSky(ts/1000);lastSky=ts}
 music();
 requestAnimationFrame(loop)
}
window.addEventListener("pagehide",save);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
   if(visibleGame&&!paused&&(S?.phase==='wave'||autoLeft!==null))pauseMenu();
   save();if(ac?.state==='running')ac.suspend().catch(()=>{})
 }
});
window.addEventListener('resize',()=>{if(!visibleGame)resetSky()});
mainLabel();resetSky();soundInfo();syncQuality();requestAnimationFrame(loop);
if(gdStats.needsChoice())privacyOptions();
// An ordinary reload must never touch the game's saved data.
let gdRegistration=null,gdUpdating=false;
const gdCanUpdate=('serviceWorker' in navigator&&location.protocol==='https:');
function gdRegister(){
 if(!gdCanUpdate)return Promise.resolve(null);
 return navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
  .then(r=>{gdRegistration=r;return r}).catch(()=>null);
}
if(gdCanUpdate)gdRegister();
window.refreshGrupoD=async function(){
 if(gdUpdating)return;gdUpdating=true;
 save();
 const b=get('reload-game');
 b.textContent='Actualizando…';b.disabled=true;
 try{
  const r=gdRegistration||(await Promise.race([gdRegister(),new Promise(ok=>setTimeout(()=>ok(null),2100))]));
  if(r)await Promise.race([r.update().catch(()=>{}),new Promise(ok=>setTimeout(ok,1650))]);
 }catch{}
 window.location.reload();
};
window.addEventListener('pageshow',e=>{
 if(e.persisted&&gdRegistration)gdRegistration.update().catch(()=>{});
});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&gdRegistration)gdRegistration.update().catch(()=>{});
});
