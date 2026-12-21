"use strict";
const livingPatientArt=(()=>{
 const TAU=2*Math.PI, I='#19324b', WHITE='#f1fbff', M='#a6c5db';
 const C=['#c65565','#d6a851','#9475db','#d873a9','#4fb6af','#b99e6f','#608fd1'];
 const H=['#503342','#272937','#51463c','#32232d','#382942','#4c3c37','#757482'];
 const S=['#ffd6a1','#cf936f','#f3b980','#bc7b58','#f4c298','#dfa777','#e1a28b'];
 function el(g,x,y,a,b,c){g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fillStyle=c;g.fill()}
 function path(g,p,c,t){g.beginPath();g.moveTo(...p[0]);for(let j=1;j<p.length;j++){const v=p[j];if(v.length===4)g.quadraticCurveTo(...v);else g.lineTo(...v)}g.lineWidth=t;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.stroke()}
 function box(g,x,y,w,h,r,c){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
 function fabric(g,x,y,w,h,tone){
  const a=g.createLinearGradient(x,y,x+w,y+h);
  a.addColorStop(0,hdMix(tone,'#fff0d7',.40));a.addColorStop(.37,tone);
  a.addColorStop(.72,hdMix(tone,'#183a5b',.31));a.addColorStop(1,hdMix(tone,'#102338',.54));
  return a;
 }
 function wheel(g,x,y,r,a){
  el(g,x,y,r,r*1.02,I); el(g,x,y,r*.85,r*.84,'#536781');
  el(g,x,y,r*.73,r*.72,fabric(g,x-r,y-r,r,r,M));
  g.beginPath();g.arc(x,y,r*.94,-2.65,-.8);g.strokeStyle='#d4e8e8a6';g.lineWidth=.76;g.stroke();
  for(let j=0;j<4;j++){const b=a+j*TAU/4;path(g,[[x,y],[x+r*.62*Math.cos(b),y+r*.62*Math.sin(b)]],I,1.25)}
  el(g,x,y,2,2,WHITE);
 }
 function head(g,x,y,n,smile,blink){
  const a=S[n],b=H[n];
  const broad=[1.05,.94,1.05,.91,1,.98,1.10][n],long=[1,3,4].includes(n);
  const tone=fabric(g,x-6,y-5,13,16,a),hair=fabric(g,x-7,y-8,14,16,b);
  if(long)path(g,[[x-7,y-6],[x-10,y+3,x-6,y+8]],hair,5.4);
  el(g,x-1,y-2,9.1*broad,9.5,hair);
  el(g,x+1,y,7.8*broad,8.4,tone);el(g,x-5.9,y+1,2.1,3,tone);
  path(g,[[x-4,y-2],[x-5.5,y-.3,x-4.7,y+1.9]],hdMix(a,'#754c53',.39),.63);
  path(g,[[x+3,y-2.2],[x+5,y-3.1,x+6,y-2.2]],b,.76);
  path(g,[[x+6,y+.1],[x+8,y+1.2],[x+6.4,y+2]],hdMix(a,'#713e4b',.45),.63);
  path(g,[[x-6,y-2],[x-3,y-9,x+6,y-6]],b,2.7);
  el(g,x+5.1,y+2.1,1.7,1.3,'#e99e815f');
  if(blink)path(g,[[x+3,y-.2],[x+5,y-.2]],I,.9);
  else {el(g,x+4,y-.2,1.35,.98,'#fff4e2');el(g,x+4.4,y-.2,.62,.92,I);}
  if([2,5].includes(n))path(g,[[x+2,y-1.5],[x+7,y-1.5],[x+6,y+1.7],[x+2.3,y+1.6],[x+2,y-1.5]],'#42516a',.65);
  if(smile)path(g,[[x+2,y+3.6],[x+4,y+5.8,x+6,y+3.5]],'#713d47',1);
  else path(g,[[x+3,y+4],[x+5,y+4.1]],'#713d47',.8);
 }
 function person(g,n,col,f,mode,ok,blink,prop=null,gesture=0){
  const run=mode==='run',assist=mode==='limp', push=mode==='push', heel=Math.sin(f);
  const stride=run?13:assist?4.6:8,bob=Math.abs(heel)*(run?5:assist?2:3);
  g.save(); g.translate(0,-bob);g.transform(1,0,run?-.19:push?-.11:(!assist?heel*.065:0),1,0,0);
  for(const j of [-1,1]){
   const a=heel*j*(assist&&j===1?.46:1),x=j*2.4, lift=Math.max(a,0)*(run?6:4);
   const kx=x+a*stride*.6,fx=x+a*stride,fy=-1-lift;
   path(g,[[x,-18],[kx,-10],[fx,fy]],j===1?'#405b7a':'#283c59',5.6);
   path(g,[[fx-1,fy],[fx+3,fy+.3]],j===1?WHITE:'#b0c6db',4.5);
  }
  if(assist){
   const c=heel*2.8;path(g,[[9+c,-32],[11+c,-20],[15+c,1]],I,4);
   path(g,[[9+c,-31],[11+c,-20],[15+c,1]],M,2);path(g,[[8+c,-20],[14+c,-20]],WHITE,2);
  }
  box(g,-7,-36,15,20,4.5,I);
  box(g,-6.2,-35,13.5,17.5,4.6,fabric(g,-7,-36,15,19,col));
  path(g,[[-4,-32],[-1,-35,3,-33]],'#ffffff82',1.25);
  path(g,[[-3,-21],[1,-21,4,-23]],hdMix(col,'#25364b',.44),.95);
  path(g,[[-4,-26],[-1,-25,1,-26]],'#ffeed678',.62);
  if(n%3===0){box(g,-4,-29,3.9,2.5,.7,'#f1e6c39e')}
  if(n%3===1){path(g,[[-1,-34],[.3,-31],[3,-35]],'#dbceab',.91)}
  if(n%3===2){for(let j=0;j<3;j++)path(g,[[-2,-29+j*3],[1,-29+j*3]],'#ffe2be70',.55)}
  const elbow=push?11:assist?7:2-heel*5;
  path(g,[[5,-31],[elbow,-25],[push?18:assist?11:elbow+4,push?-23:-22]],col,5.3);
  el(g,push?18:assist?11:elbow+4,push?-23:-22,2.3,2.3,S[n]);
  head(g,1,-43,n,ok,blink);
  if(prop==='magapa'){
   g.save();g.translate(9,-25-gesture*8);g.rotate(gesture*.26-.1);
   box(g,-1,-6,20,13,2,I);box(g,0,-5,18,11,2,'#fff3ca');
   path(g,[[2,-4],[7,5],[11,-4],[15,4]],'#d79e59',1.35);
   path(g,[[3,-1],[7,-3],[10,2],[15,0]],'#2d8a79',1.4);
   el(g,12,1,1.4,1.4,'#dc586f');g.restore();
   if(gesture>.7){path(g,[[-3,-46],[-10,-51],[-7,-57]],col,4);el(g,-7,-57,2.4,2.3,S[n])}
  }else if(prop==='ndm'||prop==='shield'){
   g.save();g.translate(10,-21+gesture*3);g.rotate(-.13+gesture*.22);
   box(g,-2,-10,16,20,2,I);box(g,0,-8,12,16,2,prop==='ndm'?'#ab8ae6':'#71b8da');
   box(g,3,-11,6,4,1,'#dfefe8');
   for(let j=0;j<3;j++)path(g,[[2,-3+j*3],[10,-3+j*3]],WHITE,.85);
   g.restore();
  }else if(run&&Math.abs(heel)>.50){
   for(let j=0;j<2;j++)path(g,[[-10-j*2,-5-j*4],[-21-j*4,-5-j*4]],'#ffdda48c',1.7);
  }
  g.restore();
 }
 function seat(g,n,col,f,ok,blink){
  path(g,[[-15,-33],[-13,-10],[10,-10],[20,-2]],I,5);
  path(g,[[-17,-33],[-13,-33]],M,2);
  box(g,-11,-31,16,19,5,col);head(g,-2,-38,n,ok,blink);
  path(g,[[-9,-14],[10,-13],[18,-3]],'#496783',6);
  path(g,[[17,-3],[22,-3]],WHITE,3);
  wheel(g,-9,-4,10,f);wheel(g,17,1,4.8,f*1.4);
  const a=f-1.2;
  if(ok&&Math.cos(f*.9)>.6){path(g,[[1,-27],[9,-30],[11,-39]],col,4.3);el(g,11,-39,2.5,2.5,S[n]);}
  else path(g,[[1,-27],[1+4*Math.cos(a),-19+3*Math.sin(a)],[2+5*Math.cos(a),-12+4*Math.sin(a)]],col,4.3);
  el(g,2+5*Math.cos(a),-12+4*Math.sin(a),2.1,2.1,S[n]);
 }
 function bed(g,n,col,f,ok,blink,boss,t,reduced){
  g.save();g.translate(-30,0);g.scale(.79,.79);person(g,(n+2)%7,'#5bb6ad',f,'push',true,blink);g.restore();
  path(g,[[-18,-19],[-15,-4],[17,-4],[22,-19]],I,4);
  path(g,[[-14,-6],[16,-17],[17,-6]],M,2);
  box(g,-24,-21,55,10,4,I);box(g,-22,-20.3,52,5,2.8,WHITE);
  box(g,-19,-26,19,6,3,'#c1e7f1');head(g,-10,-29,n,ok,blink);
  box(g,-2,-31,30,12,4,fabric(g,-2,-32,30,13,col));
  path(g,[[3,-28],[8,-27,8,-22],[12,-21],[22,-20]],hdMix(col,'#263f57',.38),.92);
  for(let j=0;j<4;j++)path(g,[[22+j,-24],[22+j,-21]],'#f7eee560',.55);
  path(g,[[1,-25],[10,-27,23,-25]],'#ffffff80',1.4);
  wheel(g,-16,0,5,f);wheel(g,19,0,5,f);
  if(boss){
   const flag=reduced?0:Math.sin(t*4)*2;
   path(g,[[26,-20],[26,-44]],M,1.8);
   box(g,24,-45,10,8,2,'#ffe587');
   path(g,[[29,-43+flag*.2],[29,-39],[27,-41],[31,-41]],'#705843',.8);
   const wave=!reduced&&Math.sin(t*2.6+n)>.63;
   path(g,[[-2,-29],[wave?6:-1,wave?-40:-27],[wave?9:4,wave?-45:-26]],col,4.5);
   el(g,wave?9:4,wave?-45:-26,2,2,S[n]);
  }
 }
 function live(g,p,w,h,now,reduced){
  const n=(((p.kind|0)+((p.alt|0)*3))%7+7)%7,type=p.type|0,alt=p.alt|0,d=Number(p.d)||0,i=p.i|0;
  const f=reduced?0:d*(type===1?.23:.16)+i*.78, t=now||0;
  const blink=!reduced&&(t+i*1.786)%5.13>5,ok=(p.mark||0)>0||(p.flash||0)>.025;
  const role=patientRole(p),motion=(p.motion||0)+(i%5)*.27;
  const col=role==='magapa'?'#238c7d':role==='ndm'?'#8c66c9':C[n];
  const size=type===3?1.3:type===2?1.10:role==='magapa'||role==='ndm'?1.07:1.02,wake=Math.min(1,(p.flash||0)*5);
  const gesture=reduced?0:role==='magapa'&&motion%5.8<.65?1:Math.sin(f)*.2;
  g.save();g.scale(size,size);
  if(!reduced){
   const sway=type>=2?Math.sin(f*.6)*1.15:Math.sin(f*.52+i)*(role==='runner'?3:1.45);
   g.translate(sway,0);
   if(p.confused>0)g.rotate(Math.sin(t*14+i)*.12);
  }
  if(wake&&!reduced){g.translate(Math.sin(t*32+i)*wake*1.4,-wake*1.5);el(g,0,-25,20,24,'#bdffec30')}
  if(type===3||(type===2&&alt===3))bed(g,n,col,f,ok,blink,type===3,t,reduced);
  else if(type===2)seat(g,n,col,f,ok,blink);
  else {
   const mode=role==='runner'?(motion%4.2<1.55?'run':'walk'):type===1?'run':alt>=2&&role!=='magapa'?'limp':'walk';
   person(g,n,col,f,mode,ok,blink,role,gesture);
  }
  if(wake)el(g,12,-45,2.5,2.5,'#ccfff3');
  g.restore();
 }
 function discharge(g,o,k,reduced){
  const a=Math.max(0,Math.min(1,k)),dir=o.x2<0?-1:1,type=Number(o.id)||0;
  const scroll=reduced?0:Math.pow(a,.86)*54;
  g.save();g.translate(o.x+dir*scroll,o.y-(reduced?0:2*Math.sin(a*Math.PI)));
  const alpha=(g.globalAlpha??1)*Math.min(1,(1-a)*4);g.globalAlpha=alpha;
  el(g,0,4,17,4,'#39a88b65');g.save();g.scale(dir*.75,.75);
  live(g,{type:type===1?0:type,kind:(type+1)%7,alt:0,i:0,mark:1,d:scroll*2},38,47,a*3,reduced);
  g.restore();g.font='bold 12px sans-serif';g.textAlign='center';g.fillStyle='#d4fff0';g.fillText('ALTA',0,-43);
  if(!reduced){for(let j=0;j<5;j++){const q=j*TAU/5+a*2;el(g,Math.cos(q)*(13+a*22),-23+Math.sin(q)*(9+a*10),1.6,1.6,'#bfffea')}}
  g.restore();return true;
 }
 return {live,discharge};
})();
function livingPatient(g,p,w,h,now,reduced){livingPatientArt.live(g,p,w,h,now,reduced)}
function livingPatientDischarge(g,o,k,reduced){return livingPatientArt.discharge(g,o,k,reduced)}

