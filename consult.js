"use strict";
// Free consults are shared between senior guests. Older saves used a boolean.
const consultLimit=(s=S)=>s.infinite?2:raEligible(s)?3:2;
const consultCount=(s=S)=>Number.isInteger(s.consultCount)?s.consultCount:s.consultUsed?1:0;
const consultLeft=(s=S)=>Math.max(0,consultLimit(s)-consultCount(s));
function consultReady(who){
 if(!S||S.phase!=='wave'||!consultLeft())return false;
 if(who===0)return !S.mariana&&!(S.marOffer>0);
 if(who===1)return !S.jose&&!(S.joseBuff>0)&&S.towers.length>0;
 return false;
}
function requestConsult(who){
 if(!consultReady(who))return false;
 S.consultCount=consultCount()+1;
 if(who===0){
  S.marOffer=marianaRules.offerTime;
  marianaActivate();
 }else joseStart();
 eventsOut('consult');
 return true;
}
// Independent rarity roll, so this event cannot change the normal wave seed.
function jeffersonWave(random=Math.random){
 S.jeffPlan=null;
 const n=profile.jeffWaves=(profile.jeffWaves||0)+1;
 if(S.jefferson||S.w<2||n-(profile.jeffLast??-10)<10||!S.towers.some(t=>t.id===1)||random()>=.03)return false;
 S.jeffPlan={time:9+random()*12};
 return true;
}
function jeffersonStep(dt,active=true){
 const v=S.towers.find(t=>t.id===1),pending=S.jeffPlan;
 if(active&&pending&&v&&!S.jefferson){
  pending.time-=dt;
  const cases=S.enemies.filter(p=>p.hp>0&&p.type!==3);
  if(pending.time<=0&&cases.length>=2&&!S.jose&&!S.mariana&&!S.haunt){
   S.jeffPlan=null;profile.jeffLast=profile.jeffWaves;
   const x=Math.max(47,Math.min(750,v.x+(v.x<400?47:-47))),y=Math.max(93,Math.min(495,v.y+12));
   const j=S.jefferson={x:448,y:67,line:'',phase:'arrival',face:1};
   joseWalk(j,x,y,'arrival');
  }
 }
 const j=S.jefferson;if(!j)return;
 if(!active&&j.phase!=='depart')joseWalk(j,448,66,'depart');
 j.age+=dt;
 const p=Math.min(1,j.age/j.motion),q=p*p*(3-2*p);
 j.x=j.ax+(j.bx-j.ax)*q;j.y=j.ay+(j.by-j.ay)*q;
 if(j.age<j.motion+j.hold)return;
 if(j.phase==='arrival'){
  j.line=v?'¡Diay, huevón! ¡Póngale, Vílchez!':'¡Diay! ¿Dónde se metió Vílchez?';
  j.face=v&&v.x<j.x?-1:1;j.phase='scold';j.age=0;j.motion=1.30;j.hold=0;
  if(v){v.talking=1.5;v.react=2}
  eventsOut('jefferson','scold',j.line,v);
 }else if(j.phase==='scold'){
  const targets=S.enemies.filter(p=>p.hp>0&&p.type!==3).sort((a,b)=>a.left-b.left).slice(0,3);
  for(const e of targets){
   eventsOut('shot',j,e,1,8);
   // Cartoon discharge, using the same growth, scoring and coin rewards as normal care.
   e.shield=false;e.revive=false;treat(e,e.hp+1,1,8);
  }
  j.line=targets.length?'¡Listo! Esos casos ya se van de alta.':'¡Listo, equipo!';
  joseWalk(j,448,66,'depart',.5);
  eventsOut('jefferson','clear',j.line);
 }else S.jefferson=null;
}
function drawJefferson(g,j,now,calm){
 const moving=j.phase!=='scold'&&j.age<j.motion;
 const swing=calm||!moving?0:Math.sin(now*13)*5,dir=j.face<0?-1:1;
 g.save();g.translate(j.x,j.y);joseOval(g,0,12,23,5,'#15182db0');
 g.translate(0,-Math.abs(swing)*.35);g.scale(dir,1);
 for(const side of [-1,1]){
  const foot=side*(7+swing);
  josePath(g,[[joseM,side*7,-4],[joseL,foot,11]],'','#24304c',6);
  joseOval(g,foot+1,12,5.5,2.6,'#ecf0f4',joseInk);
 }
 joseBox(g,-20,-29,40,32,9,'#dae9f4',joseInk);
 josePath(g,[[joseM,-9,-28],[joseL,0,-15],[joseL,9,-28],[joseZ]],'#683c8e',joseInk);
 joseBox(g,-15,-17,10,7,2,'#724a97','#4e3e70');
 joseText(g,'MI',-10,-12,5.5,'#fff');
 joseOval(g,0,-39,14,16,joseGrad(g,-13,-52,13,-28,'#b77755','#754331'),joseInk);
 josePath(g,[[joseM,-14,-42],[joseQ,-18,-58,0,-58],[joseQ,17,-59,15,-43],[joseL,10,-48],[joseQ,0,-45,-10,-48],[joseZ]],'#282137',joseInk);
 josePath(g,[[joseM,-10,-45],[joseL,-3,-42],[joseM,10,-45],[joseL,3,-42]],'','#352632',2.2);
 joseOval(g,-5,-39,2.3,1.8,'#fcf2da');joseOval(g,5,-39,2.3,1.8,'#fcf2da');
 joseOval(g,-4,-39,1,1.1,joseInk);joseOval(g,6,-39,1,1.1,joseInk);
 joseOval(g,1,-32,4,j.phase==='scold'?3:1.2,'#4b2533');
 const pointing=j.phase==='scold',arm=pointing?34:21;
 josePath(g,[[joseM,16,-23],[joseQ,25,-20,arm,pointing?-30:-10]],'','#ecf6ff',6);
 joseOval(g,arm,pointing?-30:-10,4,3,'#a26649',joseInk);
 if(pointing)josePath(g,[[joseM,arm,-31],[joseL,arm+8,-32]],'','#b37756',2.8);
 else joseBox(g,17,-12,13,15,2,'#a57250',joseInk);
 g.restore();
 const l=Math.max(75,Math.min(725,j.x));
 g.save();joseBox(g,l-65,j.y+17,130,16,6,'#241b3af4','#bd9cec');
 joseText(g,'SAN JEFFERSON · INTERNA',l,j.y+28,9,'#f8e9ff');g.restore();
 joseBubble(g,j.x,j.y,j.line,'tape');
}
