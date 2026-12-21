"use strict";

// Mariana is a fictional support character. These are arcade illustrations, not instructions for use.
const marWine='#51223d',marLight='#ffd097',marTeal='#62e5cf',marInk='#18243e',marRose='#ee7eaa';
const marLimit=x=>Math.min(1,Math.max(0,x));
const marEase=x=>{x=marLimit(x);return x*x*(3-2*x)};
function marCurve(g,p,fill,stroke='',width=1){
 g.beginPath();for(const [c,...v] of p)g[c](...v);g.lineCap='round';g.lineJoin='round';
 if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
const marM='moveTo',marL='lineTo',marQ='quadraticCurveTo',marC='bezierCurveTo',marZ='closePath';
function marOval(g,x,y,rx,ry,fill,stroke='',width=1){
 g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,Math.PI*2);
 if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
}
function marGlow(g,x,y,r,c){
 const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'#0000');
 g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);
}
function marFill(g,a,b,c,d,one,two){
 const gr=g.createLinearGradient(a,b,c,d);gr.addColorStop(0,one);gr.addColorStop(1,two);return gr;
}
function marStar(g,x,y,r,color){
 marCurve(g,[[marM,x-r,y],[marQ,x-1,y-1,x,y-r],[marQ,x+1,y-1,x+r,y],[marQ,x+1,y+1,x,y+r],[marQ,x-1,y+1,x-r,y],[marZ]],color);
}
function marPrint(g,t,x,y,size,color,stroke){
 g.font='bold '+size+'px system-ui,sans-serif';g.textAlign='center';
 if(stroke){g.lineJoin='round';g.lineWidth=3;g.strokeStyle=stroke;g.strokeText(t,x,y)}
 g.fillStyle=color;g.fillText(t,x,y);
}
let marPortrait;
function marGetPortrait(){
 if(marPortrait)return marPortrait;
 let c=marPortrait=document.createElement('canvas');c.width=172;c.height=214;
 let g=c.getContext('2d');g.scale(2,2);g.translate(43,75);
 const coat=marFill(g,-19,15,20,52,'#fdfcff','#92b1cb');
 const hair=marFill(g,-16,-62,18,-42,'#784059','#331d38');
 const skin=marFill(g,-12,-58,15,-36,'#f5c6a9','#c1836d');
 // Loose waves and soft red highlights frame her face.
 marCurve(g,[[marM,-20,-38],[marC,-24,-61,-14,-69,0,-68],[marC,14,-70,22,-53,21,-41],[marC,21,-33,29,-27,19,-19],[marQ,11,-14,4,-23],[marQ,-5,-18,-12,-22],[marQ,-24,-16,-27,-29],[marQ,-24,-34,-20,-38],[marZ]],hair,marInk,1.3);
 marCurve(g,[[marM,-18,-51],[marC,-15,-63,-7,-65,0,-63],[marM,13,-58],[marQ,20,-43,15,-37],[marQ,19,-30,22,-28]],'','#aa627a',1.1);
 marCurve(g,[[marM,-17,8],[marQ,-21,15,-15,24],[marQ,1,28,17,24],[marL,18,8],[marZ]],'#263852',marInk,1.2);
 // Tapered coat, pockets, and wine scrub top.
 marCurve(g,[[marM,-9,-26],[marC,-19,-26,-26,-22,-27,-10],[marL,-26,15],[marQ,-15,22,-3,16],[marL,0,11],[marL,5,17],[marQ,20,21,29,13],[marL,28,-11],[marQ,25,-25,10,-26],[marZ]],coat,marInk,1);
 marCurve(g,[[marM,-7,-28],[marQ,-2,-23,10,-28],[marL,11,1],[marL,5,13],[marL,-4,13],[marL,-11,1],[marZ]],marFill(g,-8,-18,10,12,'#a45276','#4d2f56'),marWine,.75);
 marCurve(g,[[marM,-8,-28],[marL,-17,-23],[marL,-11,-16],[marL,-15,-13],[marL,-6,0],[marM,9,-28],[marL,17,-23],[marL,12,-17],[marL,17,-13],[marL,6,1]],'','#637e98',1.2);
 marCurve(g,[[marM,14,-2],[marL,24,-2],[marL,23,6],[marQ,19,8,15,6],[marZ]],'#d9e7f4','#6c8da8',.8);
 marCurve(g,[[marM,-21,-1],[marL,-13,-1],[marL,-14,6],[marL,-22,6],[marZ]],'#d9e7f4','#6c8da8',.8);
 g.fillStyle=marRose;g.fillRect(16,-5,6,2);g.fillStyle=marTeal;g.fillRect(-20,-4,4,3);
 marCurve(g,[[marM,-8,-25],[marQ,-12,-14,-5,-9],[marL,4,-9],[marQ,12,-15,10,-24]],'',marInk,1.25);
 marOval(g,5,-9,2.4,2.4,'#d5eaf7',marInk,.8);marOval(g,5,-9,1,1,marTeal);
 marCurve(g,[[marM,-7,-40],[marL,8,-42],[marL,10,-28],[marQ,1,-20,-9,-26],[marZ]],skin,'#874f57',.7);
 marOval(g,-15,-45,3.5,4.8,skin,'#8e515c',.8);marOval(g,16,-45,3.4,4.5,skin,'#8e515c',.8);
 marCurve(g,[[marM,-15,-51],[marC,-15,-62,12,-64,16,-52],[marC,20,-41,11,-32,1,-31],[marC,-9,-31,-17,-41,-15,-51],[marZ]],skin,'#83495b',.9);
 marCurve(g,[[marM,-16,-48],[marQ,-22,-54,-15,-63],[marQ,-7,-73,9,-64],[marQ,20,-60,17,-46],[marQ,14,-57,5,-58],[marQ,-5,-48,-12,-51],[marL,-14,-43],[marZ]],hair,marInk,.6);
 marCurve(g,[[marM,-14,-55],[marQ,-8,-61,2,-63],[marM,-7,-55],[marQ,0,-56,7,-60]],'','#b37387',.9);
 for(const x of [-7.1,8.2]){
  marCurve(g,[[marM,x-3,-49],[marQ,x,-51,x+3.7,-49]],'','#754353',1.15);
  marOval(g,x,-45.3,3,1.8,'#fff8e9');marOval(g,x+.35,-45.2,1.3,1.52,'#4a5d59');marOval(g,x+.72,-45.8,.45,.45,'#fff');
 }
 marCurve(g,[[marM,0,-45],[marQ,-.5,-42,-1.6,-40.6],[marQ,0,-39.5,2,-40.5]],'','#a36162',.8);
 marOval(g,-9,-41,3,1.5,'#de8a897d');marOval(g,10,-41,3,1.4,'#de8a897d');
 marCurve(g,[[marM,-4,-37],[marQ,1,-35,6,-38],[marQ,2,-32,-4,-37],[marZ]],'#8d425a');
 marOval(g,-16,-41.8,1.35,1.3,marLight,marWine,.6);marOval(g,17,-42,1.35,1.3,marLight,marWine,.6);
 return c;
}
function drawMariana(g,m,now,reduced=false){
 if(!m||!Number.isFinite(m.x)||!Number.isFinite(m.y))return;
 const tin=marEase(1-(m.enter||0)/1.2),tout=m.exit>0?marEase(1-m.exit/1.5):0,heading=m.x>400?1:-1;
 const a=Math.max(.02,Math.min(tin,1-tout));
 // Walk from the nearest side to her existing spot, rather than teleporting into the effect.
 const enterX=heading>0?827:-27,exitX=heading>0?853:-53;
 let x=enterX+(m.x-enterX)*tin,y=m.y;
 x=x+(exitX-x)*tout;
 const spinning=['tornado','storm','supernatural'].includes(m.action)&&m.anim>0&&!reduced;
 const translating=tin<.999||tout>.001;
 if(translating&&!reduced)y-=Math.abs(Math.sin(now*13))*2.4;
 g.save();g.globalAlpha*=a;
 g.translate(x,y);
 marOval(g,0,25,(spinning?35:27),9,'#12162e86');
 if(m.anim>0&&!reduced)marGlow(g,0,-21,53,'#e87ca84d');
 if(spinning){g.rotate(Math.sin(now*10)*.20);g.scale(.75+.25*Math.abs(Math.cos(now*14)),1);g.translate(0,-Math.abs(Math.sin(now*12))*4)}
 const coatWind=reduced?0:Math.sin(now*(spinning?13:2.7))*(spinning?19:4);
 marCurve(g,[[marM,-14,-25],[marQ,-29,-12,-29-coatWind,8],[marQ,-22-coatWind,4,-11,13],[marQ,-15,-1,-14,-25],[marZ]],'#aac4db','#425977',.7);
 marCurve(g,[[marM,13,-23],[marQ,32,-11,31+coatWind,9],[marQ,23+coatWind,2,12,13],[marQ,17,-4,13,-23],[marZ]],'#e6edf2','#7184a2',.7);
 if(!reduced){
  const h=spinning?Math.sin(now*14)*7:Math.sin(now*2.4)*2;
  marCurve(g,[[marM,-11,-54],[marC,-28,-49,-26-h,-30,-30-h,-24],[marQ,-19-h,-28,-8,-45],[marZ]],'#56344e');
 }
 const stride=translating&&!reduced?Math.sin(now*13)*5:0;
 for(const side of [-1,1]){
  const at=side*9,foot=at+side*stride;
  marCurve(g,[[marM,at-4,11],[marL,at+4,11],[marL,foot+3,24],[marQ,foot,27,foot-3,24],[marZ]],'#223552',marInk,.7);
  marOval(g,foot+side*2,24,5.7,2.5,'#ecf2f4',marInk,.65);
 }
 g.drawImage(marGetPortrait(),-43,-75,86,107);
 if(spinning&&!reduced){
  g.strokeStyle='#ffdaad99';g.lineWidth=1.4;g.beginPath();g.ellipse(0,-4,39,9,0,now*6,now*6+3.3);g.stroke();
 }
 g.restore();
 if(tin>.93&&tout<.15){
  g.save();marOval(g,x,y+38,29,9,'#231934df','#8e7e9d',1);
  marPrint(g,'MARIANA',x,y+41,8,'#ffe1ad',marInk);
  g.restore();
 }
}
function marBottle(g,x,y,angle,kind,strength){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(strength,strength);
 if(kind===0){
  marOval(g,-5,0,8,4,'#ffdd94','#fffbdd',1);marOval(g,4.5,0,8,4,'#f1909b','#fff2cb',1);
  marCurve(g,[[marM,-8,-1],[marQ,-4,-3,0,-1]],'','#fff4b7',1);
 }else{
  marCurve(g,[[marM,-3,-9],[marL,3,-9],[marL,4,-5],[marQ,7,-4,7,5],[marQ,7,8,0,8],[marQ,-7,8,-7,5],[marQ,-7,-3,-4,-5],[marZ]],marFill(g,-7,0,7,6,'#fdfcff','#69dcdf'),marInk,.8);
  g.fillStyle='#f8bd9b';g.fillRect(-3,-10,6,2);
  g.fillStyle='#eef4fe';g.fillRect(-5,-1,10,5);g.fillStyle='#408d9c';g.fillRect(-3,1,6,1);
 }
 g.restore();
}
function drawMarianaEffect(g,o,k,reduced=false){
 if(!o||!Number.isFinite(o.x)||!Number.isFinite(o.y))return;
 k=marLimit(k);
 const x=o.x,y=o.y,tx=Number(o.x2)||x,ty=Number(o.y2)||y,toTarget=tx!==x||ty!==y;
 g.save();g.globalAlpha*=Math.min(1,(1-k)*2.2);
 switch(o.kind){
 case 'mar-tornado':{
  const radius=22+65*k,phase=k*14+(o.id||0)*.19;
  if(!reduced&&!toTarget){
   for(let j=0;j<3;j++){
    const rx=radius*(1-j*.15),ry=rx*.48;
    g.lineWidth=3-j*.55;g.strokeStyle=['#ffd78ca8','#f6a1b4a6','#b29deca0'][j];
    g.beginPath();g.ellipse(x,y-9-j*8,rx,ry,-.07,phase+j,phase+j+3.9);g.stroke();
   }
   for(let j=0;j<8;j++){
    const p=phase+j*Math.PI/4,w=radius*(j%2?.79:1);const px=x+w*Math.cos(p),py=y-12+w*.48*Math.sin(p);
    marBottle(g,px,py,p+j,j%2,Math.max(.63,1-k*.15));
    if(j%3===0)marStar(g,px-8,py+4,3+k*3,'#ffedc2');
   }
  }
  if(toTarget){
   const r=Math.min(1,k*1.55),px=x+(tx-x)*r,py=y+(ty-y)*r-(reduced?0:32*Math.sin(r*Math.PI));
   marBottle(g,px,py,reduced?0:phase,Math.abs(o.id||0)%2,.86);
   if(r===1){marOval(g,tx,ty,9+14*k,5+6*k,'#ffe7c030','#fcd0a9');marStar(g,tx,ty,7*(1-k),'#ffe4a6')}
  }
  if(k>.12&&k<.68){
   marPrint(g,'Prednisolona',x,y+31,10,'#fff2c5',marWine);
   marPrint(g,'Solu-Medrol',x,y+44,10,'#d0ffed',marInk);
  }
  break;
 }
 case 'mar-immune':{
  const r=9+98*k;
  marOval(g,x,y,r,r*.5,'#67dec530','#b1fbe5',reduced?2:3);
  marOval(g,x,y,r*.64,r*.34,'','#7abaf2',1);
  if(!reduced)for(let j=0;j<12;j++){
   const p=j*Math.PI/6+k*.8,px=x+r*Math.cos(p),py=y+r*.53*Math.sin(p);marStar(g,px,py,3+j%3,marTeal);
  }
  if(k<.62)marPrint(g,'INMUNOTERAPIA',x,y+6,11,'#e5fff6',marInk);
  break;
 }
 case 'mar-sheets':{
  const count=reduced?2:6;
  for(let j=0;j<count;j++){
   const p=(.72+j*.65)+(reduced?0:k*.9),r=13+k*(61+j*6),px=x+Math.cos(p)*r,py=y+Math.sin(p)*r*.58;
   g.save();g.translate(px,py);g.rotate((reduced?0:k*1.5)+j*.4);
   marCurve(g,[[marM,-14,-8],[marQ,-5+5*k,-13,4,-8],[marQ,9,-6,15,-9],[marL,14,5],[marQ,5,10,0,6],[marQ,-6,2,-15,8],[marZ]],marFill(g,-8,-8,8,7,'#fcffff','#9fb4da'),'#e0ebfe',1.1);
   marCurve(g,[[marM,-11,-4],[marQ,-4,-8,3,-4],[marQ,8,-1,12,-3]],'','#eff7ff',.9);
   g.restore();
  }
  break;
 }
 case 'mar-storm':
 case 'mar-supernatural':{
  const secret=o.kind==='mar-supernatural',r=18+75*k,c=secret?'#dac6ff':'#ffdeb0';
  marGlow(g,x,y,r,secret?'#9b70d65c':'#f5976960');
  marOval(g,x,y,r,r*.48,'',c,reduced?1.4:2.6);
  if(!reduced){
   const p=k*4, n=secret?7:4;
   for(let j=0;j<n;j++){
    const a=j*Math.PI*2/n+p,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.57;
    marCurve(g,[[marM,px,py-26],[marL,px-4,py-12],[marL,px+3,py-14],[marL,px-4,py]],'',c,1.3+j%2);
    marStar(g,px-4,py,2.5+j%4,c);
   }
  }
  break;
 }
 }
 g.restore();
}

