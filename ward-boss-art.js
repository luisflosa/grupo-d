"use strict";
// These are fictional hospital scenes. Draw at the translated, facing-right patient origin.
const wardBossDrawing=(()=>{
 const edge='#152643', pale='#f1fbff', gold='#ffe096', teal='#85ead8', blue='#96c8ef', lilac='#e7c9fd';
 const hues={visita:teal,z:blue,expediente:lilac,traslado:'#8de3f6',pasillo:'#ffc7a1',final:gold};
 const modes={visita:rounds,z:sleepy,expediente:consult,traslado:transfer,pasillo:hall,final:chief};
 function rect(g,x,y,w,h,r,c,line=edge){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();
  if(line){g.strokeStyle=line;g.lineWidth=1.6;g.stroke()}
 }
 function ellipse(g,x,y,a,b,c){
  g.beginPath();g.ellipse(x,y,a,b,0,0,2*Math.PI);g.fillStyle=c;g.fill();
 }
 function path(g,p,c,t=2,fill){
  g.beginPath();g.moveTo(...p[0]);for(let j=1;j<p.length;j++)p[j].length===4?g.quadraticCurveTo(...p[j]):g.lineTo(...p[j]);
  if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.lineJoin='round';g.lineCap='round';g.strokeStyle=c;g.lineWidth=t;g.stroke();
 }
 function label(g,text,x,y,size,c){
  g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='900 '+size+'px system-ui,sans-serif';g.fillText(text,x,y);
 }
 function wheel(g,x,y,r,a){
  ellipse(g,x,y,r,r,edge);ellipse(g,x,y,r-1.8,r-1.8,blue);
  for(let j=0;j<4;j++){const q=a+j*Math.PI/2;path(g,[[x,y],[x+(r-2)*Math.cos(q),y+(r-2)*Math.sin(q)]],edge,1)}
  ellipse(g,x,y,r*.2,r*.2,pale)
 }
 function head(g,x,y,skin='#e9b798',hair='#443344',mood=0){
  ellipse(g,x-1,y-2,10,11,hair);ellipse(g,x+1,y,8.8,9.2,skin);ellipse(g,x-6,y+1,2.3,3.2,skin);
  path(g,[[x-7,y-2],[x-6,y-11,x+7,y-6]],hair,3);
  if(mood===-1)path(g,[[x+1,y],[x+3,y+2,x+5,y]],edge,1);
  else ellipse(g,x+4,y-.4,.9,1.45,edge);
  path(g,[[x+2,y+4],[x+3.6,y+(mood>0?7:4),x+6,y+3.5]],'#743f4f',1);
 }
 function walker(g,x,y,f,c,skin,hair,mood=1,s=1){
  g.save();g.translate(x,y-Math.abs(Math.sin(f))*1.5*s);g.scale(s,s);
  const a=Math.sin(f)*5.7;
  path(g,[[-3,-18],[-4-a*.4,-8],[-3-a,0]],'#34516d',5.7);path(g,[[4,-18],[5+a*.4,-8],[5+a,-1]],edge,5.7);
  path(g,[[a+4,-1],[a+9,-1]],pale,4);path(g,[[-a-4,0],[-a+1,0]],blue,4);
  rect(g,-10,-39,20,24,6,c);
  path(g,[[-7,-35],[-3,-24,-1,-19]],'#ffffff85',1.55);
  path(g,[[7,-35],[11-a*.65,-26],[13-a*.4,-24]],c,5);ellipse(g,13-a*.4,-24,2.5,2.5,skin);
  head(g,1,-47,skin,hair,mood);
  g.restore();
 }
 function clipboard(g,x,y,r=0){
  g.save();g.translate(x,y);g.rotate(r);rect(g,-11,-16,22,29,3,'#547390');rect(g,-8,-12,16,22,2,pale);rect(g,-4,-17,8,5,2,gold);
  for(let j=0;j<3;j++)path(g,[[-5,j*6-8],[j%2?0:5,j*6-8]],'#829ab4',1.5);
  g.restore();
 }
 function rounds(g,f,t,r){
  walker(g,-24,0,f+.75,'#789dd0','#bb7f62','#302b40',1,.75);
  walker(g,0,0,f,teal,'#e8b792','#43384b');clipboard(g,14,-31,r?0:Math.sin(f)*.17);
  path(g,[[-4,-38],[0,-32],[5,-38]],pale,1.6)
 }
 function sleepy(g,f,t,r){
  const b=r?0:Math.sin(t*3)*1.6;
  path(g,[[-22,-31],[-16,-11],[11,-11],[21,0]],edge,5);
  wheel(g,-10,-3,11,f);wheel(g,16,0,5,f);
  rect(g,-17,-34,21,24,6,'#5977ac');
  g.save();g.translate(0,b);g.rotate(-.2);head(g,-6,-39,'#d59476','#433748',-1);g.restore();
  path(g,[[-14,-20],[1,-19,15,-9],[24,-7],[16,-1],[1,-7],[-14,-7]],edge,1.6,blue);
  path(g,[[-12,-16],[0,-13,16,-6]],pale,1.6);
  for(let j=0;j<(r?1:3);j++){const y=-58-j*9+(r?0:Math.sin(t*3-j)*2);label(g,'Z',7+j*9,y,11+j*2,j%2?pale:blue)}
 }
 function consult(g,f,t,r){
  walker(g,-7,0,f,lilac,'#cf9376','#56394b');
  g.save();g.translate(10,-32);g.rotate(r?-.04:Math.sin(f)*.09-.08);
  rect(g,-12,-9,31,22,3,'#9966b1');rect(g,-9,-13,25,18,3,pale);
  rect(g,-14,-7,34,21,3,'#e4bdf5');label(g,'RA',2,4,12,edge);g.restore()
 }
 function transfer(g,f,t,r){
  walker(g,-27,0,f+.4,'#6fbbb4','#c08c70','#362c3f',1,.8);
  walker(g,30,0,f+1.3,'#6197c3','#e9b78d','#4a3648',1,.71);
  path(g,[[-21,-16],[-16,-4],[17,-4],[22,-16]],edge,4);
  path(g,[[-16,-4],[20,-15],[17,-4]],blue,1.8);
  rect(g,-25,-21,54,10,4,edge);rect(g,-23,-21,50,5,2,pale);
  head(g,-12,-27,'#d29d81','#3b3449',1);
  rect(g,-4,-27,29,10,4,'#86d8df');wheel(g,-16,0,5,f);wheel(g,19,0,5,f);
  path(g,[[22,-21],[22,-42],[26,-42]],blue,1.7);rect(g,23,-42,7,9,2,'#ddfff6')
 }
 function hall(g,f,t,r){
  walker(g,-22,-4,-f*.75,'#e19987','#efc09a','#593c44',1,.77);
  walker(g,20,-1,f+.6,'#9fa2df','#c08565','#322d40',1,.85);
  walker(g,-2,1,f,'#e7ba84','#d29676','#433648',1,1);
  rect(g,-17,-23,29,10,3,'#fff1d3');label(g,'TURNO',-2,-18,8,edge);
  for(let j=0;j<3;j++){const v=r?0:Math.sin(t*4+j)*2;ellipse(g,25+j*5,-48-j*2+v,1.65,1.65,gold)}
 }
 function chief(g,f,t,r){
  walker(g,-26,1,f+.55,'#6d9bc7','#d29378','#46394b',1,.78);
  walker(g,23,1,f+1.3,'#b28bd0','#c88567','#372e42',1,.81);
  walker(g,0,0,f,gold,'#edbd91','#493546',1,1.13);
  clipboard(g,11,-36,r?0:Math.sin(f)*.09);
  rect(g,-28,-27,55,10,4,'#29456b');
  label(g,'GUARDIA D',-.5,-22,9,'#fff5d3');
  if(!r)ellipse(g,27,-42+Math.sin(t*3)*2,2.4,2.4,gold)
 }
 function draw(g,p,w,h,now,reduced){
  const id=p&&p.wardBoss;if(typeof id!=='string'||!Object.prototype.hasOwnProperty.call(modes,id))return false;
  const t=Number.isFinite(now)?now:0,f=reduced?0:(Number(p.d)||0)*.15+(Number(p.i)||0)*.4;
  const k=Math.max(0,Math.min(1,(Number(p.flash)||0)*5));
  g.save();g.scale(1.07,1.07);
  ellipse(g,0,4,32,7,'#17314e52');
  if(k){if(!reduced){g.translate(Math.sin(t*23)*k*2,-k*2);g.scale(1+k*.07,1-k*.05)}ellipse(g,0,-24,25,23,'#c5fff337')}
  modes[id](g,f,t,reduced);
  if(p.shield)path(g,[[27,-47],[33,-48,35,-39],[34,-33,29,-29],[27,-30]],hues[id],1.7);
  if(k)ellipse(g,23,-42,2,2,hues[id]);g.restore();return true;
 }
 return draw
})();
function wardBossArt(g,p,w,h,now,reduced){return wardBossDrawing(g,p,w,h,now,reduced)}

