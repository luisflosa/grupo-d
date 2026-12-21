"use strict";
// Legend event uses an independent roll; never change the campaign RNG or shop.
const marianaRules=Object.freeze({chance:.04,spacing:10,offerTime:15,combatTime:45,secretChance:.12});
const marianaLines={tornado:'¡Qué caso más interesante!',immune:'¡Esto no es EPID!',sheets:'¡Traigan sábanas!',storm:'¡Qué caso más interesante!',supernatural:'¡No hablen de fantasmas!'};
function marianaWave(random=Math.random){
 profile.marWaves=(profile.marWaves||0)+1;
 if(S.mariana||S.marOffer>0||profile.marWaves-(profile.marLast??-10)<marianaRules.spacing||random()>=marianaRules.chance)return false;
 profile.marLast=profile.marWaves;
 S.marOffer=marianaRules.offerTime;
 eventsOut('mariana','offer','¡Llegó Reumatología! Mariana está disponible por tiempo limitado');
 return true;
}
function marianaActivate(){
 if(!S||S.phase!=='wave'||!(S.marOffer>0)||S.mariana)return false;
 S.marOffer=0;
 const coords=[[503,210],[408,208],[402,353],[530,338],[361,178]][S.map];
 S.mariana={x:coords[0],y:coords[1],enter:1.2,exit:0,remaining:marianaRules.combatTime,cd:1.2,index:0,boost:0,action:'',anim:0,storm:0,pulse:0,strong:0,sawGhost:false};
 eventsOut('mariana','enter','Mariana: «¡Qué caso más interesante! ¿Quién guardó las sábanas?»');
 return true;
}
function marianaOfferStep(dt){
 if(!S||S.phase!=='wave'||!(S.marOffer>0))return;
 S.marOffer=Math.max(0,S.marOffer-dt);
 if(!S.marOffer)eventsOut('mariana','expire');
}
function marianaMultiplier(t){
 const m=S.mariana;
 return m&&m.remaining>0&&m.boost>0&&Math.hypot(t.x-m.x,t.y-m.y)<=217?1.45:1;
}
function marianaNearest(m,n,range=1500){
 return S.enemies.filter(p=>p.hp>0&&Math.hypot(p.x-m.x,p.y-m.y)<=range)
   .sort((a,b)=>a.left-b.left).slice(0,n);
}
function marianaCast(action,m,silent=false){
 if(!silent){
  const span=action==='storm'||action==='supernatural'?3.8:action==='tornado'?1.3:1.10;
  m.action=action;m.anim=span;
  eventsOut('mariana',action,marianaLines[action]);
 }
 if(action==='tornado'){
  const slots=marianaNearest(m,14,315);
  eventsOut('marfx','tornado',m);
  const impact=(m.strong>0?.42:.28);
  slots.forEach((p,j)=>{if(j<5)eventsOut('marfx','tornado',m,p,j);treat(p,Math.max(42,p.max*impact)*(p.type===3?.62:1));eventsOut('marflash',p)});
 }else if(action==='immune'){
  eventsOut('marfx','immune',m);m.boost=Math.max(m.boost,7.8);
  marianaNearest(m,18,400).forEach(p=>{p.slow=Math.max(p.slow,5.4);treat(p,Math.max(18,p.max*.13)*(p.type===3?.55:1))});
 }else if(action==='sheets'){
  const targets=marianaNearest(m,7,420);
  if(!targets.length)eventsOut('marfx','sheets',m);
  targets.forEach((p,i)=>{p.stun=Math.max(p.stun,p.type===3?1.5:3.7);eventsOut('marfx','sheets',m,p,i);treat(p,Math.max(11,p.max*.09))});
 }else{
  if(action==='supernatural'){S.haunt=null;m.sawGhost=true;m.strong=10;m.boost=10;m.cd=7}
  m.storm=3.7;m.pulse=0;
  eventsOut('marfx',action,m);
  if(action==='supernatural')for(const t of S.towers)t.react=3;
 }
}
function marianaStep(dt,random=Math.random,active=true){
 const m=S.mariana;if(!m)return;
 if(m.exit>0){m.exit=Math.max(0,m.exit-dt);if(!m.exit)S.mariana=null;return}
 m.enter=Math.max(0,m.enter-dt);
 if(!active)return;
 m.remaining=Math.max(0,m.remaining-dt);
 for(const k of ['cd','anim','boost','strong','storm'])m[k]=Math.max(0,m[k]-dt);
 if(!m.remaining){
  m.exit=1.5;eventsOut('mariana','exit','Mariana: «Me guardan las sábanas. ¡Buen turno!»');return;
 }
 if(m.enter)return;
 if(S.haunt&&!m.sawGhost&&S.haunt.duration-S.haunt.remaining>=.18*(profile.speed||1)){
  m.sawGhost=true;
  if(random()<marianaRules.secretChance)marianaCast('supernatural',m);
 }else if(!S.haunt)m.sawGhost=false;
 if(m.storm>0){
  m.pulse-=dt;
  if(m.pulse<=0){
   m.pulse=1.16;
   marianaCast('tornado',m,true);marianaCast('immune',m,true);marianaCast('sheets',m,true)
  }
  return;
 }
 if(m.cd>0)return;
 if(!marianaNearest(m,1,430).length)return;
 const action=['tornado','immune','sheets','storm'][m.index++%4];
 m.cd=action==='storm'?8:4.25;
 marianaCast(action,m);
}
