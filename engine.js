"use strict";
const MAXBEDS=8,HAUNT_PRELUDE=3.2;
const waveTotal=level=>10+2*Math.floor(level/5);
const teamLevel=()=>1+Math.min(35,Math.floor((profile.stats.waves||0)/10));
const startingBonus=()=>5*(teamLevel()-1);
const restPay=wave=>68+Math.min(wave*6,50)+(!S.infinite?18+(wave%5===0?150:0):0);
// A previous save records campaign stars and the number of the current wave.
// Only credit waves known to have been cleared. Keep any running wave intact.
function restoreProgress(session){
 if(profile.stats.waves==null){
  profile.stats.waves=profile.stars.reduce((n,stars,i)=>n+(stars?4+Math.floor(i/5):0),0);
  if(session)profile.stats.waves+=Math.max(0,session.w-(session.phase==='wave'?1:0));
 }
 if(session&&!session.infinite)session.total=waveTotal(session.level);
 if(session)restoreRelief(session);
 if(session){initChat(session);initHaunt(session)}
}
function initChat(s){
 if(!s.chat)s.chat={counts:docs.map(()=>0),cursor:0,pair:s.level,history:[],lastWave:0};
}
function initHaunt(s){
 if(!Number.isFinite(s.hauntIn))s.hauntIn=58+Math.random()*90;
 if(!Number.isFinite(s.hauntWave))s.hauntWave=-10;
}
function ghostStep(dt){
 initHaunt(S);
 if(S.haunt){
  S.haunt.remaining-=dt;
  if(S.haunt.remaining<=0)S.haunt=null;
  return;
 }
 if(S.hauntPrelude>0){
  // Simulation time is scaled; the suspense cue is paced in wall-clock play seconds.
  S.hauntPrelude=Math.max(0,S.hauntPrelude-dt/(profile.speed||1));
  if(S.hauntPrelude>1e-8)return;
  S.hauntPrelude=0;
 }else{
  S.hauntIn-=dt;
  if(S.hauntIn>0||S.w<3||S.w-S.hauntWave<3)return;
  S.hauntPrelude=HAUNT_PRELUDE;
  return;
 }
 const secret=!S.secretSeen&&(S.infinite?S.w>=15:S.level>=15)&&Math.random()<.18;
 const duration=secret?5.4:2.7+Math.random()*.6;
 S.haunt={remaining:duration,duration,mode:Math.floor(Math.random()*4),secret};
 S.hauntIn=110+Math.random()*150;
 S.hauntWave=S.w;
 if(secret){
  S.secretSeen=true;
  if(S.beds>=4&&S.queue.length>=3){
   const base=S.queue.find(p=>p.type===0)||S.queue[0];
   if(base){
    const hp=Math.round(base.max*3.2);
    S.queue.splice(Math.min(4,S.queue.length),0,{...base,i:(S.count||0)+100,nunBoss:true,type:3,hp,max:hp,shield:false,revive:false,crowd:undefined,crowdGroup:undefined,crowdAt:undefined,speed:base.speed*.74});
    S.count++;
   }
  }
 }
 for(const t of S.towers)t.react=Math.max(t.react||0,2.4);

 eventsOut('haunt',S.haunt);
}
const speaker=(id,side=0)=>id===3?(side%2?"Ricardo":"Diana"):docs[id].short;
function speak(id,text,side=0){
 const message={id,side,text,time:S.infinite?'Oleada '+Math.max(1,S.w):clockText()};
 S.chat.history.push(message);
 if(S.chat.history.length>60)S.chat.history.shift();
 eventsOut('line',message);
}
function doctorLine(id){
 const count=S.chat.counts[id]++,lines=rounds[id];
 // Keep signature quotes first, then vary the order from shift to shift.
 const first=id===1||id===3?2:1;
 const next=count%lines.length;
 const n=next<first?next:first+(next-first+S.level*(id===3?2:1))%(lines.length-first);
 speak(id,lines[n],n%2);
}
function waveChat(){
 if(!S.towers.length)return;
 const chat=S.chat;
 if(S.w%3===0){
  const eligible=banter.filter(scene=>scene.every(([id])=>S.towers.some(t=>t.id===id)));
  if(eligible.length){
   const scene=eligible[chat.pair++%eligible.length];
   // Skip repeats if only one conversation fits this combination of doctors.
   if(!chat.history.slice(-10).some(m=>m.text===scene[0][1])){
    for(const line of scene)speak(...line);
    return;
   }
  }
 }
 const waiting=S.towers.find(t=>!chat.counts[t.id]||(t.id===1&&chat.counts[1]===1));
 const t=waiting||S.towers[chat.cursor++%S.towers.length];
 doctorLine(t.id);
}
let S=null,profile={stars:Array(25).fill(0),stats:{},clocked:0,best:0,speed:1,sound:true},eventsOut=(...args)=>{};
function bump(key,n=1){
 const b=profile.stats,old=b[key]||0;
 b[key]=old+n;
 const a=prizes.find(p=>p[2]===key);
 if(a&&old<a[3]&&b[key]>=a[3]) eventsOut('award',a[0]);
}
function pathInfo(path) {
 let r=[],len=0;
 for(let i=1;i<path.length;i++){
   const [x,y]=path[i-1],dx=path[i][0]-x,dy=path[i][1]-y,d=Math.hypot(dx,dy);
   len+=d;r.push({x,y,end:len,d,dx:dx/d,dy:dy/d})
 }
 return {r,len};
}
const trails=maps.map(m=>m.paths.map(pathInfo));
function updateXY(p,reverse=false){
 const tr=trails[S.map][p.route];
 let seg=tr.r.find(k=>k.end>=p.d)||tr.r[tr.r.length-1], frac=p.d-seg.end+seg.d;
 p.x=seg.x+seg.dx*frac;p.y=seg.y+seg.dy*frac;p.dir=(seg.dx||(p.heading??(p.dir||1)))*(reverse?-1:1);p.heading=seg.dx||p.heading||p.dir;p.left=tr.len-p.d;
}
function fresh(level,infinite=false) {
 const map=infinite?2:level%5;
 S={level,infinite,map,w:0,total:infinite?0:waveTotal(level),cash:265+(infinite?Math.floor(level/5)*20:Math.floor(level/5)*54+startingBonus()+40),beds:MAXBEDS,
  seed:(level*1357+1031),t:0,phase:'prep',count:0,queue:[],enemies:[],towers:[],links:[],resolved:0,lost:0,timer:0,
  boost:0,freeze:0,used:[false,false,false],event:-1,evTime:0,score:0,boss:false};
 initChat(S);initHaunt(S);
 return S
}
function rng(){S.seed=(Math.imul(S.seed,1664525)+1013904223)>>>0;return S.seed/4294967296}
function hasLink(id){return S.links.includes(id)}
function postLink(t,id){return t?.links?.includes(id)===true}
function completeTeam(){return new Set(S.towers.map(t=>t.id)).size===docs.length}
const diegoGlobal=t=>t.id===5&&t.lv>=5&&t.path===0;
function computeLinks(quiet=false){
 const before=S.links||[];
 S.links=[];
 const roster=docs.map((_,i)=>S.towers.filter(t=>t.id===i));
 for(const t of S.towers)t.links=[];
 combos.forEach(([a,b,title],i)=>{
   for(const d of roster[a])for(const e of roster[b]){
    if(meters(d,e)>222&&!diegoGlobal(d)&&!diegoGlobal(e))continue;
    if(!postLink(d,i))d.links.push(i);
    if(!postLink(e,i))e.links.push(i);
   }
   if(roster[a].some(t=>postLink(t,i))){
    S.links.push(i);
    if(!quiet&&!before.includes(i))eventsOut('combo',title);
   }
 });
 for(const t of S.towers){
   const partners=t.id===5?[]:roster[5].filter(d=>diegoGlobal(d)||meters(t,d)<=(d.lv>=4&&d.path===0?245:178));
   // Choose one eligible support, never stack multiple copies of Diego.
   const best=partners.sort((a,b)=>(b.path===0)-(a.path===0)||meters(t,a)-meters(t,b)||a.slot-b.slot)[0];
   t.supportSlot=best?.slot??null;
   t.supportRate=best?(best.path===0?1.42:1.2):1;
   t.range=docs[t.id].range+6*(t.lv-1);
   if(t.id===1&&t.path===1)t.range*=2;
   if(t.id===4&&postLink(t,2))t.range*=1.4;
 }
 if(completeTeam()&&!quiet){
  if(!profile.stats.full)bump('full');
  if(roster[5].some(diegoGlobal)&&!profile.stats.link)bump('link');
 }
}
function hire(id,slot){
 if(!docs[id]||S.cash<docs[id].price||S.towers.some(t=>t.slot===slot)||!maps[S.map].slots[slot])return false;
 let [x,y]=maps[S.map].slots[slot];
 const t={id,x,y,slot,lv:1,path:-1,cd:0,paid:docs[id].price,shots:0,reload:0,blink:0};
 S.towers.push(t);S.cash-=t.paid;
 computeLinks();eventsOut("build",t);doctorLine(t.id);return t
}
function improve(t,path){
 if(!t||t.lv>=TOP||(t.lv===3&&![0,1].includes(path)))return false;
 let price=costUp(t);
 if(S.cash<price)return false;
 if(t.lv===3)t.path=path;
 t.paid+=price;S.cash-=price;t.lv++;
 if(t.lv>6)t.reload=Math.max(0,t.reload-2);
 if(t.lv===5&&t.id===2&&t.path===1)bump('mon');
 if(t.lv===5&&t.id===3)bump('derm');
 computeLinks();eventsOut('upgrade',t);
 if([2,4,6,10].includes(t.lv))doctorLine(t.id);
 return true
}
function refund(t){return Math.floor(t.paid*.8)}
function release(t){
 S.cash+=refund(t);S.towers.splice(S.towers.indexOf(t),1);computeLinks();eventsOut('sell',t);
}
function futureEvent(){
 if(S.w===0)return -1;
 if(!S.infinite&&S.level===19&&S.w+1===S.total)return 1;
 if(!S.infinite&&S.w+1===S.total)return -1;
 if(S.level===0&&S.w===1)return 0;
 if(S.level<2&&!S.infinite&&S.w>1)return -1;
 return (S.w%2===1||S.level>14)?pick(S.w*3+S.level*5+2,events.length):-1;
}
function nextBoss(){
 if(S.infinite)return (S.w+1)%5===0;
 return S.w+1===S.total
}
function bossName(){
 return wardBossEntry(S.level,S.infinite).name;
}
function launch(){
 if(S.phase!=='prep'||!S.towers.length)return false;
 S.crowd=nextCrowd();S.areaSkills=[];S.lastCrowdGroup=null;
 S.event=S.crowd>=0?-1:futureEvent();S.boss=nextBoss();S.w++;S.phase="wave";S.timer=.05;S.evTime=S.event===0?12:10;
 if(S.event===3)S.cash+=60;
 if(S.event===0)S.boost=Math.max(S.boost,12);
 let w=S.w,l=S.infinite?Math.min(24,Math.floor((w-1)*1.4)):S.level;
 // Global campaign pacing: a new shift never resets the underlying difficulty curve.
 const progress=Math.min(1,(w-1)/Math.max(1,(S.total||18)-1));
 const waveIndex=S.infinite?w-1:Array.from({length:l},(_,i)=>waveTotal(i)).reduce((sum,n)=>sum+n,0)+w-1;
 const campaign= Math.min(1,waveIndex/349);
 const window=Math.round(S.infinite?60+108*Math.min(1,waveIndex/58)**.78:60+108*campaign**.82);
 const steady=Math.round(S.infinite?16+39*Math.min(1,waveIndex/58):16+39*campaign**.9);
 const theme=crowdThemes[S.crowd];
 const baseCount=S.infinite?steady:steady-Math.round(Math.max(0,1-progress*3)*campaign*steady*.16);
 const n=baseCount+(theme?Math.round(baseCount*theme.extra):S.event===4?Math.ceil(baseCount*.53):0);
 const groups=theme?crowdPlan(n,window,theme):null;
 const expected=groups?null:patientArrivalPlan(n,window,w);
 S.waveClock=0;S.waveWindow=window;S.waveEndAt=window+1.2;
 S.economy=S.infinite?Math.min(.84,.63+l*.008):Math.min(.98,.75+l*.01);
 S.marOffer=0;
 const mult=(1+.066*l+.0015*l*l)*(1+.88*Math.min(1,l/15)*Math.min(1,(w-1)/5));
 const slope=.76+.13*Math.floor(l/5);
 const pressure=S.infinite?w:Math.min(w,6)+Math.max(0,w-6)*slope;
 // Interpolate from the previous shift's final threat level, not its first.
 const endpoint=(level)=>{
  const count=waveTotal(level),p=6+(count-6)*(.76+.13*Math.floor(level/5));
  return (21+11*p+1.74*p*p)*(1+.066*level+.0015*level*level)*(1+.88*Math.min(1,level/15));
 };
 // A new shift starts with an affordable defense. The prior finale isn't the next opening wave.
 const opening=34+7*l+1.08*l*l;
 const health=S.infinite?(21+11*pressure+1.74*pressure*pressure)*mult*Math.pow(1.095,Math.max(0,w-7)):
   opening+(endpoint(l)*Math.max(.78,1-l*.009)-opening)*progress**(l>0?1.42:1.1);
 const guest=patientGuest(S.level,w,S.infinite),guestIndex=Math.floor(n*.30);
 S.queue=[];S.haunt=null;
 const finale=S.boss?wardBossEntry(S.level,S.infinite):null;
 for(let j=0;j<n;j++){
   const route=(groups?groups[j].g:j)%trails[S.map].length;
   const kind=Math.floor(rng()*7),boss=S.boss&&j===Math.floor(n*.63);
   const special=!boss&&j===guestIndex?guest:null;
   const type=boss?3:special==='magapa'?0:special==='ndm'?0:((w>1||l>0)&&j%Math.max(4,7-Math.floor(l/8))===3)?2:(theme&&S.crowd===0?j%3===1:j%5===1)?1:0;
   const shield=!boss&&!special&&w>=3&&l>=7&&j%11===7;
   const role=special||(boss?'boss':type===2?'convoy':shield?'shield':theme?'crowd':type===1?'runner':'walk');
   const scale=finale?.kind==='final'||S.infinite||l%5===4?5.4:Math.min(4.9,2.6+l*.095+(finale?.kind==='traslado'?.3:0));
   const base=type===3?scale:type===2?1.49:type===1?.70:role==='ndm'?.88:1;
   const hp=Math.floor(health*base*(theme?.78:1)*(!S.infinite&&l>=5&&l<=9?(boss?.84:.93):1)*(.94+rng()*.12)*(S.event===4?.36:1)*(S.event===7&&j===0?2:1));
   const spd=(69+Math.min(26,S.infinite?w*1.3:campaign*26))*(type===3?finale.speed:type===1?(role==='runner'?1.18:1.24):type===2?.80:1);
   S.queue.push({i:j,kind,type,hp,max:hp,speed:spd,route,d:0,slow:0,mark:0,stun:0,flash:0,dir:1,alt:j%4,shield:(boss&&(l===4||finale.kind==='visita'&&l>=7))||shield||role==='ndm',role,revive:boss&&l===9,
    ...(role==='magapa'?{bonus:35}:null),
    ...(groups?{crowd:S.crowd,crowdAt:groups[j].at,crowdGroup:groups[j].g}:{crowdAt:expected[j]}),
    ...(boss?{wardBoss:finale.kind,wardBossName:finale.name}:null)});
 }
 S.count=n;S.interval=window/(n-1);
 eventsOut('launch');
 guardiaLaunch();marianaWave();joseWave();jeffersonWave();raWave();eventsOut('session');
 return true;
}
function treat(e,points,source=-1,lv=1,tower=null){
 if(e.hp<=0)return;
 let amount=points*(source===e.kind?1.45:1)*(e.mark>0?(source===0&&postLink(tower,0)?1.9:1.35):1);
 // Cosmetic critical: shows the existing specialty bonus without changing balance.
 const critical=source>=0&&source===e.kind&&!(e.shield&&e.mark<=0);
 if(e.shield&&e.mark<=0){amount*=e.type===3?.48:.60;if(e.hp<e.max*.68)e.shield=false}
 const applied=Math.max(1,Math.round(Math.min(e.hp,amount)));
 e.hp-=amount;e.flash=.11;
 if(source>=0)eventsOut('impact',e,applied,source,{critical,lv});
 if(e.hp<=0&&e.revive){e.revive=false;e.hp=e.max*.42;eventsOut('relapse',e);return}
 if(e.hp<=0){
   let reward=e.type===3?55:e.type===2?17:12;
   if(!S.infinite)reward+=Math.min(6,2*Math.floor(S.w/5));
   if(S.economy)reward=Math.max(5,Math.round(reward*S.economy));
   if(S.event===4)reward=Math.ceil(reward*.5);
   reward+=e.bonus||0;
   S.cash+=reward;S.score+=Math.round(e.max);S.resolved++;bump('care');
   eventsOut('clear',e,reward)
 }
}
function fire(t,targets){
 const id=t.id, lv=t.lv, a=t.path===0, b=t.path===1, doc=docs[id],prime=targets[0];
 let power=doc.hit*impact[lv]*marianaMultiplier(t)*josePower(t),delay=doc.delay;
 t.blink=.2;t.shots++;t.aim=prime.x<t.x?-1:1;
 const area=(target,range)=>S.enemies.filter(e=>e!==target&&e.hp>0&&meters(e,target)<range);
 const apply=(e,amount,position=t)=>{
   eventsOut("shot",position,e,id,lv);treat(e,amount,id,lv,t);
 };
 if(id===0){
   if(lv>=4)bump("carba");
   apply(prime,power*(b?1.86:1));
   if(a)area(prime,lv>=5?118:86).forEach(e=>apply(e,power*.61,prime));
 }
 if(id===1){
   const list=targets.slice(0,a?3:1);
   list.forEach(e=>{e.mark=4.5;e.shield=false;apply(e,power*(b?1.48:1))});
   bump("orders",lv*5*list.length);
   if(S.evTime&&S.event===2)delay*=2;
 }
 if(id===2){
   const list=b?[prime,...area(prime,lv>=5?127:80)]:targets.slice(0,a?3:1);
   list.forEach((e,k)=>{e.slow=(postLink(t,1)?2:1)*(a?2.3:1.35);apply(e,power*(b?(lv>=5?2.75:1.4):1)*(k&&b?.48:1))});
   if(b&&lv>=5)delay*=1.6;
 }
 if(id===3){
   // The pair blankets a whole section instead of dealing heavy single-target hits.
   areaSkill(t,prime,power*(b?.67:.55),'sun',1.05,74+lv*3+(a?24:0),a?10:8);
   delay*=1.59;
 }
 if(id===4||id===6){
   const max=id===4?(b?(lv>=5?8:5):3):(a?5:2)+(postLink(t,6)?1:0);
   let last=t;
   let list=[prime],remain=S.enemies.filter(e=>e.hp>0&&e!==prime);
   while(list.length<max){
     const prev=list[list.length-1];
     const ix=remain.findIndex(e=>meters(e,prev)<(id===4?142:111));
     if(ix<0)break;list.push(remain.splice(ix,1)[0])
   }
   list.forEach((e,i)=>{
    if(id===6&&t.shots%3===0)e.stun=Math.max(e.stun,postLink(t,3)?.52:.19);
    apply(e,power*(i?.61:1)*(id===4&&a?(e.type>=2?2.95:1.45):1)*(id===6&&t.shots%3===0?.65:1),last);last=e;
   })
   if(id===4&&b&&lv>=5)bump("scope",list.length);
   if(id===6&&t.shots%3===0)areaSkill(t,prime,power*(a?.51:.42),'rune',.97,67+lv*2.8,a?7:5);
   if(id===6&&b){delay*=.52;bump("pace")}
   if(id===4&&postLink(t,5))delay/=1.45;
 }
 if(id===5){
   areaSkill(t,prime,power*(b?.36:.32),'mist',1.19,44+lv*2.4+(b?16:0),b?7:5);
   delay*=1.68;
   if(S.evTime&&S.event===5)delay*=2;
 }
 delay/=t.supportRate||1;
 if(id===0&&postLink(t,4))delay/=1.5;
 if(S.evTime&&S.event===1)delay*=1.45;
 if(S.boost>0)delay*=.53;
 if(lv>=4&&(a||b))eventsOut('route-shot',t,prime);
 t.cd=delay*joseDelay(t);
}
function ultimate(t){
 if(!t||guardiaAway(t)||t.lv<6||t.reload>0||S.phase!=="wave"||!S.enemies.length)return false;
 const id=t.id;
 t.reload=recharge(t.lv);
 if(id===5){S.beds=Math.min(MAXBEDS,S.beds+4);S.boost=9;for(const p of S.enemies)confusePatient(p,3.5,true)}
 const a=[.61,.1,.45,.59,.64,0,.28][id];
 const stop=[0,8,4,1,0,0,5][id];
 S.freeze=Math.max(S.freeze,stop);
 for(let e of S.enemies){
   if(id===1){e.mark=8;e.shield=false}
   if(a)treat(e,Math.max(e.max*a,60),id,t.lv,t);
 }
 eventsOut("special",id,t);return true;
}
function powerup(i){
 if(S.used[i]||S.phase!=='wave')return false;
 if(i===0)S.boost=9;
 if(i===1){if(S.beds===MAXBEDS)return false;S.beds=Math.min(MAXBEDS,S.beds+3)}
 if(i===2){
  if(!completeTeam()||!S.enemies.length)return false;
  for(const p of S.enemies)treat(p,p.max*4);
 }
 S.used[i]=true;eventsOut('power',i);return true
}
function done(won){
 if(S.phase!=='wave')return;
 if(!won&&!S.infinite)recordGuardLoss(S.level);
 S.marOffer=0;S.phase=won?'won':'over';
 if(won&&!S.infinite){
  const stars=S.beds===MAXBEDS?3:S.beds>=4?2:1;
  profile.stars[S.level]=Math.max(profile.stars[S.level]||0,stars);
  if(stars===3)bump("perfect");
  if(S.level===24)bump("win");
 }
 if(S.infinite)profile.best=Math.max(profile.best,S.w-1);
 eventsOut("end",won)
}
function step(dt){
 if(!S||S.phase!=='wave')return;
 S.t+=dt;S.timer-=dt;S.waveClock=(S.waveClock||0)+dt;
 ghostStep(dt);guardiaStep(dt);marianaStep(dt);joseStep(dt);jeffersonStep(dt);raStep(dt);areaSkillStep(dt);
 for(let k of ["boost","freeze","evTime"])S[k]=Math.max(0,S[k]-dt);
 if(S.queue.length&&(Number.isFinite(S.queue[0].crowdAt)?S.waveClock>=S.queue[0].crowdAt:S.timer<=0)){
   const e=S.queue.shift();updateXY(e);S.enemies.push(e);
   const k=(S.count-S.queue.length);
   const rhythm=S.waveWindow?(k%7===5?.48:k%7===6?.56:k%7===0?1.58:k%7===1?1.38:1):1;
   S.timer=S.interval*rhythm;
   if(e.crowdGroup!=null&&S.lastCrowdGroup!==e.crowdGroup){S.lastCrowdGroup=e.crowdGroup;eventsOut('crowdGroup',e.crowd,e.crowdGroup)}
   if(e.type===3)eventsOut('boss',e);
   else if(patientCards[e.role]?.line)eventsOut('patient-arrival',e);
   if(S.chat.lastWave!==S.w&&S.queue.length<=S.count*.55){
    S.chat.lastWave=S.w;waveChat();
   }
 }
 for(let t of S.towers){
   t.cd=Math.max(0,t.cd-dt);t.blink=Math.max(0,t.blink-dt);t.reload=Math.max(0,t.reload-dt);
   t.react=Math.max(0,(t.react||0)-dt);
   if(t.cd>0||guardiaAway(t)){t.windup=0;continue}
   const targets=S.enemies.filter(e=>e.hp>0&&meters(t,e)<t.range).sort((p,q)=>p.left-q.left);
   if(!targets.length){t.windup=0;continue}
   t.aim=targets[0].x<t.x?-1:1;
   if(!t.windup)t.windup=.115;
   t.windup-=dt;
   if(t.windup<=0){t.windup=0;fire(t,targets)}
 }
 for(let p of S.enemies){
   if(p.hp<=0)continue;
   for(const k of ["slow","mark","stun","flash"])p[k]=Math.max(0,p[k]-dt);
   p.wardHurry=Math.max(0,(p.wardHurry||0)-dt);
   const variantSpeed=wardBossMove(p,dt)*(p.wardHurry>0?1.19:1);
   const reverse=p.confused>0;
   p.confused=Math.max(0,(p.confused||0)-dt);
   p.confuseLock=Math.max(0,(p.confuseLock||0)-dt);
   if(p.stun<=0&&S.freeze<=0){
    const speed=p.speed*variantSpeed*(reverse?1:pacer(p,dt,true));
    p.d=reverse?Math.max(0,p.d-dt*speed*.68):p.d+dt*speed*(p.slow>0?.53:1)*(S.event===6&&S.evTime?1.3:1);
   }
   updateXY(p,reverse);
   if(p.type===3&&S.level===14){p.kind=Math.floor(p.d/146)%7;p.shield=p.mark<=0&&p.d%146<62}
   if(p.left<=0){
    for(const doc of S.towers)doc.react=Math.max(doc.react||0,1.05);
    S.beds=Math.max(0,S.beds-wardBossCamillas(p));S.lost++;p.hp=0;eventsOut("leak",p);
    if(S.beds===0){done(false);return}
   }
 }
 S.enemies=S.enemies.filter(p=>p.hp>0);
 if(!S.queue.length&&!S.enemies.length&&!guardiaHasPending()&&(!S.waveEndAt||S.waveClock>=S.waveEndAt)){
   if(S.event===4)bump('triple');
   bump('waves');
   if(S.w===S.total&&!S.infinite){done(true);return}
   S.marOffer=0;S.haunt=null;S.hauntPrelude=0;S.areaSkills=[];S.ra=null;S.raPlan=null;S.phase="prep";S.cash+=restPay(S.w);S.evTime=0;S.boost=0;S.freeze=0;
   for(const t of S.towers){t.cd=0;t.blink=0;t.reload=Math.max(0,t.reload-10)}
   if(S.infinite)profile.best=Math.max(profile.best,S.w);
   eventsOut('rest')
 }
}
function clockText(){
 if(S.infinite)return "Infinita";
 const a=S.phase==="wave"?S.w-1+(S.count-S.queue.length-S.enemies.length)/S.count:S.w;
 const start=(S.level===20||S.level===22)?420:900;
 let m=(start+Math.min(1440+420-start-1,Math.floor((1440+420-start)*a/S.total)))%1440;
 if(S.level===24&&S.w===S.total)m=419;
 return String(Math.floor(m/60)).padStart(2,'0')+":"+String(m%60).padStart(2,'0');
}
