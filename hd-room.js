"use strict";
// Draw the same maps as a smooth orthographic cutaway; path and slot coordinates stay unchanged.
function hdBox(g,x,y,w,h,r,fill,edge='',lw=1){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=lw;g.stroke()}
}
function hdBlend(g,x,y,X,Y,stops){
 const a=g.createLinearGradient(x,y,X,Y);stops.forEach(([f,c])=>a.addColorStop(f,c));return a;
}
function hdRoom(mi){
 const cv=CV(1600,1088),g=cv.getContext('2d'),m=maps[mi], [,,wall,c]=m.paint;
 g.scale(2,2);
 rect(g,0,0,800,544,hdBlend(g,0,20,720,544,[[0,'#243952'],[.55,'#1a2c41'],[1,'#101d32']]));
 // Large unbroken tiles, each with soft enamel reflections instead of per-pixel bevels.
 for(let y=64;y<534;y+=57)for(let x=-38+(y%2?20:0);x<800;x+=76){
   const w=x+72,h=y+54;
   g.fillStyle=hdBlend(g,x,y,w,h,[[0,(x+y)%3===0?'#ffffff14':'#ffffff0b'],[1,'#08122520']]);
   g.fillRect(x+1,y+1,74,55);
   g.fillStyle='#07112343';g.fillRect(x,y,76,1);g.fillRect(x,y,1,57);
 }
 g.lineJoin='round';g.lineCap='round';
 for(const p of m.paths){
  stroke(g,p,72,'#03091659');stroke(g,p,66,'#172840');stroke(g,p,61,c+'99');
  stroke(g,p,56,hdBlend(g,0,82,80,448,[[0,'#87abb9'],[.49,'#698d9e'],[1,'#88b3b9']]));
  stroke(g,p,46,'#e5fcff10');
 }
 for(const t of trails[mi])for(const r of t.r){
   for(let i=33;i<r.d-20;i+=32){
    const x=r.x+i*r.dx,y=r.y+i*r.dy;
    g.save();g.translate(x,y);g.rotate(Math.atan2(r.dy,r.dx));
    stroke(g,[[0,-24],[0,24]],.65,'#243f598c');if(i%3===1)stroke(g,[[-5,-7],[3,0],[-5,7]],2.2,'#e1ffef97');g.restore();
   }
 }
 rect(g,0,0,800,78,hdBlend(g,0,0,0,78,[[0,'#17283c'],[.72,wall],[1,'#0c1f35']]));
 rect(g,0,66,800,2,c+'99');rect(g,0,74,800,7,'#070c2384');
 for(const x of [22,682]){
   hdBox(g,x,10,96,47,7,'#152e4d','#8aadc4',1.5);
   const sky=hdBlend(g,x,12,x+89,59,[[0,'#0a2d51'],[.52,'#387a9c'],[1,'#182547']]);
   hdBox(g,x+4,15,88,36,4,sky);
   for(let i=0;i<12;i++){
    const l=7+(i*7)%20;rect(g,x+6+i*7.1,49-l,6.8,l,'#0f213d');
    if(i%3)rect(g,x+8+i*7.1,51-l,1.4,1.4,'#ffdf8b');
   }
   stroke(g,[[x+46,14],[x+46,52]],1.4,'#87b4ce');
 }
 for(const x of [140,580]){
   hdBox(g,x,11,79,57,8,'#9ab5c6','#12263d',2);
   for(const j of [0,1]){
    const a=x+4+j*36;
    hdBox(g,a,15,34,42,4,hdBlend(g,a,15,a+27,57,[[0,'#a1d9e2'],[.35,'#41819d'],[1,'#284366']]));
    stroke(g,[[a+6,26],[a+26,20]],1.3,'#e0f1f8a5');
    stroke(g,[[a+7,51],[a+15,51]],2.1,'#d3e4ec');
   }
 }
 hdBox(g,252,10,296,49,11,'#0c1c35','#7daebda1',1.8);
 hdBox(g,267,21,26,26,7,'#b93a5a');stroke(g,[[280,26],[280,42]],3,'#fff7ef');stroke(g,[[272,34],[288,34]],3,'#fff7ef');
 g.fillStyle='#edfcff';g.textAlign='left';g.font='800 21px "Guard",sans-serif';g.fillText(m.sign,307,42);
 for(const p of m.paths)for(const n of [0,p.length-1]){
   const x=p[n][0]<0?2:764,y=p[n][1],edge=n? '#8ae4be':'#8bdffa';
   hdBox(g,x,y-23,34,46,9,n?'#134b4d':'#16456a',edge,1.4);
   if(n){stroke(g,[[x+17,y-7],[x+17,y+7]],2.5,'#f1fff4');stroke(g,[[x+10,y],[x+24,y]],2.5,'#f1fff4')}
   else stroke(g,[[x+12,y-7],[x+20,y],[x+12,y+7]],2.6,'#edfeff');
 }
 for(const x of [42,128,605,693]){
  const shade=hdBlend(g,x,478,x+55,536,[[0,'#d4edf5'],[.40,'#9bb4c9'],[1,'#50698c']]);
  oval(g,x+29,523,40,11,'#050d2580');
  hdBox(g,x-4,479,69,47,10,shade,'#13223d',2);
  hdBox(g,x+1,483,21,29,7,'#eef3f2');
  hdBox(g,x+23,483,36,37,8,hdBlend(g,x,485,x+58,522,[[0,c],[1,'#2e6183']]));
  stroke(g,[[x+28,489],[x+28,512]],.8,'#edf4ffb0');
 }
 for(const x of [246,480]){
  hdBox(g,x-13,504,102,40,8,'#2c455e','#718ea8');
  hdBox(g,x,468,62,37,7,'#131f33','#9db4c1',2);
  hdBox(g,x+5,472,52,28,5,'#061e2e');
  stroke(g,[[x+7,487],[x+18,487],[x+25,479],[x+30,494],[x+36,485],[x+49,487],[x+55,487]],1.9,c);
 }
 return cv;
}
function hdStand(g,x,y,t,color,active,now,j){
 const grad=hdBlend(g,x-22,y-27,x+23,y+20,[[0,'#54738a'],[.32,'#29455c'],[1,'#142439']]);
 oval(g,x,y+12,35,18,'#0309148a');
 oval(g,x,y+6,32,20,'#122033','#0f1827');
 oval(g,x,y+1,31,18,grad,color+'be');
 oval(g,x,y,25,13,'#8dabb222');
 if(!t){
  const k=active?0:Math.sin(now*2+j)*1.2;
  hdBox(g,x-13,y-15+k,26,25,8,'#294a62',color+'aa',1.25);
  stroke(g,[[x-5,y-2+k],[x+5,y-2+k]],2.3,color);stroke(g,[[x,y-7+k],[x,y+3+k]],2.3,color);
 }
}
