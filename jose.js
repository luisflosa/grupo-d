"use strict";
// Visiting neurologist, not a purchasable tower. Timers count game seconds.
const joseRules=Object.freeze({chance:.10,cooldown:5,bonus:12,power:1.22,delay:.89});
const joseSay={
 arrival:'¡Buenas! ¿Hay café? Vengo bajando de la UCI.',
 deliver:'Uno para cada quien. ¡Que todavía queda guardia!',
 tape:'¿Tienen cinta adhesiva? Se me ocurrió un juego con unos amigos.',
 depart:'¡Pura vida, equipo!'
};
const joseLift=[448,91],joseCounter=[332,116];
function joseWave(random=Math.random){
 const n=(profile.joseWaves||0)+1;profile.joseWaves=n;
 // Give everyone one early introduction, then leave his later visits up to chance.
 const debut=!profile.joseSeen&&S.w>=2;
 if(S.jose||S.josePlan||n-(profile.joseLast??-6)<joseRules.cooldown||(!debut&&(!profile.joseSeen||random()>=joseRules.chance)))return false;
 S.josePlan={left:debut?4:5+random()*11};return true;
}
function joseTarget(t){
 return guardiaTowerPosition(t)||[t.x,t.y];
}
function joseWalk(j,x,y,phase,hold=0){
 const d=Math.hypot(x-j.x,y-j.y);
 j.ax=j.x;j.ay=j.y;j.bx=x;j.by=y;j.motion=Math.max(.22,Math.min(2,d/240));
 j.hold=hold;j.age=0;j.phase=phase;j.face=x<j.x?-1:1;
 j.bob=0;
}
function joseStart(){
 if(!S.towers.length){S.josePlan=null;return}
 profile.joseLast=profile.joseWaves;profile.joseSeen=true;S.josePlan=null;
 const j=S.jose={x:joseLift[0],y:55,face:-1,bob:0,phase:'arrival',line:joseSay.arrival,visited:[],target:null,servings:0};
 joseWalk(j,...joseCounter,'arrival',1.65);
 eventsOut('jose','arrival',j.line);
}
function joseNext(j){
 const candidates=S.towers.filter(t=>!j.visited.includes(t.slot+':'+t.id))
  .sort((a,b)=>Math.hypot(j.x-a.x,j.y-a.y)-Math.hypot(j.x-b.x,j.y-b.y));
 const t=candidates[0];
 if(t){
  j.target={id:t.id,slot:t.slot};j.visited.push(t.slot+':'+t.id);
  const [x,y]=joseTarget(t);
  joseWalk(j,Math.min(764,x+19),Math.min(500,y+8),'deliver',.25);
  return;
 }
 if(j.servings){
  // Everyone just served starts the full bonus window together.
  for(const t of S.towers)if(j.visited.includes(t.slot+':'+t.id))t.joseBuzz=joseRules.bonus;
  S.joseBuff=joseRules.bonus;
  eventsOut('jose','boost','Café de Neurología · +22 % de potencia durante 12 s');
 }
 j.target=null;j.line=joseSay.tape;
 joseWalk(j,Math.min(747,j.x+32),Math.max(100,j.y-23),'tape',2.25);
 eventsOut('jose','tape',j.line);
}
function joseStep(dt,active=true){
 if(active){
  if(S.josePlan&&!S.jose){
   S.josePlan.left-=dt;
   if(S.josePlan.left<=0)joseStart();
  }
  S.joseBuff=Math.max(0,(S.joseBuff||0)-dt);
 }
 for(const t of S.towers){
  if(active)t.joseBuzz=Math.max(0,(t.joseBuzz||0)-dt);
  t.joseCup=Math.max(0,(t.joseCup||0)-dt);
 }
 const j=S.jose;if(!j)return;j.age+=dt;
 const p=Math.min(1,j.age/j.motion),q=p*p*(3-2*p);
 j.x=j.ax+(j.bx-j.ax)*q;j.y=j.ay+(j.by-j.ay)*q;
 j.bob=p<1?Math.sin(j.age*18)*2.1:0;
 if(j.age<j.motion+j.hold)return;
 if(j.phase==='arrival'){
  j.line=joseSay.deliver;eventsOut('jose','deliver',j.line);joseNext(j);
 }else if(j.phase==='deliver'){
  const t=S.towers.find(t=>t.id===j.target?.id&&t.slot===j.target?.slot);
  if(t){
   const xy=joseTarget(t);
   t.joseCup=12;t.celebrate=Math.max(t.celebrate||0,1.1);j.servings++;
   eventsOut('jcup',t,xy);
  }
  joseNext(j);
 }else if(j.phase==='tape'){
  j.line=joseSay.depart;
  joseWalk(j,...joseLift,'depart');eventsOut('jose','depart',j.line);
 }else if(j.phase==='depart')S.jose=null;
}
function josePower(t){return t.joseBuzz>0?joseRules.power:1}
function joseDelay(t){return t.joseBuzz>0?joseRules.delay:1}
function joseMug(g,x,y,scale=1,now=0,reduced=false){
 g.save();g.translate(x,y);g.scale(scale,scale);
 g.lineWidth=1.7;g.strokeStyle='#f5deab';g.beginPath();g.ellipse(8,0,5.3,4,0,0,Math.PI*2);g.stroke();
 g.fillStyle='#fff1c9';g.beginPath();g.roundRect(-9,-7,18,15,4);g.fill();
 g.fillStyle='#5d3428';g.beginPath();g.ellipse(0,-6,7.3,2.8,0,0,Math.PI*2);g.fill();
 if(!reduced){
  g.strokeStyle='#c4fcfbda';g.lineWidth=1.4;g.beginPath();
  g.moveTo(-3,-11);g.quadraticCurveTo(-6+Math.sin(now*4)*3,-15,-2,-19);
  g.moveTo(3,-10);g.quadraticCurveTo(7+Math.sin(now*4+1)*3,-14,3,-18);g.stroke();
 }
 g.restore();
}
