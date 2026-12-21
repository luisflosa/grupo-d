"use strict";

// Decorative overlays only: deterministic, bounded, no interaction or game RNG.
const gdSeqWidth=800,gdSeqHeight=544,gdSeqCache=new Map();
const gdSeqThemes=[
 {light:'#76fff1',fog:'#35888e',rgb:'112,239,238',ceiling:[174,629],notice:'CENTRAL'},
 {light:'#cfb6ff',fog:'#4f43a2',rgb:'191,172,250',ceiling:[164,620],notice:'OBSERVACIÓN'},
 {light:'#a4ffd0',fog:'#247966',rgb:'125,240,174',ceiling:[240,551],notice:'PASILLO'},
 {light:'#ffad9b',fog:'#974f71',rgb:'243,140,153',ceiling:[122,401],notice:'SHOCK'},
 {light:'#ffc880',fog:'#b26255',rgb:'254,187,103',ceiling:[271,536],notice:'GRUPO D'}
];
function gdSeqGradient(g,x,y,rad,rgb,alpha){
 const gradient=g.createRadialGradient(x,y,0,x,y,rad);
 gradient.addColorStop(0,'rgba('+rgb+','+alpha+')');
 gradient.addColorStop(.45,'rgba('+rgb+','+(alpha*.55)+')');
 gradient.addColorStop(1,'rgba('+rgb+',0)');
 return gradient;
}
function gdSeqPath(g,points){
 g.beginPath();
 for(let i=0;i<points.length;i++)g[i?'lineTo':'moveTo'](points[i][0],points[i][1]);
 g.closePath();
}
function gdSeqStatic(map,tier){
 const key=map+':'+tier;
 if(gdSeqCache.has(key))return gdSeqCache.get(key);
 const canvas=document.createElement('canvas');canvas.width=gdSeqWidth;canvas.height=gdSeqHeight;
 const g=canvas.getContext('2d'),t=gdSeqThemes[map];
 const rim=g.createRadialGradient(397,272,187,397,272,506);
 rim.addColorStop(0,'#04112200');rim.addColorStop(.7,'#03102118');rim.addColorStop(1,'#02081e9c');
 g.fillStyle=rim;g.fillRect(0,0,800,544);
 // Narrow reflections emphasize the existing upper windows and steel door frames.
 for(const x of [22,683]){
  const glass=g.createLinearGradient(x,12,x+87,52);
  glass.addColorStop(0,'#070e3866');glass.addColorStop(.61,'#0000');glass.addColorStop(.72,'#ceffff41');glass.addColorStop(.82,'#0000');
  g.fillStyle=glass;g.fillRect(x,13,91,42);
  g.strokeStyle='#b7dcf74a';g.lineWidth=1;
  g.beginPath();g.moveTo(x+2,54);g.lineTo(x+84,54);g.stroke();
 }
 for(const x of t.ceiling){
  g.fillStyle='#0c1436a4';g.fillRect(x-31,68,62,6);
  g.fillStyle=t.light;g.globalAlpha=.75;g.fillRect(x-25,70,50,2);g.globalAlpha=1;
  const cone=g.createLinearGradient(x,72,x,190+tier*13);
  cone.addColorStop(0,'rgba('+t.rgb+',.19)');cone.addColorStop(.55,'rgba('+t.rgb+',.07)');cone.addColorStop(1,'rgba('+t.rgb+',0)');
  g.fillStyle=cone;gdSeqPath(g,[[x-24,73],[x+24,73],[x+70+tier*9,191],[x-67-tier*9,191]]);g.fill();
 }
 // Late-guardia lettering stays inside the bottom scenery, out of slots and routes.
 if(tier>0){
  g.font='700 9px sans-serif';g.textAlign='center';
  g.fillStyle='#cae4faa0';g.fillText('HSJD  //  '+t.notice,400,542);
 }
 gdSeqCache.set(key,canvas);
 return canvas;
}
function cinemaAmbience(g,time,map,level){
 const m=Number.isInteger(map)&&gdSeqThemes[map]?map:0;
 const tier=Math.max(0,Math.min(2,Math.floor((Number(level)||0)/8)));
 const t=gdSeqThemes[m];
 g.save();g.drawImage(gdSeqStatic(m,tier),0,0);
 // The only animated geometry is twelve short rain streaks inside each pane and two compact pools.
 g.lineWidth=1;g.lineCap='round';g.strokeStyle='rgba('+t.rgb+',.24)';
 for(const start of [24,684]){
  g.save();g.beginPath();g.rect(start,14,88,39);g.clip();g.beginPath();
  for(let j=0;j<12;j++){
   const x=start+((j*79+Math.floor(time*7))%90),y=11+((j*19+time*(20+j%4)*1.2)%48);
   g.moveTo(x,y);g.lineTo(x-3,y+7+(j%4)*2);
  }
  g.stroke();g.restore();
 }
 for(const [i,x] of t.ceiling.entries()){
  const y=94+Math.sin(time*1.1+i)*4, r=47+tier*9;
  g.globalAlpha=.72+.16*Math.sin(time*.8+i*2.4);
  g.fillStyle=gdSeqGradient(g,x,y,r,t.rgb,.26);
  g.fillRect(x-r,y-r,r*2,r*2);
 }
 g.restore();
}
function gdSeqFigure(g,x,y,size){
 g.save();g.translate(x,y);g.scale(size,size);
 g.fillStyle='#080d1e';
 gdSeqPath(g,[[-29,24],[-16,-9],[-15,-32],[-7,-43],[7,-43],[15,-32],[16,-9],[29,24],[11,19],[-4,27],[-18,20]]);g.fill();
 g.fillStyle='#b1c0c1';gdSeqPath(g,[[-9,-33],[9,-33],[7,-17],[0,-12],[-7,-17]]);g.fill();
 g.fillStyle='#353243';g.fillRect(-7,-29,14,3);g.restore();
}
function cinemaNun(g,time,h,reduced){
 if(!h||!Number.isFinite(h.remaining)||h.remaining<=0)return;
 const frame=Math.max(0,Math.min(1,1-h.remaining/(h.duration||4)));
 const fade=Math.min(1,frame*5,(1-frame)*5),mode=Math.max(0,Math.min(3,h.mode|0));
 const targets=[[670,237],[95,72],[395,235],[65+frame*670,255]];
 const [x,y]=targets[mode];
 g.save();
 // Soft, localized vignette pulse; there are no full-screen flashes, even on secret rounds.
 let rgb=h.secret?'101,26,66':'34,40,86';
 const radius=h.secret?184:120;
 g.globalAlpha=fade;
 g.fillStyle=gdSeqGradient(g,x,y-22,radius,rgb,h.secret?.51:.42);
 g.fillRect(x-radius,y-22-radius,radius*2,radius*2);
 if(!reduced){
  // Different film beats for corridor, observation window, rear wall, and crossing.
  if(mode===1){
   g.save();g.beginPath();g.rect(20,13,96,42);g.clip();g.globalAlpha=fade*.54;
   gdSeqFigure(g,60+frame*44,39,.48);g.restore();
   g.strokeStyle='#cce6f14d';g.lineWidth=1;g.strokeRect(22,16,90,38);
  }else if(mode===2){
   g.globalAlpha=fade*.31;
   gdSeqFigure(g,x-60-frame*44,y+27,1.04);
   gdSeqFigure(g,x+83+frame*24,y+38,.62);
  }else{
   const trail=mode===3?3:2;
   for(let j=1;j<=trail;j++){
    const dx=mode===3?-1:1;
    g.globalAlpha=fade*(.28-j*.047);
    gdSeqFigure(g,x+dx*j*(19+frame*12),y+10*j,.9-j*.11);
   }
  }
  g.globalAlpha=fade*.55;
  for(let j=0;j<(h.secret?18:10);j++){
   const a=j*2.4+time*.11,r=21+j*5+frame*24;
   const ax=x+Math.cos(a)*r,ay=y-35+Math.sin(a)*r*.72;
   g.fillStyle=(j%3===0?'#d1e2eb':'#6777b6');g.fillRect(ax,ay,1+j%3,1+j%2);
  }
 }
 g.restore();
}

