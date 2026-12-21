"use strict";
// Seven hand-drawn vector illustrations. Cached canvases keep the battle loop light.
const cinemaCopy=[
 ["¡OPERACIÓN TÁPER!","Mario: «Antes de seguir… ¿ya limpiaron la mesa?»"],
 ["EL EXPEDIENTE INFINITO","Felipe: «Nunca es lupus. Pero agreguemos una cosita». "],
 ["LA BOMBA DEL GALLO PINTO","Valeria: «Sin azúcar, sí. ¿Y ese tres leches?»"],
 ["¡NO ES RASH!","Diana: «Es brote». Ricardo: «Y mandame una foto sin el dedo». "],
 ["MISIÓN OMEPRAZOL","Geraldine: «¿En ayunas? Eso quisiera saber del equipo». "],
 ["LA SILLA DE GUARDIA","Diego: «A esta hora, el que ocupa una silla soy yo». "],
 ["EL ECG DEL DESAMOR","Silvana: «A mí nadie me quiere en cardiología… hasta que pita». "],
];
const cinemaCache=[];
function cinemaIcon(i){
 if(cinemaCache[i])return cinemaCache[i];
 const cv=CV(176,160),g=cv.getContext('2d'),c=color(i);
 g.translate(88,78);
 const line=(pts,w=4,k='#10182d')=>stroke(g,pts,w,k);
 const disc=(x,y,rx,ry,k)=>oval(g,x,y,rx,ry,k);
 const box=(x,y,w,h,r,k,edge='#161d38')=>{
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=k;g.fill();
  if(edge){g.lineWidth=4;g.strokeStyle=edge;g.stroke()}
 };
 const poly=(points,k)=>{
  g.beginPath();points.forEach(([x,y],j)=>g[j?'lineTo':'moveTo'](x,y));g.closePath();
  g.fillStyle=k;g.fill();g.strokeStyle='#111b32';g.lineWidth=3;g.stroke();
 };
 const shine=g.createRadialGradient(0,0,13,0,0,73);
 shine.addColorStop(0,c+'a8');shine.addColorStop(1,c+'00');
 rect(g,-79,-76,158,152,shine);
 disc(0,47,53,12,'#11182aae');
 for(let j=0;j<12;j++){
  const a=j*6.283/12+.15,d=64+(j%3)*3;
  g.save();g.rotate(a);rect(g,d,-1,j%2?7:13,2,j%3?c:'#fff8de');g.restore();
 }
 if(i===0){ // the lunchbox culture, not a generic bullet
  box(-48,-22,96,61,11,'#228b74');box(-52,-26,104,17,7,'#b4ffce');
  disc(0,5,38,24,'#f1fff0');disc(0,6,34,19,'#227b66');
  [[-18,-1,8],[11,-5,6],[19,12,9],[-7,13,5]].forEach(([x,y,r])=>{disc(x,y,r,r*.68,'#e2ff84');disc(x-2,y-2,r*.31,r*.25,'#fff6ce')});
  box(-13,-28,26,11,4,'#f8dc73');line([[-35,24],[30,24]],2,'#84e2ae');
 }else if(i===1){
  g.rotate(-.17);box(-39,-49,73,99,8,'#349ac8');
  for(let j=0;j<3;j++)box(-29+3*j,-39-3*j,66,84,4,j===2?'#fff5da':'#a5e8fd');
  for(let j=0;j<5;j++)line([[-14,-23+j*10],[19-j*3,-23+j*10]],2,'#507289');
  box(-4,-53,27,9,3,'#e3b647');disc(29,10,19,19,'#224766');disc(29,10,14,14,'#b2edfd');line([[42,26],[58,43]],9,'#101f42');line([[42,26],[57,41]],4,'#8adbfc');
 }else if(i===2){
  box(-31,-48,62,96,14,'#7b4db6');box(-21,-32,42,38,7,'#e3ceff');
  line([[-14,-11],[-7,-11],[-1,-21],[4,-11],[14,-11]],3,'#573892');
  for(let j=-1;j<=1;j++)disc(j*12,21,4,4,'#ffe38a');
  line([[29,-21],[46,-21],[51,-11],[47,7],[57,23]],6,'#161c39');
  line([[29,-21],[46,-21],[51,-11],[47,7],[57,23]],3,'#e5caff');disc(-24,-40,3,3,'#fff3c3');
 }else if(i===3){
  g.rotate(-.12);box(-35,-29,70,69,14,'#ab3c71');box(-38,-30,76,18,5,'#ffb4d3');
  box(-27,-3,54,29,3,'#fff2e7');
  for(let j=0;j<6;j++){const a=j*6.283/6;disc(Math.sin(a)*8,11+Math.cos(a)*8,5,5,'#d55f92')}
  disc(0,11,4,4,'#ffd578');poly([[39,-36],[46,-49],[52,-35],[65,-30],[53,-25],[46,-13],[41,-24],[28,-29]],'#ffefd9');
 }else if(i===4){
  line([[-13,-41],[-27,-37],[-36,-22],[-37,0],[-23,27],[0,33],[29,22],[45,-1],[44,-19]],11,'#13192a');
  line([[-13,-41],[-27,-37],[-36,-22],[-37,0],[-23,27],[0,33],[29,22],[45,-1],[44,-19]],5,'#ffb274');
  box(-21,-50,22,31,5,'#ffd46a');box(34,-30,20,18,4,'#7d473c');disc(46,-14,5,4,'#fff4d0');
  g.rotate(-.52);box(-16,-13,35,16,8,'#fff1b4');line([[1,-10],[1,0]],3,'#d87f43');
 }else if(i===5){
  box(-29,-31,57,52,13,'#207f91');box(-26,-4,61,23,7,'#96fff0');
  line([[-22,18],[-26,43],[31,43],[24,18]],8,'#1a4065');
  disc(-25,42,8,8,'#171b37');disc(28,42,8,8,'#171b37');
  poly([[-2,-26],[3,-41],[11,-30],[25,-25],[12,-19],[6,-6],[1,-18],[-13,-24]],'#fff9cb');
  box(32,-29,19,18,4,'#e7c7a0');line([[49,-24],[56,-24],[57,-14],[49,-14]],3,'#ffe5b6');
 }else{
  box(-51,-38,102,72,11,'#b73358');box(-43,-31,85,55,7,'#241d40');
  line([[-34,-3],[-21,-3],[-15,-13],[-5,12],[6,-21],[13,-3],[31,-3]],7,'#a54462');
  line([[-34,-3],[-21,-3],[-15,-13],[-5,12],[6,-21],[13,-3],[31,-3]],3,'#ff9b9a');
  poly([[48,-50],[49,-27],[65,-30],[54,-9],[57,-24],[41,-21]],'#fff19b');
  line([[-24,40],[25,40]],6,'#1c2345');
 }
 cinemaCache[i]=cv;return cv;
}
function cinemaProjectile(g,o,k){
 const {id,x,y,x2,y2,text}=o;if(id<0||id>6)return false;
 const lv=Math.max(1,Number(text)||1),p=Math.min(1,k*1.48),c=color(id);
 const dx=x2-x,dy=y2-y,bend=[27,42,11,32,0,19,5][id];
 const xx=x+dx*p,yy=y+dy*p-Math.sin(Math.PI*p)*bend;
 const damp=1-Math.max(0,k-.69)*2.2;
 g.save();
 if(id===6){
  const zig=Array.from({length:9},(_,n)=>[x+dx*n/8+(n%2?5:-3),y+dy*n/8+(n%2?-7:4)]);
  lineFX(g,zig,6,c);lineFX(g,zig,2,'#fff6e2');
 }else if(id===4||id===5){
  const ribbon=[[x,y],[(x+xx)/2,y-7],[(x+xx)/2,yy+7],[xx,yy]];
  lineFX(g,ribbon,id===4?7:5,c+'88');lineFX(g,ribbon,2,'#dffff8');
 }else{
  for(let j=1;j<=5;j++){
   const f=Math.max(0,p-j*.045),a=x+dx*f,b=y+dy*f-Math.sin(Math.PI*f)*bend;
   discFX(g,a,b,Math.max(1,(6-j)*.65+lv*.13),c+'88');
  }
 }
 const s=(44+lv*2.1)*(id===1?1.15:1)*damp;
 g.translate(xx,yy);g.rotate((id===1?1.05:id===3?1.65:.38)*(p-.5));
 g.drawImage(cinemaIcon(id),-s/2,-s/2,s,s);
 g.restore();return true;
}
const lineFX=(g,pts,w,c)=>stroke(g,pts,w,c);
const discFX=(g,x,y,r,c)=>oval(g,x,y,r,r,c);
function cinemaCard(g,id,k,reduced=false){
 if(!cinemaCopy[id])return;
 const [title,quip]=cinemaCopy[id],c=color(id);
 const fade=Math.min(1,k*8,(1-k)*8);
 const lift=reduced?0:(1-Math.min(1,k*7))**2*53;
 g.save();g.globalAlpha*=fade;g.translate(0,lift);
 const w=570,h=109,x=(800-w)/2,y=32;
 g.fillStyle='#070d20ef';g.strokeStyle=c;g.lineWidth=2;
 g.beginPath();g.roundRect(x,y,w,h,14);g.fill();g.stroke();
 rect(g,x+11,y+12,3,h-24,c);rect(g,x+107,y+61,w-127,1,c+'55');
 // Each prop gets its own short gag: flying orders, a panicked alarm, a fainting pill...
 const t=reduced?.65:k, beat=Math.max(0,Math.min(1,(t-.25)*2.5));
 const moves=[
  [0,-11*Math.abs(Math.sin(t*12)),.08*Math.sin(t*14),1],
  [12*Math.sin(t*8),-7*beat,-.26*Math.sin(t*10),.94],
  [5*Math.sin(t*24),-5, .12*Math.sin(t*24),1],
  [0,0,-.14*Math.sin(t*9),.86+.2*beat],
  [0,-5*beat,.95*(beat**2),1],
  [0,8*Math.sin(t*11),.18*Math.sin(t*9),1],
  [6*Math.sin(t*29),0,.10*Math.sin(t*18),1]
 ];
 const [a,b,r,z]=moves[id];
 g.save();g.translate(x+58+(reduced?0:a),y+50+(reduced?0:b));g.rotate(reduced?0:r);g.scale(z,z);
 if(id===1||id===6){
  for(let j=0;j<3;j++){
   g.save();g.translate(-26+j*24,-32-14*beat);g.rotate((j-1)*.33);
   if(id===1){rect(g,-3,-5,11,15,'#fff1ce');rect(g,-1,-2,7,2,'#68c4f0')}
   else {lineFX(g,[[-4,-5],[3,0],[-1,5],[6,9]],2,'#ffe9a7')}
   g.restore();
  }
 }
 g.drawImage(cinemaIcon(id),-47,-42,94,84);g.restore();
 print(g,'ESPECIAL DE GUARDIA',x+115,y+25,c,12,'','left');
 print(g,title,x+115,y+52,'#fff1ce',21,'','left');
 let size=14;do{g.font='bold '+size+'px "Guard",sans-serif';if(g.measureText(quip).width<w-134)break;size--}while(size>=10);
 g.save();g.globalAlpha*=reduced?1:Math.min(1,Math.max(0,(k-.14)*9));
 print(g,quip.trim(),x+115,y+83,'#f6f9fe',size,'','left');g.restore();
 g.restore();
}
