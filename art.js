"use strict";
const CV=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function stroke(g,pts,width,c){
 g.beginPath();g.strokeStyle=c;g.lineWidth=width;
 for(let i=0;i<pts.length;i++)g[i?'lineTo':'moveTo'](...pts[i]);
 g.stroke();
}
function oval(g,x,y,w,h,col,outline=false){
 g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=col;g.fill();
 if(outline){g.strokeStyle=outline;g.lineWidth=2;g.stroke()}
}
const print=(g,txt,x,y,col,size=16,strokeCol='',align='center')=>{
 g.font='bold '+size+'px "Guard",sans-serif';g.textAlign=align;g.lineJoin="round";
 if(strokeCol){g.lineWidth=4;g.strokeStyle=strokeCol;g.strokeText(txt,x,y)}
 g.fillStyle=col;g.fillText(txt,x,y)
};
const skins=['#c97749','#e8955c','#f0a577','#df8850','#eca274','#b96842','#ce7343','#f2a06a'];
const coats=['#00a58f','#ac74e9','#3589e8','#20b7c8','#179e6b','#2a6cb0','#3c99ea','#b15fd0'];
const hair=['#351f2c','#35182b','#241b2c','#54252d','#271a2b','#261723','#322135','#3e2236'];
function sprite(n,patient=false,pose=0,rank=1){
 const cv=CV(26,32),g=cv.getContext('2d'),R=(...a)=>rect(g,...a);
 const i=n%8,b='#12122b',shade=skins[i],face=['#ffba77','#ffbb79','#ffcf97','#ffbd7f','#ffca86','#f9a164','#ee995d','#ffcd98'][i];
 const shirt=patient?['#ff9974','#ffcc53','#be98e8','#fb7893','#72cdce','#ecd492','#7ebff7'][n%7]:coats[i],h=patient&&n%4===0?'#9e8894':hair[i],f=[1,3,4,7].includes(i),coat=!patient&&(![0,4,6].includes(i)||rank>=3);
 if(f){
  R(3,8,20,14,b);R(4,9,18,12,h);R(1,12,4,6,b);R(2,11,3,5,h);
  if(i===3||i===7){R(1,3,8,7,b);R(2,2,6,7,b);R(2,4,6,5,h);R(5,4,4,2,'#ad5440')}
 }
 for(let k=0;k<2;k++){
  const x=7+7*k,y=26+((pose===1&&k===0)||(pose===2&&k===1)?-1:0);
  R(x,y,5,5,b);R(x+1,y,3,3,patient?'#3c5573':shirt);R(x-1,y+3,7,3,b);R(x,y+3,5,2,'#d4d8ef');
 }
 R(7,18,12,10,b);R(6,20,14,7,b);R(7,20,12,6,shirt);R(8,26,10,1,'#27445c');
 R(11,18,4,3,shade);R(12,21,2,1,shade);
 for(let k=0;k<2;k++){
  const x=k?19:3,y=(pose===3&&k)?18:20;
  R(x,y,4,7,b);R(x+1,y,2,6,shade);R(x,y,4,4,b);R(x+1,y,3,3,coat?'#e4edff':shirt);R(x+1,y+4,2,2,face);
  if(coat){R(k?16:7,19,3,8,'#f5f2ff');R(k?15:9,20,2,3,'#b5c5eb')}
 }
 if(!patient){
  R(8,20,1,4,'#293454');R(9,23,2,1,b);R(10,22,1,1,b);R(16,20,1,4,b);R(15,23,3,2,'#67748d');R(16,23,1,1,'white');
  if(rank>=4){R(18,19,3,2,'#ffc448');R(5,19,3,2,'#ffc448');R(9,26,8,1,rank>=6?'#fff699':'#64ffe0')}
  if(rank>=7)for(let star=0;star<rank-6;star++)R(8+3*star,24,2,2,'#ffdd51');
  if(pose===3){R(20,15,6,6,b);R(21,16,4,4,shirt);R(22,17,2,2,'#fff')}
 }
 // Face and ears
 R(7,4,12,16,b);R(5,7,16,11,b);R(4,10,18,5,b);
 R(5,11,16,3,shade);R(7,7,12,12,shade);R(6,9,14,7,face);R(8,8,10,10,face);
 R(7,15,2,1,'#ef865d');R(17,15,2,1,'#ef865d');
 R(4,5,18,6,b);R(6,3,14,6,b);R(8,2,10,5,b);
 R(5,6,16,4,h);R(7,4,12,4,h);R(9,3,8,4,h);
 R(5,9,2,4,h);R(19,9,2,4,h);
 if(i===2||i===4){R(5,4,6,4,h);R(7,8,5,2,h);R(12,7,6,2,h);R(8,5,4,1,'#633b3c')}
 else if(i===5||i===0||i===6){
  for(let x=4;x<19;x+=4){R(x,x%3?3:1,4,5,b);R(x+1,x%3?4:2,4,4,h);R(x+1,x%3?4:2,2,1,'#694039')}
  R(8,8,3,3,h);R(15,8,4,1,face);
 }else{
  R(9,4,3,1,'#a64e38');R(6,6,4,1,'#80403a');R(15,9,4,1,face);R(12,9,3,2,h);R(17,4,2,2,'#763637');
 }
 if(i===7){R(6,5,14,1,'#ff5475');R(16,3,3,4,'#ff7799')}
 for(let x of [9,16]){
   R(x-1,10,3,1,h);R(x-1,12,3,3,'#fff8e7');R(x,12,2,3,b);R(x+1,12,1,1,'#fff');
 }
 if((i===2||i===4)){
   R(6,11,14,1,b);for(let x of [6,14]){R(x,12,1,3,b);R(x+5,12,1,3,b);R(x+1,15,4,1,b)}
 }
 if((i===5||i===0)&&!patient){R(7,16,2,2,h);R(17,16,2,2,h);R(9,17,8,2,h);R(10,18,6,2,h)}
 R(12,16,3,1,'#6c3431');if(!patient){R(11,16,5,2,'#742635');R(12,16,3,1,'#fff7e0');R(13,17,2,1,'#ff6d78')}
 if(patient&&n>=8){R(5,13,15,1,'#a6e8fa');R(9,14,9,4,'#ecfcff');R(10,16,7,1,'#8cc2d8')}
 return cv
}
const SCache=new Map();
function getSprite(n,p=false,pose=0,rank=1){
 let k=[n,p,pose,rank].join(':');if(!SCache.has(k))SCache.set(k,hdSprite(n,p,pose,rank));return SCache.get(k)
}
const avatars=docs.map((d,i)=>{
 const a=CV(80,72),g=a.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 if(i===3){g.drawImage(getSprite(4),-8,0,62,76);g.drawImage(getSprite(6),27,5,62,76)}
 else g.drawImage(getSprite(d.sprite),-5,-2,91,112);
 return a.toDataURL()
});
function plant(g,x,y){
 const R=(a,b,w,h,c)=>rect(g,a+x,b+y,w,h,c);
 R(-14,-5,28,6,'#13284864');R(-10,-18,20,16,'#243355');R(-8,-15,16,11,'#df7349');R(-5,-13,7,9,'#ffa85d');
 for(let i=0;i<6;i++){
  let u=(i-3)*5+3,v=-(31+(i*3)%5*3);
  R(u-4,v,10,13,'#10576a');R(u-2,v+2,7,7,i%2?'#1ab277':'#279976');R(u-2,v+2,3,3,'#abed83')
 }
 R(-12,-20,24,6,'#683650');R(-10,-20,19,4,'#ffab57')
}
function roomArt(mi){
 const map=maps[mi],cv=CV(800,544),g=cv.getContext('2d'),[tile,seam,wall,glow,path]=map.paint;
 const R=(...a)=>rect(g,...a),edge="#122540",line="#2f5e7c",snow="#e1faff";
 R(0,0,800,544,seam);
 // Tile grout, reflected light and an upper cutaway wall
 for(let y=60;y<544;y+=32)for(let x=0;x<800;x+=32){
   R(x,y,31,31,tile);R(x,y,31,2,"#ffffff2b");R(x,y,2,31,"#ffffff21");
   if((x/32*3+y*11)%7===0)R(x+2,y+2,28,27,'#ffffff0d');
 }
 R(0,0,800,72,wall);R(0,61,800,6,glow);R(0,68,800,6,edge);R(0,74,800,7,"#14305d4d");
 for(let x=0;x<800;x+=100){
  R(x+3,2,94,53,"#36638a88");R(x+4,6,92,47,"#5e92ab60");
 }
 const door=(x)=>{
  R(x,9,78,63,edge);R(x+4,11,70,60,"#66869e");R(x+6,14,66,55,"#9ec3cf");
  for(let j=0;j<2;j++){
   R(x+10+j*33,18,24,28,edge);R(x+12+j*33,20,20,23,"#1c5173");R(x+12+j*33,20,17,5,"#56c3d5");R(x+12+j*33,26,6,9,"#2383a1");
   R(x+21+j*20,49,15,4,line);
  }
  R(x+38,12,2,58,line);R(x+17,2,44,5,glow);R(x+20,2,38,3,snow);
 };
 door(139);door(584);
 for(let x of [20,682]){
  R(x,10,97,48,edge);R(x+3,13,91,41,"#1a427c");R(x+4,14,88,15,"#2458ac");
  for(let j=0;j<9;j++){let h=8+(j*7)%22;R(x+3+10*j,54-h,10,h,"#081d4a");R(x+7+10*j,57-h,3,4,j%3?'#ffca64':'#659ffe')}
  for(let j of [31,62])R(x+j,13,4,41,"#619ab4");
  R(x-3,56,103,4,"#bde5ec");
 }
 plant(g,122,75);plant(g,680,75);
 R(253,9,293,48,edge);R(256,12,287,41,"#0c2948");R(257,13,285,2,'#74cde9');
 R(265,18,30,30,"#e74355");R(276,22,8,22,snow);R(269,29,22,8,snow);
 print(g,map.sign,418,41,snow,21);
 for(let x of [227,554]){
  R(x,24,17,24,edge);R(x+2,26,13,20,snow);R(x+5,30,7,2,"#ff545b");R(x+5,34,7,2,line);R(x+5,38,7,2,line);
 }
 // Connected corridors and direction indicators
 g.lineJoin="round";
 for(let [w,c] of [[72,"#1e446455"],[65,wall],[60,glow],[55,path]]){
   for(let p of map.paths)stroke(g,p,w,c);
 }
 for(let tr of trails[mi]){
  for(let r of tr.r){
   for(let i=36;i<r.d-16;i+=32){
    let x=r.x+i*r.dx,y=r.y+i*r.dy;
    if(r.dx){R(x,y-24,1,49,"#26578620");R(x+1,y-22,1,45,"#ffffff82")}
    else {R(x-24,y,49,1,"#26578620");R(x-22,y+1,45,1,"#ffffff82")}
   }
   for(let i=61;i<r.d-19;i+=89){
    g.save();g.translate(Math.round(r.x+i*r.dx),Math.round(r.y+i*r.dy));g.rotate(Math.atan2(r.dy,r.dx));
    stroke(g,[[-6,-8],[2,0],[-6,8]],5,'#28759468');g.restore();
   }
  }
 }
 for(let path of map.paths){
   for(let k of [0,path.length-1]){
    const x=path[k][0]<0?0:765,y=path[k][1];R(x,y-24,35,48,edge);R(x+2,y-22,31,44,k?'#138565':'#096698');R(x+2,y-22,31,3,k?'#3ce2a3':'#52dffc');
    if(k){R(x+13,y-12,8,24,snow);R(x+6,y-4,22,8,snow)}
    else for(let j=0;j<2;j++)stroke(g,[[x+5+j*10,y-9],[x+14+j*10,y],[x+5+j*10,y+9]].map(([a,b])=>[x===0?a:x+35-(a-x),b]),4,snow);
   }
 }
 // Hospital furniture in free space
 const chair=(x,y,c)=>{
   R(x-14,y,28,10,"#19385366");R(x-12,y-26,25,29,edge);R(x-10,y-24,21,19,c);R(x-9,y-24,18,3,"#a9eaff");
   R(x-11,y-7,23,8,wall);R(x-10,y-6,21,5,c);R(x-10,y+3,3,5,edge);R(x+8,y+3,3,5,edge);
 };
 let furniture=[];
 for(let y of [188,267,344,422,120]){
  for(let x=43;x<788;x+=51){
    if(map.slots.some(([a,b])=>Math.abs(x-a)<65&&Math.abs(y-b)<60))continue;
    if(trails[mi].some(t=>t.r.some(r=>{
      const f=Math.max(0,Math.min(r.d,(x-r.x)*r.dx+(y-r.y)*r.dy));
      return Math.hypot(x-(r.x+f*r.dx),y-(r.y+f*r.dy))<68
    })))continue;
    if((x*4+y)%5===0)plant(g,x,y+11);else chair(x,y+5,mi%2?'#7e78bc':'#2c83af');
    furniture.push([x,y])
  }
 }
 R(0,490,800,54,edge);R(0,494,800,50,wall);R(0,496,800,5,glow);
 for(let x=4;x<800;x+=62){
  R(x,506,55,38,"#357096");R(x,508,55,22,"#609bab");R(x+22,513,11,4,"#b3dbe0");
 }
 for(let x of [10,608]){
  for(let j=0;j<2;j++){
   let X=x+96*j;
   R(X,478,85,52,edge);R(X+3,481,79,46,'#6b9dae');R(X+6,484,73,39,'#d6e6ec');R(X+12,488,19,31,'#abc1d4');R(X+9,487,19,29,'#fef7ec');R(X+34,484,41,39,j?'#58abca':'#4fb2ae');R(X+37,486,4,36,'#aae9f2');R(X+3,527,6,7,edge);R(X+76,527,6,7,edge);
  }
 }
 for(let x of [240,482]){
   R(x+21,483,16,24,edge);R(x-2,459,64,38,edge);R(x+1,462,58,32,"#6595ae");R(x+4,464,52,26,"#071d35");
   stroke(g,[[x+6,479],[x+16,479],[x+23,470],[x+29,485],[x+34,476],[x+37,479],[x+53,479]],2,'#47f6b7');
   R(x-28,504,114,12,edge);R(x-26,505,110,7,"#c0e5f3");R(x-24,516,105,28,"#346286");
   R(x+58,488,14,16,'#754831');R(x+56,487,18,4,snow);R(x+59,494,12,4,'#f5b36b');
 }
 plant(g,351,515);plant(g,438,515);
 for(let j of [0,1])chair(383+j*25,520,"#2c83af");
 artFloor(g,mi);
 return cv
}
const gameCanvas=get("court"),ctx=gameCanvas.getContext("2d"),rooms=[],fx=[];
ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
function effects(kind,x,y,c,text="",x2=0,y2=0,id=0,dur=.65){
 fx.push({kind,x,y,c,text,x2,y2,id,dur,age:0});
 const cap={baja:44,media:78,alta:122,ultra:168}[profile.quality]||122;
 if(fx.length>cap)fx.shift()
}
function drawFX(dt,now){
 const g=ctx;
 for(let i=fx.length-1;i>=0;i--){
  let o=fx[i];o.age+=dt;
  if(o.age>=o.dur){fx.splice(i,1);continue}
  let {x,y,x2,y2,c,kind,id,text}=o,k=o.age/o.dur;
  g.save();g.globalAlpha=Math.min(1,2-k*2);
  if(kind==='route-shot'){drawRouteShot(g,o,k);g.restore();continue}
  if(kind==='jose-toast'){
   joseMug(g,x,y-25*k,1-k*.45,now,calm);
   g.restore();continue
  }
  if(kind==='comic-hit'&&comicHit(g,o,k,calm)){g.restore();continue}
  if(kind.startsWith('mar-')){drawMarianaEffect(g,o,k,calm);g.restore();continue}
  if((kind==='shot'&&advancedShot(g,o,k,calm))||(kind==='impact'&&advancedImpact(g,o,k,calm))
    ||(kind==='icu'&&advancedSupport(g,o,k,calm))||(kind==='discharge'&&livingPatientDischarge(g,o,k,calm))){
    g.restore();continue
  }
  if(kind==='celebrate'){
   const n=calm?6:19;
   for(let j=0;j<n;j++){const a=2*Math.PI*j/n,r=k*(62+j%5*13);g.save();g.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.58);g.rotate(j*.25+k*5);rect(g,-2,-2,5,9,j%2?c:'#8ff8e6');g.restore()}
   print(g,text,Math.max(98,Math.min(702,x)),Math.max(51,y-22-k*9),'#fff4bd',19,'#0b1533');
   g.restore();continue
  }
  if((kind==="shot"&&cinemaProjectile(g,o,k))||artNewFx(g,o,k)){g.restore();continue}
  if(kind==="ring"){
    for(let n=0;n<8;n++){let a=n*Math.PI/4,l=10+Math.sin(k*1.6)*35;rect(g,x+l*Math.cos(a),y+l*Math.sin(a),5,5,c)}
    oval(g,x,y,k*55,k*28,'#ffffff15',c)
  }
  if(kind==="shot"){
    const lv=Number(text)||1;
    if(lv>=5){stroke(g,[[x,y],[x2,y2]],2+lv/2,c+"44")}
    if(id===6){
     let pts=[[x,y]];
     for(let j=1;j<7;j++)pts.push([x+(x2-x)*j/7+Math.sin(j*2.73+o.age*88)*7,y+(y2-y)*j/7+Math.cos(j*2.73+o.age*81)*9]);
     pts.push([x2,y2]);stroke(g,pts,6,c);stroke(g,pts,2,'white')
    }else if(id===4||id===5){
     const pts=[[x,y],[(x+x2)/2,y-10],[(x+x2)/2,y2+6],[x2,y2]];
     stroke(g,pts,id===4?7:4,"#20304a");stroke(g,pts,id===4?4:2,c);rect(g,x2-4,y2-4,8,8,'#fff');
    }else{
     let r=Math.min(1,k*1.6);
     g.save();g.translate(x+(x2-x)*r,y+(y2-y)*r-36*Math.sin(r*Math.PI));
     g.rotate(id===1?r*3:Math.atan2(y2-y,x2-x));
     if(id===1){
      rect(g,-8,-11,16,22,"#122c54");rect(g,-6,-9,12,18,"#ffffee");
      for(let j=0;j<3;j++)rect(g,-4,-6+5*j,8,2,"#489ac4");
     }else if(id===3){
      oval(g,0,0,11,11,c,"#fff");oval(g,-3,-4,3,3,"#fff");
     }else {
      rect(g,-9,-5,18,10,"#102a47");rect(g,-7,-3,14,6,"white");rect(g,-7,-3,9,6,c);
      if(id===2){rect(g,7,-1,8,2,"#142239");rect(g,-11,-5,3,10,c)}
     }
     g.restore();
    }
    for(let j=0;j<4;j++)rect(g,x2+Math.cos(j*1.57)*k*19,y2+Math.sin(j*1.57)*k*19,5,5,c);
  }
  if(kind==="ult"){
   rect(g,0,0,800,544,c+'23');
   if(id===2){
     g.save();g.translate(394,Math.min(161,k*900-290));g.rotate(.4);
     rect(g,-25,-110,50,210,"#091033");rect(g,-21,-107,42,199,"white");rect(g,-21,-100,42,49,c);rect(g,-21,22,42,38,c);rect(g,-3,100,6,59,"#edf2ff");g.restore()
   }
   for(let j=0;j<32;j++){
     let a=(j*93)%794,b=(j*j*173+k*655)%564;
     if(id===1){rect(g,a,b,20,28,'#fff');for(let w=0;w<4;w++)rect(g,a+4,b+5+w*5,12,2,c)}
     else if(id===3)oval(g,a,b,14+5*Math.sin(j),13,c,'#fff');
     else if(id===6)stroke(g,[[a,b],[a-8,b+31],[a+2,b+28],[a-6,b+66]],4,'#fff');
     else{rect(g,a,b,7,19,'white');rect(g,a-6,b+6,19,7,c)}
   }
   oval(g,x,y,640*k,445*k,'#ffffff14',c);
   if(id<7)cinemaCard(g,id,k,calm);
   else print(g,text,400,280,"white",30,"#0d1537")
  }
  g.restore()
 }
}

const artGlyph=['✚','▤','◇','✿','⌁','✦','ϟ'];
const artTint=['#87eee4','#9f91ec','#72ffbb','#ff94ad','#ffcc88'];
const artProps=[
 [[266,78,'ADMIT'],[528,80,'TRIAJE'],[381,530,'FICHAS']],
 [[263,78,'CAMILLA 01'],[526,81,'CAMILLA 02'],[386,529,'OBSERVACIÓN']],
 [[267,78,'MEDICINA'],[525,81,'ENTRONQUE'],[387,529,'DIAGNÓSTICO']],
 [[265,78,'REANIMACIÓN'],[524,80,'MONITOREO'],[383,529,'SOPORTE CRÍTICO']],
 [[261,78,'TURNO D'],[525,81,'07:00'],[386,529,'SAN JUAN DE DIOS']]
];
const artLimit=(x,min,max)=>Math.max(min,Math.min(max,x));
function artGlow(g,x,y,r,inner,outer='#0000'){
 const v=g.createRadialGradient(x,y,0,x,y,r);
 v.addColorStop(0,inner);v.addColorStop(1,outer);
 return v;
}
function artFloor(g,mi){
 const [,,wall,glow]=maps[mi].paint;
 const tint=artTint[mi];
 const depth=g.createLinearGradient(0,0,800,544);
 depth.addColorStop(0,'#031a363b');depth.addColorStop(.55,'#0000');depth.addColorStop(1,'#070f33a1');
 rect(g,0,0,800,544,depth);
 for(let j=0;j<artProps[mi].length;j++){
  const [x,y,label]=artProps[mi][j];
  rect(g,x-55,y-11,110,20,'#0b1e38');rect(g,x-52,y-8,104,1,glow);
  print(g,label,x,y+3,'#dffcf4',10);
 }
 for(let j=0;j<=mi;j++){
  let x=317+j*40,y=110+(j%2)*368;
  if(y<150)y=84;
  rect(g,x-15,y,31,4,'#142a44');
  for(let k=0;k<4;k++)rect(g,x-14+7*k,y,3,4,k===j%4?tint:wall);
 }
 for(let x of [78,315,486,734]){
  const lens=g.createLinearGradient(x-18,8,x+32,26);
  lens.addColorStop(0,'#fff0');lens.addColorStop(.35,'#d9faff4c');lens.addColorStop(.54,'#bcefff05');lens.addColorStop(1,'#fff0');
  rect(g,x-28,13,53,39,lens);
 }
}
function artAtmosphere(g,now){
 const mi=S.map, shade=artTint[mi];
 g.save();
 for(const [x,y,r] of [[176,72,132],[622,73,118],[251,486,109],[546,492,107]]){
  g.globalAlpha=.2+.08*Math.sin(now*1.65+x);
  rect(g,x-r,y-r,2*r,2*r,artGlow(g,x,y,r,shade+'9b'));
 }
 g.globalAlpha=1;
 // Sparse drifting particles, deterministic and independent of gameplay randomness.
 for(let j=0;j<20;j++){
  const x=(j*127+now*(3+j%5))%800,y=92+(j*j*63+now*(2+j%3))%377;
  const a=.13+.18*(.5+.5*Math.sin(now*2+j*3));
  g.globalAlpha=a;
  rect(g,x,y,j%7?2:4,j%7?2:4,shade);
 }
 g.restore();
}
function artMountain(g,x,y,t,now){
 const lv=t.lv,d=docs[t.id],phase=now*.65+t.slot;
 const rx=26+lv*.8,ry=12+lv*.52;
 const metal=g.createLinearGradient(x-rx,y-ry,x+rx,y+ry);
 metal.addColorStop(0,'#112238');metal.addColorStop(.47,lv>=7?'#476077':'#244161');metal.addColorStop(1,'#0b182e');
 if(lv>=3){
  const radius=40+lv*2;g.save();g.globalAlpha=.3+lv*.033;
  rect(g,x-radius,y-radius,radius*2,radius*2,artGlow(g,x,y,radius,d.c));g.restore();
 }
 oval(g,x,y+3,rx,ry,metal,d.c);
 for(let n=0;n<lv;n++){
  const a=(Math.PI*1.23)+(n/(TOP-1))*Math.PI*1.54;
  let qx=x+rx*Math.cos(a),qy=y+ry*Math.sin(a)+4;
  oval(g,qx,qy,lv>=8?2.2:1.6,lv>=8?2.2:1.4,n===lv-1&&lv===TOP?'#fff4ae':d.c);
 }
 g.save();g.translate(x+29,y-16);
 rect(g,-10,4,20,10,'#0b1b32');rect(g,-8,-10,16,16,'#264258');rect(g,-7,-9,14,12,'#09172d');
 print(g,artGlyph[t.id],0,1,d.c,13);
 if(lv>=4){rect(g,-9,2,18,1,d.c);rect(g,-8,14,4,4,'#accfdf');rect(g,4,14,4,4,'#accfdf')}
 if(lv>=6){rect(g,5,-18,2,8,d.c);oval(g,6,-19,2,2,(Math.sin(phase*6)>0?'#fff6c8':d.c))}
 if(lv>=8){rect(g,-12,-11,2,17,d.c);rect(g,10,-11,2,17,d.c)}
 if(lv===TOP){g.setLineDash([3,4]);g.lineDashOffset=-phase*10;oval(g,0,0,17,16,'#0000','#fff2b4');g.setLineDash([])}
 g.restore();
}
function artWheel(g,x,y,r,spin,c){
 oval(g,x,y,r,r,'#131b31','#b9e9ed');
 for(let q=0;q<3;q++){
  const a=q*Math.PI/3+spin;
  stroke(g,[[x-r*.77*Math.cos(a),y-r*.77*Math.sin(a)],[x+r*.77*Math.cos(a),y+r*.77*Math.sin(a)]],1,c);
 }
 oval(g,x,y,2,2,'#e6ffff');
}
function artPatient(g,p,w,h,now){
 const ready=artLimit(p.hp/p.max,0,1),kind=p.kind,c=color(kind);
 const moving=p.stun<=0&&S.freeze<=0, f=moving?p.d*.17+p.i*.77:0;
 const boss=p.type===3, wheels=p.type===2||boss, gurney=wheels&&(boss||p.alt===3);
 const n=kind+(p.alt===3?8:0);
 g.save();
 if(p.flash>.04){g.translate(Math.sin(now*122+p.i)*2.5,-1);g.globalAlpha=.75}
 if(wheels){
  const j=Math.sin(f*.7)*.8;
  if(gurney){
   g.drawImage(getSprite(n,true,0),-w*.25,-h*.81+j,w*.7,h*.65);
   const width=boss?66:47;
   rect(g,-width/2-2,-19,width+4,21,'#16344f');rect(g,-width/2,-19,width,14,c);rect(g,-width/2,-17,width,4,'#f3fcffad');
   rect(g,-width/2-2,-21,3,21,'#a2cfd3');rect(g,width/2-1,-20,3,20,'#cfeaeb');
   stroke(g,[[-width/2+4,1],[width/2-4,1]],3,'#8ad4d2');
   artWheel(g,-width*.34,5,boss?7:5,f,c);artWheel(g,width*.34,5,boss?7:5,f,c);
   if(boss){
    rect(g,-width/2,-h*.74,2,h*.46,'#b4d1dd');
    rect(g,-width/2-3,-h*.74,8,12,'#f0fbb6');
    rect(g,width/2-11,-12,8,8,'#0d2533');
    rect(g,width/2-10,-10,4,2,Math.sin(now*8)>0?c:'#fff');
   }
  }else{
   g.drawImage(getSprite(n,true,0),-w*.44,-h*.82+j,w*.9,h*.79);
   rect(g,-19,-21,3,19,'#8bcdd1');rect(g,-18,-9,33,5,'#79cddb');
   stroke(g,[[10,-7],[20,-2],[24,-1]],3,'#c2edf0');
   artWheel(g,-5,0,12,f,c);artWheel(g,17,2,6,f,c);
  }
 }else{
  const run=p.type===1, bob=Math.abs(Math.sin(f))*(run?4:2.4);
  const lean=run?.14:ready<.24?-.05:0;
  g.rotate(lean+.027*Math.sin(f));g.translate(0,-bob);
  const walkFrame=moving?(Math.cos(f)>.08?1:Math.cos(f)<-.08?2:0):0;
  g.drawImage(getSprite(n,true,walkFrame),-Math.floor(w/2),8-h,w,h);
  if(run&&moving){
   g.globalAlpha=.26;
   stroke(g,[[-w*.65,-h*.38],[-w*.85,-h*.37]],2,c);
   stroke(g,[[-w*.49,-h*.16],[-w*.7,-h*.15]],2,c);
  }
 }
 g.restore();
}
function artNun(g,now){
 const h=S.haunt;if(!h||!Number.isFinite(h.remaining)||h.remaining<=0)return;
 const k=artLimit(1-h.remaining/(h.duration||4),0,1);
 const m=Math.max(0,Math.min(3,h.mode|0));
 const v=Math.min(1,k*8,(1-k)*7);
 const where=[[670,237,1],[95,72,.63],[395,235,1.28],[65+k*670,255,1.03]];
 const [x,y,scale]=where[m];
 g.save();
 const tint=h.secret?'#4d0621':'#07091e';
 g.globalAlpha=v*(.14+.08*(.5+.5*Math.sin(now*16)));
 rect(g,0,0,800,544,tint);
 g.globalAlpha=v*(h.secret?.99:.8)*(.83+.17*Math.cos(now*8));
 g.translate(x+Math.sin(now*2.3+h.mode)*4,y+Math.sin(now*2.8)*5);
 g.scale(scale*(h.secret?1.24:1),scale*(h.secret?1.24:1));
 const gvo=artGlow(g,0,-25,87,h.secret?'#78223b88':'#4f578b80');
 rect(g,-90,-108,180,181,gvo);
 function shape(points,col){g.beginPath();points.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a,b));g.closePath();g.fillStyle=col;g.fill()}
 shape([[-48,51],[-29,-15],[-24,-53],[-12,-68],[11,-69],[25,-54],[30,-16],[48,53],[26,46],[12,52],[-12,45],[-34,52]],'#090a16');
 shape([[-29,32],[-16,-15],[18,-15],[32,42],[12,34],[0,43],[-14,35]],'#131726');
 oval(g,0,-39,17,25,'#bbc6cf','#070713');
 shape([[-16,-57],[16,-57],[15,-44],[12,-50],[-12,-50],[-15,-43]],'#dedbdf');
 shape([[-16,-34],[-9,-17],[0,-12],[9,-18],[16,-35],[11,-16],[0,-7],[-11,-16]],'#d4d6dc');
 oval(g,-7,-40,5,5,'#202437');oval(g,7,-40,5,5,'#202437');
 oval(g,-7,-40,1.65,1.5,'#fff5c9');oval(g,7,-40,1.65,1.5,'#fff5c9');
 oval(g,0,-26,3,4,'#302335');
 stroke(g,[[-10,-15],[0,4],[12,-14]],1,'#999da5');
 rect(g,-1,2,2,14,'#a0a4aa');rect(g,-5,7,10,2,'#a0a4aa');
 g.restore();
}
function artNewFx(g,o,k){
 const {x,y,c,id,x2,y2,text,kind}=o;
 if(kind==='critical'||kind==='number'){
  const crit=kind==='critical';
  if(crit){oval(g,x,y-12-k*38,32,15,'#25183aa3');print(g,'CRÍTICO',x,y-18-k*40,'#ffdf84',11,'#361b34')}
  print(g,text,x,y-k*38,crit?'#fff0a6':c,crit?24:18,'#081b36');return true;
 }
 if(kind==='discharge'){
  const direction=x2<0?-1:1;
  g.save();g.translate(x+direction*k*51,y-10-k*22);
  for(let j=0;j<6;j++){
   const a=6.283*j/6+k*3,r=6+k*23;
   oval(g,Math.cos(a)*r,Math.sin(a)*r,2.4,2.4,'#d4fff2');
  }
  if(k<.72)print(g,'ALTA',0,-13,'#adfede',14,'#173f41');
  oval(g,0,0,12+k*18,4+k*6,'#aafad53a','#87f2cf');
  g.restore();return true;
 }
 if(kind==='impact'){
  const lv=Number(text)||1, n=Math.min(13,5+lv),r=(14+2.5*lv)*k;
  if(lv>=4)oval(g,x,y,r+3,(r+3)*.63,c+'28',c);
  if(lv>=8&&k<.65)oval(g,x,y,Math.max(0,r*.48),Math.max(0,r*.3),'#fff4',c);
  for(let j=0;j<n;j++){
   const a=j*6.283/n+(id*.25),q=r*(.65+(j%3)*.2);
   const ax=x+Math.cos(a)*q,ay=y+Math.sin(a)*q*.71;
   if(id===6)stroke(g,[[ax-2,ay-4],[ax+2,ay],[ax-2,ay+3]],2,j%2?c:'#fff');
   else oval(g,ax,ay,2+(1-k)*(lv*.23),1+(1-k)*1.8,j%3?c:'#fff');
  }
  if(id===5&&k<.72)print(g,'✚',x,y+3,'#e8fff8',13);
  return true;
 }
 return false;
}

function drawFrame(now,dt=0){
 const g=ctx,m=maps[S.map],light=profile.quality==='baja';
 g.save();
 if(S.cameraKick>0&&!calm&&!light){const a=Math.min(3,S.cameraKick*4);g.translate(Math.sin(now*38)*a,Math.cos(now*27)*a*.46)}
 if(!rooms[S.map])rooms[S.map]=hdRoom(S.map);
 g.drawImage(rooms[S.map],0,0,800,544);
 if(!light)artAtmosphere(g,now);
 cinemaAmbience(g,now,S.map,S.level);
 livingHospital(g,now,S,calm||light);
 if(S.haunt?.mode===2){cinemaNun(g,now,S.haunt,calm);artNun(g,now)}
 // Illuminated entrance and clock
 for(let path of m.paths){
   const x=path[0][0]<0?0:800,y=path[0][1];
   g.fillStyle=Math.sin(now*5)>0?'#4eedff44':'#fff0';g.fillRect(x===0?0:x-29,y-21,29,42)
 }
 g.lineJoin='round';
 for(const t of S.towers){
  const lead=t.supportSlot==null?null:S.towers.find(d=>d.slot===t.supportSlot);
  if(!lead)continue;
  g.setLineDash([7,6]);g.lineDashOffset=-now*16;stroke(g,[[lead.x,lead.y],[t.x,t.y]],3,"#7afff0d6");g.setLineDash([])
 }
 const selected=S.towers.find(a=>a.slot===slotSel);
 if(selected){
  g.setLineDash([6,6]);oval(g,selected.x,selected.y,selected.range,selected.range,"#78ecff22","#ffffffaa");g.setLineDash([])
 }
 for(let j=0;j<m.slots.length;j++){
   const t=S.towers.find(a=>a.slot===j);let [x,y]=m.slots[j];
   const active=slotSel===j,cc=active?"#ffdf46":t?color(t.id):docSel>=0?"#53ffde":"#bcebf6";
   hdStand(g,x,y,t,cc,active,now,j);
   if(active||(!t&&docSel>=0)){g.setLineDash([6,5]);g.lineDashOffset=-now*14;oval(g,x,y,37,24,'#fff0',cc);g.setLineDash([])}
   if(!t)continue;
   artMountain(g,x,y,t,now);
   const d=docs[t.id],away=guardiaAway(t),pose={attack:Math.max((t.blink||0)*5,(t.windup||0)*5),
    celebrate:Math.min(1,t.celebrate||0),fatigue:S.phase==='prep'?.30:0};
   if(!away)livingDoctor(g,t,now,calm,pose);
   if(t.joseCup>0&&!away)joseMug(g,x+25,y-23,.61,now,calm);
   if(!away&&t.talking>0&&profile.quality!=='baja'){
    hdBox(g,x+15,y-54,20,13,5,'#203957',d.c);print(g,'···',x+25,y-46,'#e4fcff',12);
   }
   if(away){
    const e=S.guardia.away;
    print(g,Math.ceil(Math.max(0,e.start+e.duration-S.guardia.clock))+' s',x,y-16,'#ffecad',13,'#192f44');
   }
   rect(g,x-17,y+11,34,17,'#102140');rect(g,x-15,y+11,30,2,d.c);print(g,(t.lv>=6?'★':'N')+t.lv,x,y+25,t.lv===TOP?'#ffdb39':'#fff',14);
   if(t.path>=0){
    const c=t.path===0?'#9affe5':'#ffdf93';
    hdBox(g,x+17,y+10,16,18,4,t.path===0?'#10433c':'#4b331e',c,1.4);
    print(g,t.path===0?'A':'B',x+25,y+24,c,12,'#172130');
   }
   if(t.lv>=6&&t.reload<=0)print(g,"★",x+22,y-46,"#ffdb39",20,"#493019");
   if(t.lv<TOP&&S.cash>=costUp(t))print(g,"+",x+(t.lv>=6?-23:22),y-45,"#ffef6b",20,"#162042");
 }
 drawAreaSkills(g,now,calm);
 for(let p of [...S.enemies].sort((a,b)=>a.y-b.y)){
   const x=Math.round(p.x),y=Math.round(p.y),c=color(p.kind),boss=p.type===3;
   const h=boss?78:p.type===2?57:47,w=Math.floor(h*.8125);
   oval(g,x,y+5,w/2,7,'#13224266');
   g.save();g.translate(x,y);if(p.dir<0)g.scale(-1,1);
   if(p.nunBoss){
    const shift=calm?0:Math.sin(now*4)*5;
    g.translate(0,-10+shift);g.globalAlpha=.88;
    g.beginPath();g.moveTo(-35,8);g.quadraticCurveTo(-21,-18,-20,-46);g.bezierCurveTo(-12,-79,13,-79,22,-47);g.quadraticCurveTo(22,-18,38,8);g.closePath();g.fillStyle='#1c173c';g.fill();g.strokeStyle='#9c8bde';g.lineWidth=2;g.stroke();
    oval(g,0,-49,14,20,'#c4c2d8','#4a4068');oval(g,-5,-50,2.4,2.4,'#151326');oval(g,5,-50,2.4,2.4,'#151326');oval(g,0,-39,2.5,3.5,'#33264a');
   }else if(!p.wardBoss||!wardBossArt(g,p,w,h,now,calm))livingPatient(g,p,w,h,now,calm);
   g.restore();
   drawCrowdBadge(g,p,now,calm);
   if(p.confused>0)print(g,'↶',x+18,y-h+12,'#b5fff1',23,'#174f66');
   if(p.slow||p.stun||S.freeze)oval(g,x,y-h*.3,w*.58,h*.56,'#54eaff49','#b8fffd');
   if(p.mark>0)print(g,'✚',x+w*.48,y-h*.62,'#fcfcf1',15,"#2157ac");
   const bar=boss?64:42;
   rect(g,x-bar/2-2,y-h-4,bar+4,10,'#091d3b');rect(g,x-bar/2,y-h-2,Math.max(1,Math.floor(bar*p.hp/p.max)),6,p.hp/p.max<.2?"#ff797d":c);
   if(boss)print(g,'★',x,y-h-8,'#ffdf47',20,"#182549");
   else {
    const role=patientRole(p),tag=patientCards[role];
    if(tag&&role!=='crowd'&&(role!=='shield'||p.shield)){
     const name=role==='magapa'?'Magapa':role==='ndm'?'NDM':tag.tag;
     const ww=name.length>1?55:18,bx=Math.min(791-ww/2,Math.max(7+ww/2,x));
     hdBox(g,bx-ww/2,y-h-23,ww,17,5,'#172943ec',tag.color,1.1);
     print(g,name,bx,y-h-10,tag.color,name.length>1?11:15,'#172130');
    }
   }
 }
 guardiaDraw(g,now,calm);
 if(S.jose)drawJose(g,S.jose,now,calm);
 if(S.jefferson)drawJefferson(g,S.jefferson,now,calm);
 if(S.ra)drawRA(g,S.ra,now,calm);
 if(S.mariana)drawMariana(g,S.mariana,now,calm);
 drawFX(dt,now);
 if(S.haunt&&S.haunt.mode!==2){cinemaNun(g,now,S.haunt,calm);artNun(g,now)}
 comicGuardia(g,now,S,calm);
 g.restore();
}

// Distinct silhouettes for each of the seven specializations and both routes.
function drawRouteShot(g,o,k){
 const a=o.text==='0',c=o.c,x=o.x2,y=o.y2,dx=o.x2-o.x,dy=o.y2-o.y;
 const p=Math.min(1,k*1.85),glow=a?'#458e8444':'#b8592c44';
 const X=o.x+dx*p,Y=o.y+dy*p-12*Math.sin(p*Math.PI);
 if(a){
  // Wide routes fan out from the target instead of drawing a narrow beam.
  const s=13+k*28,yOff=s*.45;
  g.globalAlpha*=.82;
  for(let j=-1;j<=1;j++){
   if(!j)continue;
   stroke(g,[[X,Y],[X+j*s*.55,Y-yOff*.34],[X+j*s,Y-yOff]],1.8,c);
   if(k>.20)routeMotif(g,o.id,true,X+j*s,Y-yOff,10+k*4,c,glow);
  }
 }else if(o.id===5||o.id===2){
  // The B mist/glucose swap is wider, not a needle projectile.
  g.setLineDash([5,4]);oval(g,x,y,12+p*37,6+p*18,glow,c);g.setLineDash([]);
 }else{
  const arc=Math.sin(p*Math.PI)*13;
  stroke(g,[[o.x,o.y],[o.x+dx*p*.5,o.y+dy*p*.5-arc],[X,Y]],2.9,c);
  if(o.id===0||o.id===6)stroke(g,[[o.x,o.y+4],[o.x+dx*p*.52,o.y+dy*p*.52+arc],[X,Y+5]],1.6,'#fff3c4');
 }
 routeMotif(g,o.id,a,X,Y,a?16:19,c,glow);
}
function routeMotif(g,id,a,x,y,s,c,glow){
 g.save();g.translate(x,y);g.scale(s/17,s/17);
 g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.lineWidth=2.5;
 const line=pts=>stroke(g,pts,2.2,c);
 const cross=(w=5)=>{line([[-w,0],[w,0]]);line([[0,-w],[0,w]])};
 if(id===0){
  if(a){for(const [xx,yy] of [[0,-8],[-8,5],[8,5]])oval(g,xx,yy,3.5,3.5,glow,c)}
  else{for(const yy of [-4,5]){hdBox(g,-9,yy-2.5,17,5,2,glow,c);line([[-2,yy-2],[-2,yy+2]])}}
 }else if(id===1){
  if(a){for(const xx of [-7,0,7]){hdBox(g,xx-3,-6,6,12,1,glow,c);line([[xx-1,-1],[xx+1,-1]])}}
  else{g.beginPath();g.arc(0,0,8,0,Math.PI*2);g.stroke();cross(11)}
 }else if(id===2){
  if(a){hdBox(g,-7,-8,14,15,3,glow,c);line([[-4,1],[-1,1],[1,-4],[3,3],[5,3]])}
  else {g.rotate(-.5);hdBox(g,-8,-3,14,6,2,glow,c);line([[-10,-5],[-10,5]]);line([[6,0],[11,0]]);}
 }else if(id===3){
  if(a){g.beginPath();g.moveTo(-10,0);g.quadraticCurveTo(0,-18,10,0);g.quadraticCurveTo(5,-4,0,0);g.quadraticCurveTo(-5,-4,-10,0);g.fillStyle=glow;g.fill();g.stroke();line([[0,0],[0,8],[5,8]])}
  else{line([[0,-9],[8,-5],[7,4],[0,10],[-7,4],[-8,-5],[0,-9]]);cross(3)}
 }else if(id===4){
  if(a){line([[-9,3],[-4,0],[1,2],[6,-4],[9,-6]]);oval(g,9,-6,3,3,glow,c)}
  else{for(const xx of [-7,1,8])oval(g,xx,xx===1?-3:3,5,3.8,glow,c)}
 }else if(id===5){
  if(a){line([[-8,-3],[6,-3],[6,4],[11,4]]);cross(3)}
  else{g.beginPath();g.arc(0,0,7,-1,3.7);g.stroke();line([[-8,-1],[-8,-6],[-3,-6]])}
 }else {
  if(a){line([[-10,6],[-4,-5],[0,1],[6,-8],[10,1]]);oval(g,-10,6,2,2,glow,c);oval(g,10,1,2,2,glow,c)}
  else{line([[-2,-10],[-8,2],[0,2],[-3,11],[10,-3],[2,-3],[5,-10]])}
 }
 g.restore();
}
