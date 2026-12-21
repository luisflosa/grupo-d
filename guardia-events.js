"use strict";

// Simulation time only. Advance from engine step(dt), never the animation clock.
const GUARDIA_ERRANDS = {
  5: { line: "Voy por un café", label: "CAFÉ", min: 8, max: 12, y: 58 },
  2: { line: "Voy para la UBP", label: "UBP", min: 20, max: 30, y: 486 }
};
const GUARDIA_PATIENTS = 5;
const GUARDIA_INTERN_LINE = "¿¡Los hemocultivos son urgentes!?";
const GUARDIA_GESTURES = {
  0: ["Mario señala la mesa.", "Mario saluda con su taza."],
  1: ["Felipe hojea el expediente.", "Felipe saluda desde su puesto."],
  2: ["Valeria saluda desde su puesto.", "Valeria acomoda su libreta."],
  3: ["Diana y Ricardo comparan notas.", "Diana y Ricardo se saludan."],
  4: ["Geraldine saluda al equipo.", "Geraldine busca su taza."],
  5: ["Diego saluda al equipo.", "Diego revisa su libreta."],
  6: ["Silvana saluda al equipo.", "Silvana devuelve el saludo."]
};
const guardiaBetween = (min, max) => min + Math.random() * (max-min);
const guardiaBound = (n, min, max) => Math.max(min, Math.min(max,n));
const guardiaLerp = (a,b,f) => a + (b-a)*guardiaBound(f,0,1);

function guardiaState() {
  if (!S) return null;
  if (!S.guardia) {
    S.guardia = { clock:0, away:null, intern:null, gesture:null, lastDoctor:-1,
      nextErrand:guardiaBetween(23,40), nextGesture:guardiaBetween(9,17) };
  }
  return S.guardia;
}

function guardiaLaunch() {
  const st = guardiaState();
  if (!st) return;
  st.intern = null;
  st.errandWave=Math.random()<.28?S.w:-1;
  // Cleared waves are global across turn changes; +1 is the incoming wave.
  const wave = (Number(profile.marWaves) || Number(profile.stats.waves) || 0) + 1;
  const last = Number.isFinite(profile.guardiaInternWave) ? profile.guardiaInternWave : -Infinity;
  if (wave-last < 8 || Math.random() >= .05) return;
  // A normal incoming wave always has regular patients. Never clone the boss.
  const templates = S.queue.filter(p => p.type !== 3);
  if (!templates.length) return;
  profile.guardiaInternWave = wave;
  st.intern = { at:st.clock+guardiaBetween(3,6), wave:S.w, began:false, added:false,
    templates:templates.slice(-GUARDIA_PATIENTS).map(p => ({...p})) };
}

function guardiaAway(t) {
  const task = S && S.guardia && S.guardia.away;
  return !!(t && task && task.id === t.id && task.slot === t.slot);
}

function guardiaTowerPosition(t) {
  if (!t || !guardiaAway(t)) return null;
  const st = S.guardia, task = st.away;
  const elapsed = st.clock-task.start;
  const fraction = elapsed < task.walk ? elapsed/task.walk :
    elapsed >= task.duration-task.walk ? (task.duration-elapsed)/task.walk : 1;
  return [guardiaLerp(t.x,task.x,fraction),guardiaLerp(t.y,task.y,fraction)];
}

function guardiaHasPending() {
  const st = S && S.guardia;
  return !!(st && st.intern && !st.intern.added && st.intern.wave === S.w);
}

function guardiaAddPatients(scene) {
  let nextIndex = S.count;
  for (const p of [...S.queue,...S.enemies]) nextIndex = Math.max(nextIndex, (Number(p.i)||0)+1);
  for (let j=0;j<GUARDIA_PATIENTS;j++) {
    const p = scene.templates[j%scene.templates.length];
    const i = nextIndex++;
    S.queue.push({...p, i, role:undefined,bonus:undefined,motion:0,confused:0,confuseLock:0,crowd:undefined,crowdGroup:undefined,crowdAt:undefined,hp:p.max, d:0, slow:0, mark:0, stun:0, flash:0, dir:1,
      alt:i%4, revive:false});
  }
  S.count+=GUARDIA_PATIENTS;
  scene.added=true;
}

function guardiaStep(dt) {
  if (!S || S.phase !== "wave" || !Number.isFinite(dt) || dt <= 0) return;
  const st = guardiaState();
  st.clock+=dt;
  const t = st.clock;
  const scene = st.intern;
  if (scene && scene.wave === S.w) {
    const elapsed=t-scene.at;
    if (elapsed>=0 && !scene.began) {
      scene.began=true;
      eventsOut("guardia","intern",GUARDIA_INTERN_LINE,-1);
    }
    if (elapsed>=1.35 && !scene.added) guardiaAddPatients(scene);
    if (elapsed>=5.7) st.intern=null;
  }
  const away = st.away;
  if (away) {
    const stillHere=S.towers.some(doc => doc.id===away.id && doc.slot===away.slot);
    if (!stillHere || t-away.start>=away.duration) {
      st.away=null;
      st.nextErrand=t+guardiaBetween(36,68);
      if (stillHere) eventsOut("guardia","return",away.id===5?"Diego volvió con café.":"Valeria volvió de la UBP.",away.id);
    }
  } else if (t>=st.nextErrand && S.enemies.length && st.errandWave===S.w && S.towers.length>=2 && S.beds>=4) {
    let eligible=S.towers.filter(doc => GUARDIA_ERRANDS[doc.id]);
    if (eligible.length>1) eligible=eligible.filter(doc => doc.id!==st.lastDoctor);
    if (eligible.length) {
      const doc=eligible[Math.floor(Math.random()*eligible.length)], rule=GUARDIA_ERRANDS[doc.id];
      st.lastDoctor=doc.id;st.errandWave=-1;
      st.away={id:doc.id,slot:doc.slot,start:t,duration:guardiaBetween(rule.min,rule.max),
        walk:guardiaBetween(1.3,1.9),x:doc.x>400?106:694,y:rule.y};
      eventsOut("guardia","depart",rule.line,doc.id);
    } else st.nextErrand=t+8;
  }
  if (st.gesture && t-st.gesture.start>=2.6) st.gesture=null;
  if (t>=st.nextGesture) {
    st.nextGesture=t+guardiaBetween(18,35);
    const atHome=S.towers.filter(doc => !guardiaAway(doc) && GUARDIA_GESTURES[doc.id]);
    if (atHome.length) {
      const doc=atHome[Math.floor(Math.random()*atHome.length)];
      const other=atHome.filter(x=>x!==doc).sort((a,b)=>Math.hypot(a.x-doc.x,a.y-doc.y)-Math.hypot(b.x-doc.x,b.y-doc.y))[0];
      const options=GUARDIA_GESTURES[doc.id], choice=Math.floor(Math.random()*options.length);
      st.gesture={id:doc.id,slot:doc.slot,start:t,other:other?{id:other.id,slot:other.slot}:null,
        mark:choice?"✋":"♪"};
      eventsOut("guardia","gesture",options[choice],doc.id);
    }
  }
}

function guardiaBubble(g,message,x,y,edge="#d9feff") {
  g.save();
  g.font="bold 12px system-ui, sans-serif";
  g.textAlign="center";g.textBaseline="middle";
  const w=Math.ceil(g.measureText(message).width)+20, h=24;
  x=guardiaBound(x,w/2+4,796-w/2);
  y=guardiaBound(y,h/2+4,540-h/2);
  g.fillStyle="#10213a";g.strokeStyle=edge;g.lineWidth=1.35;
  g.beginPath();
  if(typeof g.roundRect==="function")g.roundRect(x-w/2,y-h/2,w,h,6);
  else g.rect(x-w/2,y-h/2,w,h);
  g.fill();g.stroke();
  g.fillStyle="#fff";g.fillText(message,x,y+1);g.restore();
}

function guardiaDraw(g,now,reduced) {
  const st=S && S.guardia;
  if (!st) return;
  const elapsed=st.clock;
  const task=st.away;
  if (task) {
    const doc=S.towers.find(t=>t.id===task.id&&t.slot===task.slot);
    const pos=guardiaTowerPosition(doc);
    if (pos) {
      const [x,y]=pos, age=elapsed-task.start, d=docs[doc.id], rule=GUARDIA_ERRANDS[doc.id];
      const going=age<task.walk, returning=age>task.duration-task.walk, walking=going||returning;
      const dir=walking ? (task.x>=doc.x?1:-1)*(returning?-1:1) : 1;
      const bob=(walking&&!reduced)?Math.abs(Math.sin(age*13))*3:0;
      // Leave the original tower base and rank drawn by the game. This is the walking avatar.
      g.save();g.fillStyle="#0b1c3666";g.beginPath();g.ellipse(x,y+5,22,6,0,0,Math.PI*2);g.fill();
      g.translate(x,y-bob);g.scale(dir,1);g.drawImage(getSprite(d.sprite,false,walking&&!reduced?1+Math.floor(age*9)%2:0,doc.lv),-25,-55,50,61);
      if(doc.id===5&&returning){
        g.fillStyle='#ead8b8';g.fillRect(13,-24,9,10);g.strokeStyle='#ead8b8';g.lineWidth=2;g.beginPath();g.arc(22,-20,3,0,Math.PI);g.stroke();
        if(!reduced){g.strokeStyle='#dbeaff9c';g.beginPath();g.moveTo(16,-25);g.quadraticCurveTo(12+Math.sin(now*5)*3,-28,17,-33);g.stroke()}
      }g.restore();
      if(age<Math.min(3.2,task.walk+1.1)) guardiaBubble(g,rule.line,x,y-62,d.c);
      else if(!returning) guardiaBubble(g,rule.label,x,y-63,d.c);
    }
  }
  const gesture=st.gesture;
  if(gesture){
    const doc=S.towers.find(t=>t.id===gesture.id&&t.slot===gesture.slot);
    if(doc && !guardiaAway(doc)){
      const other=gesture.other&&S.towers.find(t=>t.id===gesture.other.id&&t.slot===gesture.other.slot);
      const age=elapsed-gesture.start;
      const bob=reduced?0:Math.sin(age*7)*4;
      if(!reduced){
        const side=other&&other.x<doc.x?-1:1;
        g.save();g.lineCap="round";
        g.strokeStyle="#e9fdff";g.lineWidth=4;
        g.beginPath();g.moveTo(doc.x+side*16,doc.y-25);
        g.lineTo(doc.x+side*23,doc.y-30);g.lineTo(doc.x+side*27,doc.y-40+bob);g.stroke();
        g.fillStyle=docs[doc.id].c;g.beginPath();g.arc(doc.x+side*27,doc.y-40+bob,3,0,Math.PI*2);g.fill();g.restore();
      }
      guardiaBubble(g,gesture.mark,doc.x+19,doc.y-67+bob,docs[doc.id].c);
      if(other && !guardiaAway(other) && age>=.65) guardiaBubble(g,"♪",other.x+17,other.y-66-bob,docs[other.id].c);
    }
  }
  const scene=st.intern;
  if(scene && scene.began){
    const age=elapsed-scene.at, lane=maps[S.map].paths[0], entrance=lane[0];
    const left=entrance[0]<400, offX=left?-30:830, stopX=left?96:704;
    const x=age<1.35?guardiaLerp(offX,stopX,age/1.35):age>4.45?guardiaLerp(stopX,offX,(age-4.45)/1.25):stopX;
    const y=guardiaBound(entrance[1]-37,92,486);
    const walk=age<1.35||age>4.45, bob=walk&&!reduced?Math.abs(Math.sin(age*14))*4:0;
    const direction=(left?1:-1)*(age>4.45?-1:1);
    g.save();g.translate(x,y-bob);g.scale(direction,1);
    g.fillStyle="#111f3570";g.beginPath();g.ellipse(0,4,17,5,0,0,Math.PI*2);g.fill();
    // Clipboard and badge identify the intern without adding a new player tower.
    g.drawImage(getSprite(2,false,walk&&!reduced?1+Math.floor(age*10)%2:0,1),-20,-43,40,48);
    g.fillStyle="#c3a77f";g.fillRect(8,-22,11,14);g.fillStyle="#f8f3cc";g.fillRect(10,-20,7,9);
    g.restore();
    if(age>=.75 && age<=4.45)guardiaBubble(g,GUARDIA_INTERN_LINE,x,y-49,"#ffdc80");
    if(scene.added && age>=1.35 && age<=4.45)guardiaBubble(g,"Interno · +5 pacientes",x,y+20,"#ffdc80");
  }
}
