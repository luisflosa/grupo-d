"use strict";
const RA_LOSSES=5;
function guardLosses(level){
 const n=profile.guardLosses?.[level];
 return Number.isInteger(n)&&n>0?n:0;
}
function recordGuardLoss(level){
 if(!Array.isArray(profile.guardLosses))profile.guardLosses=[];
 profile.guardLosses[level]=guardLosses(level)+1;
}
function raEligible(s=S){return !s.infinite&&guardLosses(s.level)>=RA_LOSSES}
function restoreRelief(s){
 if(!s.infinite)for(const p of [...s.queue,...s.enemies]){
  if(p.wardBoss==='ra'){
   const b=wardBossEntry(s.level,false);
   p.wardBoss=b.kind;p.wardBossName=b.name;
  }
 }
}
function raWave(){
 S.ra=null;S.raPlan=null;
 if(raEligible()&&(!S.raYorgos||(S.w-1)%3===0))S.raPlan={at:S.raYorgos?14:4};
}
function raStep(dt){
 if(S.raPlan&&S.waveClock>=S.raPlan.at){
  S.raPlan=null;
  const r=S.ra={x:448,y:62,age:0,line:'¡A ordenar la casa!'};
  joseWalk(r,386,145,'arrival',.65);
  eventsOut('ra','arrival',r.line);
 }
 const r=S.ra;if(!r)return;
 r.age+=dt;
 const p=Math.min(1,r.age/r.motion),e=p*p*(3-2*p);
 r.x=r.ax+(r.bx-r.ax)*e;r.y=r.ay+(r.by-r.ay)*e;
 if(r.age<r.motion+r.hold)return;
 if(r.phase==='arrival'){
  const yorgos=!S.raYorgos;
  r.line=yorgos?'¡Vamos a comer en Yorgos!':'¡Aquí va otro refuerzo para la guardia!';
  const bonus=yorgos?200:45;
  S.raYorgos=true;S.cash+=bonus;
  joseWalk(r,r.x,r.y,'rounds',4.5);
  eventsOut('ra','bonus',r.line,bonus);
 }else if(r.phase==='rounds'){
  const cases=S.enemies.filter(p=>p.hp>0&&p.type!==3).sort((a,b)=>a.left-b.left).slice(0,2);
  for(const p of cases){
   eventsOut('shot',r,p,1,7);p.shield=false;p.revive=false;treat(p,p.hp+1,1,7);
  }
  r.line=cases.length?'Estos casos ya se van de alta.':'¡Sigan así, equipo!';
  joseWalk(r,448,62,'depart',.7);
  eventsOut('ra','clear',r.line);
 }else S.ra=null;
}
function drawRA(g,r,now,calm){
 const stride=!calm&&r.phase!=='rounds'&&r.age<r.motion?Math.sin(now*13)*5:0;
 const facing=r.face||1;
 g.save();g.translate(r.x,r.y);joseOval(g,0,14,25,6,'#171d35a8');
 g.translate(0,-Math.abs(stride)*.32);g.scale(facing,1);
 for(const side of [-1,1]){
  const foot=side*7+side*stride;
  josePath(g,[[joseM,side*8,-3],[joseL,foot,11]],'','#223e40',6);
  joseOval(g,foot+2,12,6.3,2.8,'#dde8e3',joseInk);
 }
 joseBox(g,-21,-29,42,31,10,'#dbece4',joseInk);
 josePath(g,[[joseM,-11,-27],[joseL,0,-13],[joseL,10,-27],[joseZ]],'#226669','#1b4651');
 josePath(g,[[joseM,-10,-29],[joseQ,-17,-18,-9,-11],[joseQ,-2,-7,1,-16]],'','#456b70',1.7);
 joseOval(g,1,-16,2.7,2.7,'#e4b664',joseInk);
 const skin=joseGrad(g,-13,-52,13,-28,'#ffebd5','#d7a18d');
 const beard=joseGrad(g,-10,-40,11,-27,'#62504f','#312b3a');
 joseOval(g,-13.4,-40,2.9,4,skin,'#a87870');
 joseOval(g,13.4,-40,2.9,4,skin,'#a87870');
 joseOval(g,0,-40,14,16,skin,joseInk);
 josePath(g,[[joseM,-14,-43],[joseQ,-16,-59,-3,-60],[joseQ,13,-62,15,-43],[joseL,9,-50],[joseQ,-1,-44,-12,-48],[joseZ]],'#443b42',joseInk);
 josePath(g,[[joseM,-13,-43],[joseQ,-14,-34,-10,-29],[joseQ,-7,-25,0,-24.8],[joseQ,8,-24.8,11,-29],[joseQ,14,-35,13,-43],[joseL,11,-41],[joseQ,10,-35,5,-34.5],[joseQ,0,-37,-5,-34.5],[joseQ,-10,-35,-11,-41],[joseZ]],beard,'#493843',.8);
 for(const i of [-5,5]){
  joseBox(g,i-4,-43.5,8,5.4,1.5,'#e8fcf9','#314b57');
  joseOval(g,i,-40.7,1.78,1.55,'#8ddbd1','#497583',.45);
  joseOval(g,i,-40.55,.70,.92,'#253b51');joseOval(g,i+.47,-41.18,.35,.36,'#ffffff');
 }
 josePath(g,[[joseM,-3.5,-32.2],[joseQ,0,-30.1,4,-32.7]],'','#f6c1a9',1.15);
 josePath(g,[[joseM,15,-23],[joseQ,25,-23,28,-12]],'','#f3fff6',6);
 joseBox(g,19,-19,16,20,2,'#f8cf80','#83512d');
 joseBox(g,23,-20,8,3,1,'#f7e9c5','#83512d');
 joseText(g,'RA',27,-6,7,'#41352d');
 g.restore();
 const x=Math.min(735,Math.max(65,r.x));
 g.save();joseBox(g,x-60,r.y+21,120,18,6,'#233e3a','#ffc979');
 joseText(g,'RA · JEFE DE INTERNA',x,r.y+33,10,'#fff1bc');g.restore();
 joseBubble(g,r.x,r.y,r.line,'tape');
}
