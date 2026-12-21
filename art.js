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
 let k=[n,p,pose,rank].join(':');if(!SCache.has(k))SCache.set(k,sprite(n,p,pose,rank));return SCache.get(k)
}
const avatars=docs.map((d,i)=>{
 const a=CV(80,72),g=a.getContext('2d');g.imageSmoothingEnabled=false;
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
 return cv
}
const gameCanvas=get("court"),ctx=gameCanvas.getContext("2d"),rooms=[],fx=[];
ctx.imageSmoothingEnabled=false;
function effects(kind,x,y,c,text="",x2=0,y2=0,id=0,dur=.65){
 fx.push({kind,x,y,c,text,x2,y2,id,dur,age:0});
 if(fx.length>145)fx.shift()
}
function drawFX(dt,now){
 const g=ctx;
 for(let i=fx.length-1;i>=0;i--){
  let o=fx[i];o.age+=dt;
  if(o.age>=o.dur){fx.splice(i,1);continue}
  let {x,y,x2,y2,c,kind,id,text}=o,k=o.age/o.dur;
  g.save();g.globalAlpha=Math.min(1,2-k*2);
  if(kind==="number")print(g,text,x,y-k*36,c,18,"#081b36");
  if(kind==="ring"){
    for(let n=0;n<8;n++){let a=n*Math.PI/4,l=10+Math.sin(k*1.6)*35;rect(g,x+l*Math.cos(a),y+l*Math.sin(a),5,5,c)}
    oval(g,x,y,k*55,k*28,'#ffffff15',c)
  }
  if(kind==="shot"){
    if(id===6){
     let pts=[[x,y]];
     for(let j=1;j<7;j++)pts.push([x+(x2-x)*j/7+Math.random()*12-6,y+(y2-y)*j/7+Math.random()*18-9]);
     pts.push([x2,y2]);stroke(g,pts,6,c);stroke(g,pts,2,'white')
    }else if(id===4||id===5){
     const pts=[[x,y],[(x+x2)/2,y-10],[(x+x2)/2,y2+6],[x2,y2]];
     stroke(g,pts,id===4?7:4,"#20304a");stroke(g,pts,id===4?4:2,c);rect(g,x2-4,y2-4,8,8,'#fff');
    }else{
     let r=Math.min(1,k*1.6);
     g.translate(x+(x2-x)*r,y+(y2-y)*r-36*Math.sin(r*Math.PI));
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
    }
    for(let j=0;j<4;j++)rect(g,x2+Math.cos(j*1.57)*k*19,y2+Math.sin(j*1.57)*k*19,5,5,c);
  }
  if(kind==="ult"){
   rect(g,0,0,800,544,c+'45');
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
   print(g,text,400,280,"white",30,"#0d1537")
  }
  g.restore()
 }
}
function drawFrame(now,dt=0){
 const g=ctx,m=maps[S.map];
 if(!rooms[S.map])rooms[S.map]=roomArt(S.map);
 g.drawImage(rooms[S.map],0,0);
 // Illuminated entrance and clock
 for(let path of m.paths){
   const x=path[0][0]<0?0:800,y=path[0][1];
   g.fillStyle=Math.sin(now*5)>0?'#4eedff44':'#fff0';g.fillRect(x===0?0:x-29,y-21,29,42)
 }
 g.lineJoin='round';
 const lead=S.towers.find(t=>t.id===5);
 if(lead)for(const t of S.towers.filter(t=>t.support)){
  g.setLineDash([7,6]);g.lineDashOffset=-now*16;stroke(g,[[lead.x,lead.y],[t.x,t.y]],3,"#7afff0d6");g.setLineDash([])
 }
 const selected=S.towers.find(a=>a.slot===slotSel);
 if(selected){
  g.setLineDash([6,6]);oval(g,selected.x,selected.y,selected.range,selected.range,"#78ecff22","#ffffffaa");g.setLineDash([])
 }
 const show=S.towers.length<docs.length;
 for(let j=0;j<m.slots.length;j++){
   const t=S.towers.find(a=>a.slot===j);let [x,y]=m.slots[j];
   const active=slotSel===j,cc=active?"#ffdf46":t?color(t.id):docSel>=0?"#53ffde":"#bcebf6";
   if(!t&&!show)continue;
   oval(g,x,y+12,34,18,"#0c244576");oval(g,x,y+6,31,19,"#183155","#133456");oval(g,x,y,31,19,cc,"#162e52");oval(g,x,y,26,15,active?'#ba7635':t?'#294d68':'#3b6886');
   if(active||(!t&&docSel>=0)){g.setLineDash([7,5]);g.lineDashOffset=-now*20;oval(g,x,y,38,25,'#fff2',cc);g.setLineDash([])}
   if(!t){
    y-=Math.round(Math.sin(now*3+j)*2);
    rect(g,x-5,y-15,10,28,'#16274f');rect(g,x-14,y-6,28,10,'#16274f');rect(g,x-4,y-15,8,25,cc);rect(g,x-13,y-7,26,8,cc);continue;
   }
   const d=docs[t.id],pose=t.blink>0?3:0,bob=Math.round(Math.sin(now*3+j)*1.5);
   if(t.lv>=5)for(let q=0;q<5;q++){let phase=(now*.35+q/5)%1;rect(g,x+Math.sin(q*14+phase)*30,y-4-phase*66,4,5,t.lv>=6?'#ffdb57':d.c)}
   if(d.dual){g.drawImage(getSprite(4,false,pose,t.lv),x-38,y-52+bob,48,59);g.drawImage(getSprite(6,false,pose,t.lv),x-10,y-50-bob,48,59)}
   else g.drawImage(getSprite(d.sprite,false,pose,t.lv),x-26,y-57+bob,52,64);
   rect(g,x-17,y+11,34,17,'#102140');rect(g,x-15,y+11,30,2,d.c);print(g,(t.lv>=6?'★':'N')+t.lv,x,y+25,t.lv===TOP?'#ffdb39':'#fff',14);
   if(t.lv>=6&&t.reload<=0)print(g,"★",x+22,y-46,"#ffdb39",20,"#493019");
   if(t.lv<TOP&&S.cash>=costUp(t))print(g,"+",x+(t.lv>=6?-23:22),y-45,"#ffef6b",20,"#162042");
 }
 for(let p of [...S.enemies].sort((a,b)=>a.y-b.y)){
   const x=Math.round(p.x),y=Math.round(p.y),c=color(p.kind),boss=p.type===3;
   const h=boss?78:p.type===2?57:47,w=Math.floor(h*.8125);
   oval(g,x,y+5,w/2,7,'#13224266');
   g.save();g.translate(x,y);if(p.dir<0)g.scale(-1,1);
   if(p.flash>.04)g.globalAlpha=.72;
   g.drawImage(getSprite(p.kind+(p.alt===3?8:0),true,(Math.floor(p.d/9)%2)+1),-Math.floor(w/2),8-h,w,h);g.restore();
   if(p.slow||p.stun||S.freeze)oval(g,x,y-h*.3,w*.58,h*.56,'#54eaff49','#b8fffd');
   if(p.mark>0)print(g,'✚',x+w*.48,y-h*.62,'#fcfcf1',15,"#2157ac");
   const bar=boss?64:42;
   rect(g,x-bar/2-2,y-h-4,bar+4,10,'#091d3b');rect(g,x-bar/2,y-h-2,Math.max(1,Math.floor(bar*p.hp/p.max)),6,c);
   if(boss||p.shield)print(g,boss?'★':'?',x,y-h-8,'#ffdf47',20,"#182549");
 }
 drawFX(dt,now)
}
