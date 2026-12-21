"use strict";
// A cutaway floor plan drawn in logical game coordinates, then cached at 2×
// by the renderer. Artwork never adjusts the walkable centerlines or slots.
function hdBox(g,x,y,w,h,r,fill,edge='',lw=1){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=lw;g.stroke()}
}
function hdBlend(g,x,y,X,Y,stops){
 const a=g.createLinearGradient(x,y,X,Y);stops.forEach(([f,c])=>a.addColorStop(f,c));return a;
}
const hdWards=[
 {name:'TRIAJE',desc:'INGRESO GENERAL',num:'01',top:'#07645a',base:'#86beab',tile:['#cde9df','#b9ded2','#dbede3'],hall:'#f9f2dc',line:'#c47a13',edge:'#4f9b8d',accent:'#13a490',dark:'#174a4c',light:'#fff5c8',sky:['#8cedf4','#fff6c9'],night:false,objects:['desk','bench','triage','plant','water','desk','triage','plant','bench']},
 {name:'OBSERVACIÓN',desc:'VIGILANCIA NOCTURNA',num:'02',top:'#493382',base:'#867ca7',tile:['#beb0df','#c6bbe6','#afa3d0'],hall:'#faf0ff',line:'#7752bf',edge:'#745d9f',accent:'#7868cc',dark:'#372a60',light:'#f4d7ff',sky:['#26305d','#734c9f'],night:true,objects:['bed','monitor','bed','bench','monitor','bed','meds','plant','bed']},
 {name:'MEDICINA',desc:'PASILLO CENTRAL',num:'03',top:'#07779a',base:'#85c5c8',tile:['#c0e9e9','#b1e0e4','#d6f0f1'],hall:'#eafdff',line:'#02829c',edge:'#26879a',accent:'#0da8bf',dark:'#184d66',light:'#ccfaff',sky:['#78d7f0','#e5faff'],night:false,objects:['desk','meds','water','bench','plant','desk','bed','monitor','meds']},
 {name:'SALA DE SHOCK',desc:'ATENCIÓN CRÍTICA',num:'04',top:'#a83a57',base:'#cb908e',tile:['#f7c9bd','#eab8b2','#f8d6ca'],hall:'#fff1d9',line:'#e15a46',edge:'#b75863',accent:'#e74660',dark:'#78293f',light:'#ffecd4',sky:['#7d5984','#fda77b'],night:false,objects:['triage','bed','monitor','meds','bed','monitor','desk','triage','water']},
 {name:'CAMBIO DE TURNO',desc:'RELEVO DEL GRUPO D',num:'05',top:'#7f4c21',base:'#c0aa71',tile:['#f0dcaa','#ead098','#ffebbe'],hall:'#fff9e1',line:'#b6792b',edge:'#98753b',accent:'#df932a',dark:'#614225',light:'#fff2c2',sky:['#33365a','#d77972'],night:true,objects:['holiday','water','bench','desk','plant','meds','holiday','bench','triage']}
];
function hdPoly(g,p,fill,edge,line=1){
 g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
 if(fill){g.fillStyle=fill;g.fill();}if(edge){g.strokeStyle=edge;g.lineWidth=line;g.stroke();}
}
function hdLabel(g,s,x,y,sz,c,align='left',weight=800){
 g.font=weight+' '+sz+'px Guard,system-ui,sans-serif';g.textAlign=align;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y);
}
function hdBlock(g,x,y,w,h,d,top,front,side,edge='#102d494e'){
 hdPoly(g,[[x,y],[x+w,y],[x+w+d,y+d],[x+d,y+d]],top,edge,.8);
 hdPoly(g,[[x+d,y+d],[x+w+d,y+d],[x+w+d,y+d+h],[x+d,y+d+h]],front,edge,.8);
 hdPoly(g,[[x,y],[x+d,y+d],[x+d,y+d+h],[x,y+h]],side,edge,.8);
}
function hdWindow(g,x,y,w,h,q,idx){
 hdBox(g,x-3,y-3,w+6,h+6,6,q.dark,'#ffffffa9',1);
 const top=hdBlend(g,x,y,x,y+h,[[0,q.sky[0]],[.45,hdMix(q.sky[0],q.sky[1],.71)],[1,q.sky[1]]]);
 hdBox(g,x,y,w,h,3,top);
 g.save();g.beginPath();g.roundRect(x,y,w,h,3);g.clip();
 oval(g,x+w*(idx?.63:.35),y+13,9,9,q.night?'#fff4c0':'#fff6ae');
 if(!q.night){
   for(let i=0;i<4;i++){const xx=x+8+i*33,yy=y+7+(i*9)%11;
     oval(g,xx,yy,9,2,'#ffffffa6');oval(g,xx+3,yy-2,8,3,'#ffffffa9');}
 }else for(let i=0;i<19;i++) {const xx=x+(i*57)%w,yy=y+4+(i*11)%Math.max(16,h-13);rect(g,xx,yy,i%5===0?2:1,i%5===0?2:1,'#fff8dfb8');}
 for(let i=0;i<21;i++){
   const ww=8+(i*11)%7,xx=x-5+i*12, hh=7+(i*17)%17;
   rect(g,xx,y+h-hh,ww,hh,q.night?'#273456':'#4c94a0');
   if(q.night)for(let c=3;c<ww-2;c+=4)if((c+i)%3)rect(g,xx+c,y+h-hh+4,1.5,2,'#ffd895');
 }
 hdPoly(g,[[x+5,y],[x+16,y],[x-4,y+h],[x-16,y+h]],'#ffffff35');
 hdPoly(g,[[x+w*.45,y],[x+w*.54,y],[x+w*.42,y+h],[x+w*.32,y+h]],'#ffffff29');
 for(let i=1;i<4;i++){
   const L=x+i*w/4;rect(g,L-1,y,3.3,h,'#233b57');rect(g,L,y,1,h,'#cce2df99');
 }
 rect(g,x,y+9,w,1.5,'#566b8b80');rect(g,x,y+10,w,1,'#d9f6ef70');
 rect(g,x,y+h-6,w,3.5,'#0d1b3288');
 g.restore();rect(g,x-5,y+h,w+10,3,'#d1e6e3');rect(g,x-5,y+h+3,w+10,2,q.dark);
}
function hdFront(g,q,mi){
 // The back wall is a miniature façade, with end-cap instruments and bay numbers.
 rect(g,0,0,800,30,q.dark);
 rect(g,0,2,800,6,hdBlend(g,0,0,800,0,[[0,q.accent],[.5,q.light],[1,q.accent]]));
 rect(g,0,11,800,46,hdBlend(g,0,11,800,61,[[0,hdMix(q.top,q.light,.27)],[.28,q.top],[.61,hdMix(q.top,q.dark,.24)],[1,q.dark]]));
 for(let i=0;i<18;i++)rect(g,i*48,11,1,57,'#ffffff2a');
 hdPoly(g,[[0,55],[800,55],[780,77],[19,77]],hdBlend(g,0,53,0,77,[[0,q.top],[.15,hdMix(q.accent,'#fff8da',.36)],[.39,q.accent],[1,q.dark]]),q.dark,1);
 for(const x of [102,319,496,691]){
  hdPoly(g,[[x-19,62],[x+19,62],[x+13,71],[x-13,71]],'#20354b80','#ffffff64',.43);
  for(let j=0;j<7;j++)stroke(g,[[x-12+j*4,65],[x-13+j*4,69]],.7,'#c2e0e0a9')
 }
 hdPoly(g,[[19,77],[780,77],[780,83],[19,83]],q.dark);
 hdWindow(g,25,17,169,32,q,false);hdWindow(g,606,17,169,32,q,true);
 const n=mi===3?38:27;
 hdBox(g,199,14,402,47,8,'#13253c64');
 hdBox(g,202,14,395,42,7,hdBlend(g,202,14,597,57,[[0,q.dark],[.56,hdMix(q.dark,q.top,.46)],[1,q.dark]]),'#fff8d8',1.3);
 hdBox(g,205,17,389,36,5,'#17283c2a','#d5f6e570',.65);
 for(const x of [209,589])for(const y of [21,50])oval(g,x,y,1.05,.93,'#dfdfd5');
 hdBox(g,209,19,34,32,5,q.accent,'#fffcdf',.9);
 stroke(g,[[226,26],[226,43]],3.4,'#fffef2');stroke(g,[[217,34.5],[235,34.5]],3.4,'#fffef2');
 hdLabel(g,q.name,256,36,mi===4?18:21,'#fffff0');
 hdLabel(g,q.desc,256,47,7.9,q.light);
 hdBox(g,557,21,31,27,4,'#ffffff25','#e9f7ee83',.7);
 hdLabel(g,q.num,572.5,39,14,'#ffffff','center');
 for(const x of [62,168,632,736]){
   const glow=g.createRadialGradient(x,72,1,x,72,n);glow.addColorStop(0,'#fff7bb82');glow.addColorStop(1,'#fff7bb00');
   rect(g,x-n,64,n*2,35,glow);hdBox(g,x-11,66,22,5,2,'#ffffd9',q.dark,.7);
 }
}
function hdDist(x,y,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],p=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
 return Math.hypot(x-a[0]-p*dx,y-a[1]-p*dy);
}
function hdRoomProps(mi,m){
 const regular=Array.from({length:6},(_,r)=>Array.from({length:13},(_,c)=>[36+c*61+(r%2)*13,154+r*55])).flat();
 const tested=regular.sort((a,b)=>((a[1]*67+a[0]*997+mi*31)%1441)-((b[1]*67+b[0]*997+mi*31)%1441));
 const points=[];
 for(const [x,y] of tested){
   if(x>772||y>459||m.slots.some(([a,b])=>Math.hypot((x-a)*1.04,(y-b)*1.18)<47))continue;
   if(m.paths.some(path=>path.slice(1).some((b,i)=>hdDist(x,y,path[i],b)<42)))continue;
   if(points.some(([a,b])=>Math.hypot(x-a,y-b)<50))continue;
   points.push([x,y]);if(points.length>=12)break;
 }
 return points.sort((a,b)=>a[1]-b[1]);
}
function hdProp(g,x,y,name,q,k=0){
 g.save();g.translate(x,y);if(k%4===1)g.scale(-1,1);
 oval(g,1,7,name==='plant'?14:23,4.3,'#17284349');
 if(name==='bed'){
   // Curtain rail and individually shaded folds sit behind the mattress.
   hdBox(g,-22,-33,46,25,3,'#203d5644');
   hdBox(g,-25,-34,48,23,2,hdBlend(g,-25,-34,24,-12,[[0,q.dark],[.31,hdMix(q.accent,q.hall,.57)],[.64,hdMix(q.edge,q.hall,.63)],[1,q.edge]]),'#547180',.6);
   for(let j=0;j<8;j++){
    const X=-22+j*5.9;
    hdPoly(g,[[X,-33],[X+1.6,-33],[X+1.5,-14-j%2],[X+.30,-13-j%2]],j%2?'#ffffff4a':'#2b4a6750');
   }
   stroke(g,[[-26,-34],[23,-34]],1.15,'#cadfe0');
   for(const xx of [-23,20])stroke(g,[[xx,-33],[xx,-12]],.85,'#42637e');
   hdBlock(g,-22,-11,39,5,5,'#b9d3d8','#7fa6b2','#5b7996');
   hdBox(g,-23,-15,16,18,5,'#cae3e8','#5b7996',.9);
   hdBox(g,-17,-15,36,13,4,'#e8f7f5','#417189',.9);
   hdBox(g,-16,-14,11,9,3,'#ffffff','#b4dae0',.8);
   hdBox(g,-4,-14,20,9,2,q.accent,q.edge,.8);rect(g,-2,-12,15,2,'#ffffff7f');
   stroke(g,[[18,-13],[18,3],[16,7]],1.2,q.dark);
   for(const qx of [-14,14]){oval(g,qx,7,3,2.2,q.dark);oval(g,qx,7,1,1,'#e7eeed');}
 }else if(name==='monitor'){
   hdBlock(g,-10,0,18,5,4,'#d9e7f0','#93aebe','#5c779a');
   stroke(g,[[0,-14],[0,2]],2.6,'#648ca4');
   hdBox(g,-15,-25,30,15,3,'#e2f2f2',q.dark,1.2);hdBox(g,-12,-23,24,10,2,'#152b44');
   stroke(g,[[-10,-18],[-7,-18],[-4,-20],[-1,-16],[1,-21],[4,-17],[10,-18]],1,'#55f6bc');
   oval(g,8,-23,1.8,1.05,'#7de0b7');
 }else if(name==='plant'||name==='holiday'){
   hdBlock(g,-8,-3,13,8,3,name==='holiday'?'#fbc474':'#d4b7a1',q.dark,'#b58267');
   for(let i=0;i<6;i++){
     const dx=((i*31)%14)-7,dy=-7-((i*9)%16);
     stroke(g,[[0,-3],[dx,dy]],1.8,'#277361');g.save();g.translate(dx,dy);g.rotate(dx*.06);oval(g,0,0,4.7,2.9,i%2?'#65b888':'#399c7f');g.restore();
     if(name==='holiday')oval(g,dx+1,dy,1.6,1.6,i%2?'#fff09b':'#ff8487');
   }
   if(name==='holiday')hdLabel(g,'✦',0,-25,11,'#ffe987','center');
 }else if(name==='bench'){
   hdBlock(g,-22,-7,39,9,5,'#9ee1d4',q.dark,'#679fa9');
   for(let i=0;i<3;i++)hdBox(g,-20+i*13,-11,12,9,3,i%2?q.accent:q.edge,'#e6fbef',.75);
   for(const px of [-16,15])stroke(g,[[px,4],[px,8]],2,q.dark);
 }else if(name==='desk'||name==='triage'){
   hdBlock(g,-22,-10,38,12,7,'#fff5dd',q.accent,q.edge,q.dark);
   hdBox(g,-11,-19,15,11,2,'#c4e7e5',q.dark,.85);
   hdBox(g,-9,-17,11,7,1,'#22536d');rect(g,-7,-15,7,1,'#71f2bb');
   hdBox(g,8,-11,8,5,1,'#fffcff',q.dark,.65);
   if(name==='triage'){
     rect(g,-13,0,13,2,'#fff5d6');
     stroke(g,[[9,1],[9,7]],1.6,'#fffff2');stroke(g,[[6,4],[12,4]],1.6,'#fffff2');
   }
 }else if(name==='water'){
   hdBlock(g,-7,-10,12,14,4,'#edf1f2','#579bb4','#6a799e');
   hdBox(g,-7,-24,12,15,4,'#abecfb','#438aa9',.9);
   rect(g,-5,-20,2,8,'#f6fcff9a');rect(g,-3,-7,6,3,'#d8f3ef');rect(g,-1,-7,2,3,'#34627b');
 }else{
   hdBlock(g,-18,-13,31,17,4,'#ecf6dd',q.dark,q.edge);
   hdBox(g,-12,-9,26,12,2,'#a9d0d6','#62a9af',.8);
   for(let i=0;i<5;i++){const h=i%2?7:4;hdBox(g,-10+i*5,1-h,3.5,h,.6,i%3===0?'#ffd190':i%3===1?'#ffafac':'#9fedda');}
   rect(g,-11,0,24,1,'#e5f4f1');rect(g,-11,-9,24,1,'#efffff7a');
 }
 g.restore();
}
function hdRoom(mi){
 const cv=CV(1600,1088),g=cv.getContext('2d'),m=maps[mi],q=hdWards[mi]||hdWards[0];
 g.scale(2,2);
 rect(g,0,0,800,544,q.base);
 const accentLight=hdBlend(g,0,0,800,510,[[0,'#fffdfaba'],[.48,'#fffffb00'],[1,'#24466538']]);
 for(let row=0;row<9;row++)for(let col=-1;col<12;col++){
   const x=col*81+((row%2)*40),y=70+row*53;
   hdBox(g,x,y,80,52,2,q.tile[(row*13+col*7+17)%3]);
   rect(g,x+1,y+1,78,1,'#fffdf1a7');
   if((row+col)%3===0)rect(g,x+4,y+4,63,1,'#fffdf153');
   if((row*3+col)%7===2)hdPoly(g,[[x+67,y+44],[x+71,y+41],[x+75,y+44],[x+71,y+47]],q.base+'9f');
 }
 hdFloorDetail(g,q,mi);
 rect(g,0,75,800,469,accentLight);
 hdWarmPools(g,q,mi);
 // Large colored rails bracket clean, illuminated route strips and shallow relief.
 g.lineJoin='round';g.lineCap='butt';
 for(const p of m.paths){
   stroke(g,p.map(([x,y])=>[x+3,y+6]),74,'#1b264a33');
   stroke(g,p,64,q.dark);stroke(g,p,60,hdMix(q.edge,q.dark,.28));stroke(g,p,57,hdMix(q.edge,'#fff3db',.24));
   stroke(g,p,51,hdBlend(g,33,80,740,434,[[0,hdMix(q.hall,'#fff6da',.36)],[.32,q.hall],[.56,hdMix(q.hall,q.edge,.14)],[.79,hdMix(q.hall,q.light,.35)],[1,q.hall]]));
   stroke(g,p,37,hdBlend(g,0,100,800,425,[[0,'#ffffff58'],[.48,'#ffffff07'],[1,'#ffffff55']]));
 }
 const segs=new Map();
 for(const t of trails[mi])for(const r of t.r){
   const a=[r.x,r.y].join(','),b=[Math.round(r.x+r.dx*r.d),Math.round(r.y+r.dy*r.d)].join(',');
   const key=[a,b].sort().join('|'), old=segs.get(key);
   if(old){if(old.r.dx!==r.dx||old.r.dy!==r.dy)old.both=true;} else segs.set(key,{r,both:false});
 }
 for(const {r,both} of segs.values()){
   for(let i=40;i<r.d-24;i+=42){
     const x=r.x+i*r.dx,y=r.y+i*r.dy;
     g.save();g.translate(x,y);g.rotate(Math.atan2(r.dy,r.dx));
     stroke(g,[[17,-24],[17,24]],.55,q.edge+'65');
     stroke(g,[[18,-23],[18,23]],.5,'#ffffff77');
     if(Math.round(i/42)%3===1)hdPoly(g,[[-.8,-20],[14,-20],[5,20],[-8,20]],'#fffcf33c');
     g.restore();
   }
   for(let i=24;i<r.d-19;i+=40){
     const x=r.x+i*r.dx,y=r.y+i*r.dy;
     g.save();g.translate(x,y);g.rotate(Math.atan2(r.dy,r.dx));
     rect(g,-17,-21,31,2,q.line+'cb');rect(g,-17,19,31,2,q.line+'cb');
     if(both){
       stroke(g,[[-4,-11],[1,-7],[-4,-3]],1.7,q.line+'9c');stroke(g,[[4,3],[-1,7],[4,11]],1.7,q.line+'9c');
     }else stroke(g,[[-5,-6],[3,0],[-5,6]],2.2,q.line+'9c');
     g.restore();
   }
 }
 // Cross-path junctions and side-wall doors read like a brightly marked clinic.
 for(const p of m.paths)for(const n of [0,p.length-1]){
   const isLeft=p[n][0]<0,x=isLeft?4:744,y=p[n][1],color=n===0?q.line:q.accent;
   hdBlock(g,x,y-16,45,14,5,'#edf7eb',q.dark,q.accent);
   hdBox(g,x+7,y-9,38,15,3,color,'#fffff0',1);
   hdLabel(g,n===0?'ENTRA':'SALIDA',x+26,y+1.7,7,'#fffef4','center');
   rect(g,x+5,y+9,46,2,q.dark);
   for(const z of [7,45]){rect(g,x+z,y-11,2.15,17,'#f8ecd36a');oval(g,x+z,y-13,1.95,1.30,n===0?'#9bffe2':'#ffad84');}
   const last=isLeft?x+52:x+2;
   for(let j=0;j<4;j++)stroke(g,[[last-2+j*3,y+13],[last+2+j*3,y+9]],1.5,q.line+'c7');
 }
 for(const [idx,[x,y]] of hdRoomProps(mi,m).entries()){
   hdProp(g,x,y,q.objects[idx%q.objects.length],q,idx);
   hdPropFinish(g,x,y,q.objects[idx%q.objects.length],q,idx);
 }
 // Hall stanchions and viewing labels at bottom remain separate from the living floor.
 hdPoly(g,[[0,463],[800,463],[800,478],[0,478]],q.top);
 rect(g,0,463,800,2,hdBlend(g,0,463,800,463,[[0,q.dark],[.17,q.accent],[.40,q.light],[.61,q.accent],[1,q.dark]]));rect(g,0,475,800,3,q.dark);
 for(let x=0;x<800;x+=36)rect(g,x,467,3,7,'#ffffff16');
 hdLabel(g,'HSJD',20,474,9,'#fcf2db');hdLabel(g,q.desc,67,474,8,q.light);
 for(let i=0;i<4;i++)hdBox(g,373+i*15,467,10,5,2,i%2?q.accent:q.light,q.dark,.7);
 hdLabel(g,'SAN JUAN DE DIOS',782,474,8,'#ffffff','right');
 hdFront(g,q,mi);
 return cv;
}
function hdStand(g,x,y,t,color,active,now,j){
 const grad=hdBlend(g,x-25,y-22,x+25,y+15,[[0,'#e8f6f2'],[.28,'#8eaab8'],[.70,'#344b69'],[1,'#172741']]);
 oval(g,x+7,y+16,36,14,'#0d1d3959');
 oval(g,x+3,y+12,29,11,'#1425414a');
 hdPoly(g,[[x-30,y],[x-20,y-11],[x+18,y-11],[x+31,y],[x+20,y+12],[x-19,y+12]],grad,'#fff8e4',1.15);
 hdPoly(g,[[x-30,y],[x-19,y+12],[x+20,y+12],[x+31,y],[x+31,y+5],[x+20,y+17],[x-19,y+17],[x-30,y+5]],'#204560');
 stroke(g,[[x-24,y+5],[x-18,y+11],[x+19,y+11],[x+25,y+5]],1.6,color);
 stroke(g,[[x-18,y+14],[x+18,y+14]],.95,'#0b2139');
 for(const b of [-15,15])oval(g,x+b,y+13.5,.95,1,'#bfe2e38b');
 if(t)hdEquipment(g,x,y,t.id,t.lv,color);
 if(!t){
   const k=active?0:Math.sin(now*2+j)*1;
   hdBox(g,x-11,y-16+k,22,22,7,'#183d59','#e6fff8',1.25);
   stroke(g,[[x-5,y-5+k],[x+5,y-5+k]],2.3,color);stroke(g,[[x,y-10+k],[x,y+k]],2.3,color);
 }
}

// Cached floor texture: irregular aggregate, warm bounce-light and beveled seams.
function hdFloorDetail(g,q,mi){
 let seed=28349+mi*2027;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let k=0;k<1820;k++){
  const x=rnd()*800,y=77+rnd()*386,l=.34+rnd()*2.4,h=.20+rnd()*.66;
  rect(g,x,y,l,h,k%3?'#fdf9df59':'#1d3e572f');
 }
 for(let row=0;row<8;row++)for(let col=-1;col<11;col++){
  const x=col*81+((row%2)*40),y=70+row*53;
  stroke(g,[[x+1,y+51],[x+79,y+51],[x+79,y+3]],.65,'#3f5c6d52');
  if((row+col+mi)%3===0)stroke(g,[[x+7,y+38],[x+18,y+36],[x+21,y+37],[x+29,y+34]],.37,'#ffffff72');
 }
}
function hdWarmPools(g,q,mi){
 for(const [x,y,r,a] of [[115,148,142,.40],[372,117,151,.38],[665,185,183,.35],[488,367,156,.23]]){
  const d=g.createRadialGradient(x,y,7,x,y,r);
  d.addColorStop(0,q.light);d.addColorStop(.51,q.light+'65');d.addColorStop(1,q.light+'00');
  g.save();g.globalAlpha=a;g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r);g.restore();
 }
 const d=hdBlend(g,0,78,800,453,[[0,'#22385940'],[.33,'#22385900'],[.66,'#22385900'],[1,mi%2?'#27214556':'#233e5142']]);rect(g,0,78,800,382,d);
}
function hdPropFinish(g,x,y,name,q,k){
 g.save();g.translate(x,y);if(k%4===1)g.scale(-1,1);
 if(name==='bed'){
   stroke(g,[[-22,-6],[-14,-2],[14,-2],[24,-9]],2.1,'#d4e7e8');
   stroke(g,[[-12,-2],[-11,3],[12,3],[13,-2]],.8,q.dark);
   for(let j=0;j<4;j++)stroke(g,[[-2+4*j,-13],[-1+4*j,-7]],.58,'#f8fff28f');
   oval(g,-17,-9,1.9,1.2,'#ffffff');
 }else if(name==='monitor'||name==='triage'||name==='desk'){
   const z=name==='monitor'?-20:-14;
   stroke(g,[[-12,z],[-8,z-2],[-1,z-2]],.68,'#c9ffeea9');oval(g,10,z+.45,1.05,1.05,'#a6ffdb');oval(g,13,z+.45,.7,.7,'#fbd98d');
   stroke(g,[[0,-2],[4,2],[12,2],[16,7]],.9,'#3e4c69c7');
 }else if(name==='bench'){
   for(let j=0;j<3;j++)stroke(g,[[-17+13*j,-7],[-9+13*j,-7]],.59,'#e7fff1a6');
 }else if(name==='plant'||name==='holiday'){
   for(let j=0;j<6;j++){
    const dx=((j*31)%14)-7,dy=-7-((j*9)%16);
    stroke(g,[[dx-2,dy+.2],[dx+2,dy-1.4]],.55,'#d2e9b58b');
   }
 }else{
   for(let j=0;j<3;j++)oval(g,-4+j*4,-1,.72,.62,'#faffdf');
 }
 g.restore();
}
const hdEquipCache=new Map();
function hdEquipment(g,x,y,id,lv,c){
 const tier=Math.min(3,Math.floor(lv/3)),key=id+':'+tier;
 let z=hdEquipCache.get(key);
 if(!z){
  z=CV(90,66);const a=z.getContext('2d');a.scale(2,2);a.translate(14,25);
  oval(a,5,3,12,4,'#101f3c6e');
  const metal=hdBlend(a,-9,-20,14,7,[[0,'#eff8e9'],[.43,'#aac4cc'],[1,'#416484']]);
  if(id===0||id===2||id===5){
   const cylinders=id===2?2:3;
   for(let j=0;j<cylinders;j++){
    const X=-4+j*7,Y=-10-(j%2)*4-tier;
    hdBox(a,X,Y,5,-Y+2,1.4,metal,'#223c5b',.66);
    hdBox(a,X+.6,Y+3,3.8,4,1,c);
    rect(a,X+.8,Y-1,3.5,1.4,'#ecf3ed');
    stroke(a,[[X+1,Y+2],[X+1,1]],.5,'#ffffff9c');
   }
   if(id===5)stroke(a,[[9,-16],[9,-20],[13,-20],[13,4]],1,'#95a8b5');
  }else if(id===1||id===4||id===6){
   hdBox(a,-5,-12-tier,21,14+tier,2.8,metal,'#27607a',.75);
   hdBox(a,-3,-10-tier,17,8+tier,1.2,'#122f42');
   if(id===6)stroke(a,[[-1,-6],[2,-6],[4,-9],[6,-4],[8,-7],[12,-7]],.65,c)
   else for(let j=0;j<3;j++)stroke(a,[[-.9,-9+j*2],[7+j,-9+j*2]],.65,j?'#8cd4c5':c);
   oval(a,12,0,.89,.7,c);
   if(id===4)stroke(a,[[12,2],[17,4],[18,-2],[18,-4]],.92,'#5c7780');
  }else{
   hdBox(a,-8,-7,24,9,2.7,metal,'#654267',.77);
   for(let j=0;j<3;j++){
    const X=-4+j*7;
    hdBox(a,X,-15-j%2*3,5,10,1.3,j%2?'#deb7dc':c,'#6c4767',.65);
    rect(a,X+1,-15-j%2*3,3,1.7,'#fff6e7');
   }
  }
  if(tier){for(let j=0;j<tier;j++)oval(a,1+j*4,4,.86,.67,tier===3?'#ffdf94':c);}
  hdEquipCache.set(key,z);
 }
 g.drawImage(z,x+5,y-18,37,28);
}
