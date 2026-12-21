"use strict";
// Guest animation only. José's event state is owned by the game engine.
const joseInk='#131f34',joseBlue='#4cbded',joseIvory='#fff2d5';
const joseM='moveTo',joseL='lineTo',joseQ='quadraticCurveTo',joseC='bezierCurveTo',joseZ='closePath';
function josePath(g,p,fill,line='',w=1){
 g.beginPath();for(const [m,...a] of p)g[m](...a);
 if(fill){g.fillStyle=fill;g.fill()}
 if(line){g.lineWidth=w;g.strokeStyle=line;g.lineCap='round';g.lineJoin='round';g.stroke()}
}
function joseOval(g,x,y,rx,ry,c,line=''){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=c;g.fill();
 if(line){g.lineWidth=.8;g.strokeStyle=line;g.stroke()}
}
function joseGrad(g,x,y,u,v,a,b){
 const z=g.createLinearGradient(x,y,u,v);z.addColorStop(0,a);z.addColorStop(1,b);return z;
}
function joseBox(g,x,y,w,h,r,c,line=''){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();
 if(line){g.lineWidth=1;g.strokeStyle=line;g.stroke()}
}
function joseText(g,text,x,y,size,c,align='center'){
 g.fillStyle=c;g.textAlign=align;g.textBaseline='alphabetic';g.font='800 '+size+'px Guard,system-ui,sans-serif';g.fillText(text,x,y);
}
let josePortrait;
function joseGetPortrait(){
 if(josePortrait)return josePortrait;
 const c=josePortrait=document.createElement('canvas');c.width=166;c.height=189;
 const g=c.getContext('2d');g.scale(2,2);g.translate(42,64);
 const hair=joseGrad(g,-14,-58,13,-40,'#69504e','#292434'),skin=joseGrad(g,-14,-49,15,-30,'#ffc89b','#ad6657');
 const white=joseGrad(g,-24,-22,22,14,'#f7fcff','#a3bed8'),scrub=joseGrad(g,-5,-28,8,20,'#3ca9bd','#21467a');
 // Original illustrated, visibly stylized guest, with blue UCI scrubs and neurological badge.
 josePath(g,[[joseM,-8,-26],[joseC,-21,-25,-25,-23,-28,-11],[joseL,-27,16],[joseQ,-16,21,-4,15],[joseL,0,10],[joseL,6,15],[joseQ,16,21,28,14],[joseL,27,-11],[joseQ,25,-24,9,-26],[joseZ]],white,joseInk,1.25);
 josePath(g,[[joseM,-8,-27],[joseQ,0,-21,8,-27],[joseL,12,10],[joseQ,0,15,-12,11],[joseZ]],scrub,'#2d5480',.8);
 josePath(g,[[joseM,-9,-26],[joseL,-18,-21],[joseL,-12,-16],[joseL,-17,-12],[joseL,-6,0],[joseM,9,-26],[joseL,19,-21],[joseL,13,-15],[joseL,17,-11],[joseL,7,0]],'','#7995b1',1);
 josePath(g,[[joseM,-8,-25],[joseQ,-12,-14,-6,-9],[joseQ,1,-8,4,-15],[joseM,11,-24],[joseQ,14,-18,12,-13],[joseL,12,-10]],'',joseInk,1.3);
 joseOval(g,12,-8.8,2,2,'#a4d6ec',joseInk);joseOval(g,12,-8.8,.75,.75,joseBlue);
 joseBox(g,-23,-4,11,11,2,'#c4dbe7','#7899b0');joseBox(g,14,-2,9,10,2,'#c7ddef','#7899b0');
 josePath(g,[[joseM,17,3],[joseL,17,-4]],'',joseBlue,1.3);
 joseBox(g,-20,-14,12,7,1.7,'#1b4773','#c8f1ff');joseText(g,'UCI',-14,-9,4.8,'#e4f7ff');
 josePath(g,[[joseM,-7,-35],[joseL,7,-35],[joseL,9,-26],[joseQ,2,-18,-8,-24],[joseZ]],skin,'#8e5258',.8);
 joseOval(g,-16,-43,3.65,4.5,skin,'#965967');joseOval(g,17,-43,3.4,4.6,skin,'#965967');
 josePath(g,[[joseM,-16,-49],[joseC,-16,-62,14,-62,17,-49],[joseC,20,-37,11,-29,1,-28],[joseC,-10,-29,-17,-36,-16,-49],[joseZ]],skin,'#884d56',1);
 josePath(g,[[joseM,-16,-46],[joseC,-23,-52,-18,-59,-14,-58],[joseQ,-13,-64,-6,-60],[joseQ,1,-65,6,-60],[joseQ,16,-63,18,-55],[joseQ,22,-53,16,-45],[joseL,13,-50],[joseQ,9,-46,5,-53],[joseQ,-2,-48,-7,-52],[joseQ,-12,-47,-15,-50],[joseZ]],hair,joseInk,1);
 josePath(g,[[joseM,-13,-54],[joseQ,-9,-58,-4,-57],[joseM,-1,-55],[joseQ,4,-58,8,-57]],'','#a96f61',.8);
 for(const x of [-7.7,7.8]){
  josePath(g,[[joseM,x-3,-48],[joseQ,x,-50,x+3,-48.2]],'','#694251',1.25);
  joseOval(g,x,-44.5,3.1,1.9,'#fff6e7');joseOval(g,x+.6,-44.5,1.3,1.55,'#384055');joseOval(g,x+.9,-45,.4,.4,'#fff');
  joseOval(g,x,-44.4,4.4,3.2,'#d7f5ff21','#3b5577');
 }
 josePath(g,[[joseM,-3.3,-44],[joseQ,0,-46,3.4,-44],[joseM,-12,-44],[joseL,-15,-46],[joseM,12,-44],[joseL,15,-46]],'','#334761',.95);
 josePath(g,[[joseM,0,-43],[joseQ,0,-40,-1.25,-39.5],[joseQ,0,-38,2.5,-39.6]],'','#a55f5e',.65);
 joseOval(g,-9,-39,2.1,1.1,'#e9958266');joseOval(g,10,-39,2.15,1.1,'#e9958266');
 josePath(g,[[joseM,-5,-35],[joseQ,0,-33.6,6,-36.1],[joseQ,2,-29.7,-5,-35],[joseZ]],'#75374f');
 josePath(g,[[joseM,-3.5,-34.6],[joseQ,.2,-33.8,3.7,-34.7]],'','#fff0e3',.65);
 return c;
}
function joseCup(g,x,y,scale=1,now=0,reduced=false){
 g.save();g.translate(x,y);g.scale(scale,scale);
 josePath(g,[[joseM,5,-4],[joseQ,11,-4,10,0],[joseQ,9,4,5,3]],'','#e2e7f2',1.45);
 josePath(g,[[joseM,-6,-5],[joseL,6,-5],[joseQ,6,3,3,5],[joseQ,0,7,-4,4],[joseQ,-6,1,-6,-5],[joseZ]],joseGrad(g,-6,-5,6,4,'#fff5dd','#c4816b'),joseInk,.85);
 joseOval(g,0,-5,5.5,1.8,'#905e50','#edcfac');
 joseOval(g,0,-5,3.8,1.1,'#442938');
 if(!reduced){
  for(let i=0;i<2;i++){
   const p=(now*.8+i*.53)%1;g.globalAlpha=1-p;
   josePath(g,[[joseM,-2+i*4,-8-p*3],[joseQ,-5+i*4,-11-p*4,-1+i*4,-14-p*5]],'','#fff2d9',.8);
  }
 }
 g.restore();
}
function joseTape(g,x,y,now,reduced){
 g.save();g.translate(x,y);g.rotate(reduced?-.25:Math.sin(now*5)*.35);
 joseOval(g,0,0,8.1,7.4,'#f8dbab',joseInk);joseOval(g,0,0,4.1,3.6,'#865d61','#ffedc2');
 josePath(g,[[joseM,5.8,1.5],[joseQ,9,2,13,4],[joseL,10,7],[joseL,5.6,5],[joseZ]],'#f6d99c','#bd946f',.7);
 g.restore();
}
function joseBubble(g,x,y,line,phase){
 if(!line)return;
 const W=Number.isFinite(g.canvas?.width)?Math.min(800,g.canvas.width):800;
 g.save();g.font='800 13px Guard,system-ui,sans-serif';
 const words=String(line).split(/\s+/u).filter(Boolean),lines=[];let span='';
 for(const word of words){
  const add=span?span+' '+word:word;
  if(span&&g.measureText(add).width>220){lines.push(span);span=word}else span=add;
 }
 if(span)lines.push(span);
 const w=Math.max(103,Math.min(240,Math.ceil(Math.max(...lines.map(l=>g.measureText(l).width)))+19)),h=15+lines.length*15;
 const xx=Math.max(7+w/2,Math.min(W-7-w/2,x)),bubbleY=y-h-74, yy=bubbleY<8?Math.min(540-h,y+32):bubbleY;
 const tip=Math.max(xx-w/2+15,Math.min(xx+w/2-15,x));
 joseBox(g,xx-w/2+1,yy+3,w,h,9,'#101526a9');
 if(bubbleY>=8)josePath(g,[[joseM,tip-7,yy+h-2],[joseL,tip+6,yy+h-2],[joseL,tip+1,yy+h+9],[joseZ]],'#1f3550',joseBlue,1);
 joseBox(g,xx-w/2,yy,w,h,8,'#1f3550',phase==='tape'?'#f8cd91':joseBlue);
 for(let i=0;i<lines.length;i++)joseText(g,lines[i],xx,yy+18+i*15,13,'#fff2db');
 g.restore();
}
function drawJose(g,j,now,reduced=false){
 if(!j||!Number.isFinite(j.x)||!Number.isFinite(j.y))return;
 const phase=j.phase||'arrival',moving=phase==='arrival'||phase==='depart',tape=phase==='tape',deliver=phase==='deliver';
 const dir=j.face==='left'||j.face<0?-1:1,time=Number(now)||0;
 const stride=reduced||!moving?0:Math.sin(time*11)*4;
 const bob=reduced?0:Math.max(-5,Math.min(5,Number(j.bob)||0))-Math.abs(stride)*.6;
 const xx=j.x,yy=j.y;
 g.save();g.translate(xx,yy);joseOval(g,2,13,22,5,'#0b172ba6');joseOval(g,0,12,13,3,'#090f1ac1');
 g.translate(0,bob);g.scale(dir,1);
 for(const side of [-1,1]){
  const at=side*8,foot=at+side*stride;
  josePath(g,[[joseM,at-4,0],[joseL,at+4,0],[joseL,foot+3,12],[joseQ,foot,14,foot-4,12],[joseZ]],'#263952',joseInk,.9);
  joseOval(g,foot+1.65,13,5.7,2.35,'#e4eff1',joseInk);
 }
 g.save();g.rotate(reduced?0:tape?-.10:deliver?.09:stride*.015);
 g.drawImage(joseGetPortrait(),-34,-54,69,79);
 const reach=deliver?32:31,hy=tape?-30:deliver?-10:-12;
 josePath(g,[[joseM,17,-15],[joseQ,21,hy+4,reach,hy]],'',joseInk,6.1);
 josePath(g,[[joseM,17,-15],[joseQ,21,hy+4,reach,hy]],'','#ccdfee',4.85);
 joseOval(g,reach,hy,3.1,2.5,'#db9a77','#a2675b');
 if(tape){
  joseTape(g,reach+6,hy-1,time,reduced);
 }else{
  const trayX=reach+3;
  joseBox(g,trayX-16,hy-2,35,5,2,'#7e4f4f','#2f2937');
  josePath(g,[[joseM,trayX-13,hy],[joseL,trayX+15,hy]],'','#e0b485',.8);
  const count=deliver?1:phase==='depart'?0:3;
  for(let i=0;i<count;i++)joseCup(g,trayX-9+10*i,hy-9,.68,time+i*.3,reduced);
  if(deliver&&!reduced){
   const age=(time*1.45)%1,x=trayX+5+age*27,y=hy-9-Math.sin(age*Math.PI)*14;
   g.globalAlpha=Math.min(1,(1-age)*3);joseCup(g,x,y,.76,time,true);g.globalAlpha=1;
  }
 }
 g.restore();
 g.restore();
 if(phase!=='depart'||j.line){
  const nameX=Math.max(64,Math.min(736,xx));
  g.save();joseBox(g,nameX-59,yy+17,118,17,7,'#14273cea',joseBlue);
  joseText(g,'JOSÉ · NEUROLOGÍA',nameX,yy+29,9.6,joseIvory);g.restore();
 }
 joseBubble(g,xx,yy,j.line,phase);
}

