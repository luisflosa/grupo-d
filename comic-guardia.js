"use strict";
// Decorative accents for the 800 × 544 hospital canvas. No simulation state is modified.
const comicGuardiaArt=(()=>{
 const PI=Math.PI,T=2*PI, ink='#172848';
 const events={
  launch:['¡Otra oleada!','paper','#a6eaf8',1.08],
  clear:['¡Salió la guardia!','star','#ffda8e',1.1],
  boss:['¡Caso complicado!','paper','#ffe194',1.1],
  intern:['¿¡Los hemocultivos son urgentes!?','paper','#a9eeff',1.04],
  mariana:['¡Traigan sábanas!','sheet','#f0c5ff',1.05],
  coffee:['Voy por un café','coffee','#ffe0a6',1.02],
  ubp:['Voy para la UBP','paper','#bcffe9',.98],
  ghost:['No hablen de fantasmas','sheet','#dccbff',.99]
 };
 const conf=['#f4bf78','#92e4d0','#a5ceff','#df9eeb','#eeb7c9'];
 const bit=Object.create(null), entries=new WeakMap();
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const finite=(v,f)=>Number.isFinite(v)?v:f;
 function shape(g,p,fill,out=ink,w=2){
  g.beginPath();g.moveTo(...p[0]);for(let j=1;j<p.length;j++){const q=p[j];if(q.length===4)g.quadraticCurveTo(...q);else g.lineTo(...q)}
  if(fill){g.closePath();g.fillStyle=fill;g.fill()} if(out){g.strokeStyle=out;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke()}
 }
 function circle(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()}
 function rect(g,x,y,w,h,r,fill,out){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(out){g.strokeStyle=out;g.lineWidth=2;g.stroke()}
 }
 function prop(g,id){
  if(id==='coffee'){
   shape(g,[[10,-6],[22,-12,22,1],[22,10,10,8]],null,ink,6);
   shape(g,[[10,-6],[22,-12,22,1],[22,10,10,8]],null,'#ffc782',3);
   shape(g,[[-15,-10],[14,-10],[11,14],[4,20,-9,16],[-15,-10]],'#ffd496');
   rect(g,-16,-12,32,6,3,'#fff3db',ink);
   shape(g,[[-8,3],[4,2]],null,'#a65b46',2.5);
   shape(g,[[-7,-19],[-12,-24,-7,-28],[0,-32,-4,-36]],null,'#fbf0e2',2.7);
  }else if(id==='sheet'){
   shape(g,[[-23,-9],[-17,-23,5,-16],[16,-14,24,-21],[20,-4,26,13],[9,20,0,13],[-11,8,-24,18],[-23,-9]],'#f7f5ff');
   shape(g,[[-17,3],[-11,-3,-3,2],[7,9,16,3]],null,'#9aa6ce',2);
   shape(g,[[5,-12],[12,-6,19,-11]],null,'#c4ccea',2);
  }else if(id==='star'){
   const p=[];for(let j=0;j<10;j++){const a=j*PI/5-PI/2,r=j%2?9:20;p.push([Math.cos(a)*r,Math.sin(a)*r])}
   shape(g,p,'#ffe397');circle(g,-3,-3,2,'#fff5cb');
  }else{
   shape(g,[[-16,-20],[9,-21],[20,-10],[19,19],[-17,20]],'#f5fcff');
   shape(g,[[9,-21],[9,-9],[20,-10]],'#b5e1ef');
   for(let j=0;j<3;j++)shape(g,[[-10,-3+6*j],[11-j*3,-4+6*j]],null,'#8ca6c0',1.8);
  }
 }
 function cached(id){
  if(bit[id])return bit[id];
  if(typeof document==='undefined')return null;
  const cv=document.createElement('canvas');cv.width=cv.height=180;const g=cv.getContext('2d');if(!g)return null;
  g.translate(90,90);g.scale(2.5,2.5);prop(g,id);bit[id]=cv;return cv
 }
 function drawProp(g,id,x,y,r,sx=1,sy=sx){
  g.save();g.translate(x,y);g.rotate(r);g.scale(sx,sy);const img=cached(id);if(img)g.drawImage(img,-36,-36,72,72);else prop(g,id);g.restore()
 }
 function bubble(g,label,x,y,tint,scale,tail){
  g.save();g.translate(x,y);g.scale(scale,scale);g.font='900 26px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='center';
  const w=clamp(g.measureText(label).width+45,178,558),h=56;
  rect(g,-w/2+4,4,w,h,18,'#17284875');
  if(tail)shape(g,[[tail*36,h-3],[tail*46,h+15],[tail*17,h-4]],tint,ink,3);
  rect(g,-w/2,0,w,h,18,tint,ink);
  g.fillStyle=ink;g.fillText(label,0,h*.5+1,w-21);g.restore();
 }
 const seeds=Array.from({length:44},(_,i)=>{const a=(i*2.399963)%T;return [Math.cos(a),Math.sin(a),((i*11)%19)/19,((i*17)%23)/23]});
 function confetti(g,x,y,k,n){
  for(let i=0;i<n;i++){const [a,b,c,d]=seeds[i],span=(80+c*170)*k;
   g.save();g.translate(x+a*span,y+b*span*.51+k*k*77);g.rotate(i+k*(5+c*5));
   g.fillStyle=conf[i%conf.length];g.fillRect(-2,-3,4+d*4,5+c*6);g.restore();
  }
 }
 function overlay(g,now,S,reduced){
  const e=S&&S.comic,meta=e&&events[e.kind];if(!meta||!Number.isFinite(e.remaining)||e.remaining<=0)return false;
  let state=entries.get(e);
  if(!state||state.start!==e.start||state.id!==e.id||state.kind!==e.kind){state={start:e.start,id:e.id,kind:e.kind,max:Math.max(.14,finite(e.duration,e.remaining))};entries.set(e,state)}
  const k=clamp(1-e.remaining/state.max,0,1), q=reduced?0:k;
  const [label,id,tint,size]=meta,scale=reduced?size:size*(.94+.11*Math.sin(Math.min(1,k*6)*PI)+.06*Math.min(1,k*6));
  const y=clamp(finite(e.y,e.kind==='ubp'?438:76),18,448),x=clamp(finite(e.x,400),282,518);
  g.save();g.globalAlpha*=clamp(e.remaining*4.3,0,.96);
  if(e.kind==='clear'&&!reduced){g.save();g.globalAlpha*=.88;confetti(g,x,y+88,Math.min(1,k*1.24),28);g.restore()}
  const n=reduced?0:e.kind==='intern'||e.kind==='boss'?5:e.kind==='mariana'?4:2;
  for(let j=0;j<n;j++){
   const flip=j%2?-1:1,r=(j/2|0),rise=Math.sin(q*PI)*(38+r*9);
   const px=x+flip*(117+r*41+q*(64+r*11)),py=y+65+r*17-rise+q*q*50;
   const b=1+.14*Math.sin(q*T+r);
   drawProp(g,id,px,py,flip*(.25+q*(1.25+r*.3)),(.65+r*.07)*b,.66/b);
  }
  bubble(g,label,x,y,tint,scale,e.kind==='clear'||e.kind==='launch'?0:1);
  if(reduced)drawProp(g,id,clamp(x+Math.min(280,g.measureText(label).width*.5+120),560,714),y+28,0,.66);
  g.restore();return true;
 }
 function hit(g,o,k,reduced){
  if(!o||o.kind!=='comic-hit')return false;
  const x=finite(o.x,400),y=finite(o.y,260),a=clamp(finite(k,0),0,1),tint=o.c||'#ffe29a';
  g.save();g.globalAlpha*=Math.min(1,(1-a)*2.4);
  if(!reduced){for(let j=0;j<7;j++){const an=j*T/7+.3,r=10+a*26;shape(g,[[x+Math.cos(an)*r,y+Math.sin(an)*r*.7],[x+Math.cos(an)*(r+7),y+Math.sin(an)*(r+7)*.7]],null,tint,2.4)}}
  const rise=reduced?23:15+24*a;
  if(o.text){g.font='900 19px system-ui,sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle=ink;g.strokeText(String(o.text).slice(0,20),x,y-rise);g.fillStyle=tint;g.fillText(String(o.text).slice(0,20),x,y-rise)}
  else drawProp(g,'star',x,y-rise,(reduced?0:a)*1.5,.48);
  g.restore();return true;
 }
 return {overlay,hit};
})();
function comicGuardia(g,now,S,reduced){return comicGuardiaArt.overlay(g,now,S,reduced)}
function comicHit(g,o,k,reduced){return comicGuardiaArt.hit(g,o,k,reduced)}

