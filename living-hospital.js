"use strict";
// Ambient hospital layer and a jointed HD character compositor. No writes to game state.
const lhStatic = new Map(), lhGradients = new WeakMap();
const lhTau = Math.PI * 2;
const lhClamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lhSmooth = x => { x = lhClamp(x); return x * x * (3 - 2 * x); };
const lhFract = x => x - Math.floor(x);
const lhId = v => typeof v === 'string' ? v.toLowerCase() : '';
function lhBox(g,x,y,w,h,r,fill,edge,width=1) {
 g.beginPath(); g.roundRect(x,y,w,h,Math.min(r,w/2,h/2)); g.fillStyle=fill;g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke();}
}
function lhLine(g,pts,c,w=1) {
 g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.lineJoin='round';g.lineCap='round';
 g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function lhOval(g,x,y,w,h,c) {
 g.beginPath();g.ellipse(x,y,w,h,0,0,lhTau);g.fillStyle=c;g.fill();
}
function lhText(g,s,x,y,size,c,align='left') {
 g.font='750 '+size+'px Guard, system-ui, sans-serif';g.textAlign=align;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y);
}
function lhGlint(g,x,y,r,c) {
 lhLine(g,[[x-r,y],[x+r,y]],c,.8);lhLine(g,[[x,y-r],[x,y+r]],c,.8);
}
function lhCreate(w,h) {
 const b=document.createElement('canvas');b.width=w;b.height=h;return b;
}
function lhRoomBits(g,m) {
 // Miniature physical staging occupies the strip below the patient path.
 lhBox(g,14,475,772,58,12,'#0d192a','#57798a');
 lhBox(g,15,475,770,2,1,'#b5dfd76a');
 for(let x=22;x<781;x+=24)lhLine(g,[[x,530],[x+7,524]],'#7193a24a',1.1);
 const bays=[[24,124,'INGRESO'],[156,118,'ESPERA'],[282,105,'CAFÉ'],[397,102,'ASCENSOR'],[510,139,'ESTACIÓN D'],[658,117,'FARMACIA']];
 for(const [x,w,n] of bays){
   lhBox(g,x,480,w,38,5,'#182b41','#58788a');
   lhBox(g,x+2,482,w-4,33,4,'#20384d');
   lhBox(g,x+6,479,w-12,13,3,'#101d31','#8cc0ce60',.7);
   lhText(g,n,x+w/2,489,7.6,'#e0f7ed','center');
 }
 // Waiting bench, staggered cushions, magazine rack and coffee cart.
 lhBox(g,164,503,74,10,3,'#416b8b','#668f9d');
 for(let j=0;j<3;j++)lhBox(g,167+j*23,499,20,9,3,j===1?'#2d7f82':'#376f81','#a2c9c770',.6);
 lhLine(g,[[169,513],[168,517]],'#a1bcc6',2);lhLine(g,[[231,513],[232,517]],'#a1bcc6',2);
 for(const [x,coat,face] of [[181,'#847eb3','#e6ac83'],[218,'#c58578','#ce906e']]){
   lhOval(g,x,498,3.2,3.7,face);lhLine(g,[[x-2,495],[x+1,494],[x+3,496]],'#39404e',1.4);
   lhBox(g,x-3.7,501,7.4,6,1.7,coat,'#18344a',.75);
   lhLine(g,[[x-2,507],[x-2.2,512],[x-.3,512]],'#213c52',1.4);
   lhLine(g,[[x+2,507],[x+2.3,512],[x+3.5,512]],'#213c52',1.4);
 }
 lhBox(g,241,499,22,15,3,'#14253a','#638395');
 for(let i=0;i<3;i++)lhBox(g,244+i*4,501+i,3,8,1,['#97b8bd','#eea485','#b3b2f9'][i]);
 lhBox(g,289,497,28,19,3,'#1a2332','#ad8a70');lhBox(g,294,500,17,7,2,'#ad8073','#ecd4b6');
 lhBox(g,297,507,11,5,1,'#382731');lhBox(g,320,509,58,6,2,'#734d46','#e6be91');
 for(let i=0;i<3;i++)lhBox(g,329+12*i,503-i%2,7,7,1,'#eddbc5','#314157',.7);
 // Elevator jamb and printed evacuation arrows.
 lhBox(g,430,492,36,26,4,'#111d2c','#bdcada',1.3);
 lhBox(g,473,497,10,16,2,'#182a43','#7f9ca6');
 lhLine(g,[[475,503],[478,500],[481,503]],'#70e6d3');
 lhLine(g,[[475,506],[478,509],[481,506]],'#89a2b5');
 // Worktop, screen, IV supply shelves.
 lhBox(g,518,507,118,9,2,'#567b8c','#9fc3ce');lhBox(g,525,494,38,14,3,'#0a1c28','#7bd6ce');
 lhBox(g,571,496,31,11,3,'#0d2636','#a1d4ed');lhBox(g,610,502,18,6,2,'#cedeeb','#385269');
 for(let j=0;j<2;j++){
   lhBox(g,664,498+j*8,103,6,1,'#162a39','#5e859a',.7);
   for(let k=0;k<10;k++){
     const c=['#78dcbd','#eebd6d','#6bb1e4','#b1a8f2','#ef9ea6'][(k+j*2)%5];
     lhBox(g,670+k*9,499+j*8,6,4,1,c);
   }
 }
 // Animated ambulance passes over this inset approach lane only.
 lhBox(g,29,494,114,24,4,'#101e2d','#60828d');
 for(let j=0;j<10;j++)lhBox(g,32+j*11,514,6,1,1,'#b6d6cf68');
 for(const x of [145,271,390,499,651]){
   lhOval(g,x,522,5,2,'#060f19aa');
   lhBox(g,x-4,510,8,11,2,'#637e8a','#b7d0c8');
   lhOval(g,x-3,509,4,4,'#4a9686');lhOval(g,x+1,507,5,4,'#60b197');lhOval(g,x+4,511,3,3,'#83c4a1');
 }
}
function lhStaff(g,skin,uniform) {
 // Local coordinates: centered around the feet with an animated, jointed stride.
 lhBox(g,-4.1,-14,8.2,9,2.7,uniform,'#0c2335',.7);
 lhOval(g,0,-18,3.5,3.6,skin,'#a46d64');
 lhLine(g,[[-3.3,-19.2],[-1.6,-21.3],[1.2,-21.8],[3.1,-20.1]],'#15293a',2.4);
 lhBox(g,1,-12,2,2,1,'#e6efea');
}
function lhStaffWalk(g,route,phase,reduced) {
 const [from,to,floor,skin,uniform,task]=route;
 const out=phase<.43, back=phase>.53&&phase<.96;
 const p=out?lhSmooth(phase/.43):phase<=.53?1:back?1-lhSmooth((phase-.53)/.43):0;
 const x=from+(to-from)*p, yy=floor+Math.sin(p*Math.PI)*2;
 const facing=(to-from<0?-1:1)*(out||(!back&&phase<=.53)?1:-1);
 const swing=reduced||(!out&&!back)?0:Math.sin(phase*lhTau*19);
 g.save();g.translate(x,yy);g.scale(facing,1);
 lhOval(g,0,.5,6.8,1.7,'#07101dbf');
 for(const s of [-1,1]) {
   const foot=s*1.9+s*swing*2.5, rise=Math.max(0,s*swing)*1.2;
   lhLine(g,[[s*1.9,-6],[s*1.7,-3],[foot,-.6-rise]],'#122736',2.6);
   lhLine(g,[[foot-.5,-.4-rise],[foot+1.7,-.4-rise]],'#bed8d6',1.2);
 }
 lhLine(g,[[-3,-11],[-5,-8+swing],[-5,-7+swing]],uniform,2.4);
 lhStaff(g,skin,uniform);
 lhLine(g,[[3,-12],[4.5,-8-swing],[6,-10-swing]],uniform,2.5);
 lhOval(g,6,-10-swing,1.4,1.2,skin);
 if(task===0){
   lhBox(g,5,-13-swing,6,7,1,'#d5e9ef','#54758d',.7);
   lhLine(g,[[6,-11-swing],[9,-11-swing],[9,-9-swing]],'#658b92',.6);
 }else if(task===1){
   lhBox(g,5,-13-swing,7,4.4,1,'#d5b99d','#e6d3b6',.7);
   lhLine(g,[[6,-13-swing],[11,-13-swing]],'#f4dfc3');
 }else{
   lhBox(g,6,-13-swing,4.2,4.7,1,'#d3e9e5','#47616c',.6);
   lhLine(g,[[10,-12-swing],[12,-12-swing],[12,-10-swing],[10,-10-swing]],'#d3e9e5',.8);
 }
 g.restore();
}
function lhVan(g,x,y,n,still) {
 g.save();g.translate(x,y);
 lhOval(g,1,9,22,3,'#081018ce');
 lhBox(g,-20,-10,31,16,3,'#edf4ed','#132e42',1.3);
 lhBox(g,10,-7,10,13,2,'#c9dce3','#132e42',1.3);
 lhBox(g,12,-5,6,5,1,'#46778a','#d9eeed',.6);
 lhBox(g,-20,0,39,3,1,'#ce5a67');
 lhBox(g,-17,-7,6,5,1,'#568599','#c3dedc',.6);
 lhLine(g,[[-3,-8],[-3,-1]],'#c64455',2);lhLine(g,[[-7,-4.5],[1,-4.5]],'#c64455',2);
 lhOval(g,-11,6,3.6,3.6,'#122336');lhOval(g,14,6,3.6,3.6,'#122336');
 lhOval(g,-11,6,1.45,1.45,'#d2e0e2');lhOval(g,14,6,1.45,1.45,'#d2e0e2');
 lhBox(g,17,1,3,2.5,1,'#ffe8a4');
 const flash=still?false:Math.floor(n*3)%2===0;
 if(!still){g.globalAlpha=.23;lhOval(g,flash?6:-14,-12,11,4,flash?'#ff4352':'#3cbeff');g.globalAlpha=1;}
 lhBox(g,-14,-12,7,2.8,1,flash?'#336b8d':'#62cbff');
 lhBox(g,4,-12,7,2.8,1,flash?'#fa7380':'#763f53');g.restore();
}
function livingHospital(g,now,S,reduced=false) {
 const map=Number(S?.map)||0, tm=reduced?9:now, shift=Math.floor((Number(S?.level)||0)/5)%5;
 let bg=lhStatic.get(map);if(!bg){bg=lhCreate(800,65);const s=bg.getContext('2d');s.translate(0,-471);lhRoomBits(s,map);lhStatic.set(map,bg);}
 g.save();g.drawImage(bg,0,471);
 // Slow changes in night lighting with emergency overrides localized to the entry.
 let wash=lhGradients.get(g);
 if(!wash){wash=g.createLinearGradient(0,78,800,400);wash.addColorStop(0,'#82e4d56a');wash.addColorStop(.45,'#548bba00');wash.addColorStop(.86,'#5a69e25b');wash.addColorStop(1,'#33457d32');lhGradients.set(g,wash);}
 g.save();g.globalAlpha=(shift>=2?.19:.08)+(reduced?0:(.5+.5*Math.sin(now*.32))*.055);g.fillStyle=wash;g.fillRect(0,78,800,389);g.restore();
 const a=lhFract(tm/17+.13), b=lhFract(tm/21+.25), c=lhFract(tm/18+.72);
 // A patrol, a supply run and a coffee break are intentionally on separate depths.
 lhStaffWalk(g,[177,234,523,'#d8a07a','#6cb3b6',0],a,reduced);
 lhStaffWalk(g,[548,740,525,'#f0c28f','#b19cdc',1],b,reduced);
 lhStaffWalk(g,[324,399,526,'#ad7156','#78baa7',2],c,reduced);
 const lane=lhFract(tm/26+.23), stage=lane<.27?lhSmooth(lane/.27):lane<.62?1:1-lhSmooth((lane-.62)/.38);
 g.save();g.beginPath();g.rect(28,492,116,28);g.clip();lhVan(g,17+stage*76,508,tm,reduced);g.restore();
 const door=reduced?.43:lhSmooth((stage-.5)*2);
 for(const [X,Y] of [[148,17],[588,17]]) {
   g.globalAlpha=.40;lhBox(g,X+3,Y+2,60,37,4,'#0d1d32');g.globalAlpha=1;
   for(const s of [-1,1]){
     const dx=door*13*s;lhBox(g,X+5+(s>0?28:0)+dx*.58,Y+3,spClear(26,door),35,3,s<0?'#37657e':'#315573','#aac9d170',.8);
   }
   lhBox(g,X+24,Y-1,17,2.5,1,door>.65?'#73e1bb':'#edb665');
 }
 const open=reduced?.25:Math.max(0,Math.sin(tm*.25-1))**5;
 lhBox(g,433,495,30,21,2,'#0b192b');
 for(const s of [-1,1])lhBox(g,433+(s>0?15+open*7:0),495,15-open*7,21,1,'#789aa9','#adcad3',.5);
 lhBox(g,477,494,4,2,1,open>.3?'#91ffe1':'#f6b56c');
 const t0=tm*2.3, px=[[0,0],[6,0],[9,-2],[11,1],[14,0],[17,0],[19,3],[22,-7],[24,5],[26,0],[31,0]];
 for(const [x,y,w] of [[528,501,31],[574,501,23]]) {
   g.save();g.beginPath();g.rect(x,y-5,w,11);g.clip();
   lhLine(g,px.map(([u,v])=>[x+u-lhFract(t0/31)*11,y+v]),'#59f4b9',.85);
   lhLine(g,px.map(([u,v])=>[x+w+u-lhFract(t0/31)*11,y+v]),'#59f4b9',.85);
   g.restore();
 }
 if(!reduced)for(let q=0;q<3;q++){
   const p=lhFract(tm*.7+q/3);g.globalAlpha=(1-p)*.46;
   const x=334+q*11,y=502-p*8;lhLine(g,[[x,y+3],[x+1+Math.sin(p*4+q),y]],'#ebd1b9',1);
 }
 g.globalAlpha=1;
 lhText(g,['INGRESO','TARDE','NOCHE','MADRUGADA','RELEVO'][shift],781,470,8,shift>=2?'#b6bcff':'#a4eedb','right');
 g.restore();
}
function spClear(w,door){return Math.max(15,w-door*6.5);}

const lhHandColors=hdSkin.map(([,mid])=>mid);
// Silhouettes stay within their original touch targets.
const lhDocBuild=[1.08,.99,.91,.96,.93,1.04,.99,.92];
const lhDocHeight=[.98,1.02,1.035,1.02,.99,1.02,.98,1.06];
const lhDocAccent=['#52da9e','#6fcaff','#c69bff','#ff99bf','#ffad5a','#4df0ef','#ff716f','#cb94ff'];
function lhReact(t,opts) {
 const value=t.react, code=lhId(typeof value==='object'&&value?value.kind||value.type:value);
 let attack=typeof opts.attack==='number'?opts.attack:((Number(t.blink)||0)>0?lhClamp((Number(t.blink)||0)*6):0);
 if(opts.attack===true)attack=1;
 if(!attack&&typeof value==='object'&&value&&(/attack|cast|hit|anticip/.test(code)))attack=lhClamp(Number(value.power??value.time??value.t??.55));
 return {atk:lhClamp(attack), celebrate:lhClamp(Number(opts.celebrate)||(typeof value==='number'?lhClamp(value*1.5):(/celebr|victor|win/.test(code)?0.85:0))),
 fatigue:lhClamp(Number(opts.fatigue)||Number(t.fatigue)||(/fatig|tired|cans|cafe|coffee/.test(code)?0.78:0)),
 walk:lhClamp(Number(opts.walk)||Number(t.walk)||(/walk|move|return/.test(code)?0.75:0))};
}
function lhAim(t) {
 const a=t.aim;
 if(a&&typeof a==='object'){
   if(Number.isFinite(a.x))return (Number.isFinite(a.y)&&Math.abs(a.x)>2&&Math.abs(a.y)>2&&Number.isFinite(t.x)?a.x-t.x:a.x)<0?-1:1;
   if(Number.isFinite(a.angle))return Math.cos(a.angle)<0?-1:1;
 }
 if(typeof a==='number'&&a!==0)return Math.abs(a)<=1?Math.sign(a):Math.cos(a)<0?-1:1;
 return t.dir<0?-1:1;
}
function lhPart(g,canvas,sx,sy,sw,sh,x,y,w=sw,h=sh) {
 const nx=canvas.width/52,ny=canvas.height/64;
 g.drawImage(canvas,sx*nx,sy*ny,sw*nx,sh*ny,x,y,w,h);
}
function lhTool(g,id,x,y,c,active,m) {
 g.save();g.translate(x,y);const a=.77+active*.23;g.globalAlpha=a;
 if(id===0){ // Vial and culture label.
   lhBox(g,-2,-8,6,10,2,'#164a47','#dcfff2',.7);lhBox(g,-1,-5,4,4,1,c);lhBox(g,-2,-9,6,2,1,'#cce5ed');
 }else if(id===1){ // Lab orders / clipboard.
   lhBox(g,-3,-10,9,11,1,'#35566c','#d4f7ff',.7);lhBox(g,-1,-8,5,7,1,'#d7f0ef');
   for(let k=0;k<3;k++)lhLine(g,[[0,-7+2*k],[3,-7+2*k]],'#317996',.65);
 }else if(id===2){ // Insulin pen graphic.
   lhLine(g,[[-4,1],[6,-8]],'#dff5ff',3.5);lhLine(g,[[-1,-2],[4,-7]],c,2);lhLine(g,[[6,-8],[8,-9]],'#bce8ef',.8);
 }else if(id===3){
   if(m){lhBox(g,-3,-7,10,7,2,'#273550','#f5dee8');lhOval(g,2,-4,2.3,2.3,c);}
   else{lhBox(g,-2,-8,8,8,2,'#f5d6e5','#633e61');lhLine(g,[[-1,-7],[5,-7]],c,1.5);}
 }else if(id===4){
   lhLine(g,[[-2,-4],[2,-7],[7,-7],[10,-4],[9,-1],[4,1]],'#110e2b',3);
   lhLine(g,[[-2,-4],[2,-7],[7,-7],[10,-4],[9,-1],[4,1]],c,1.05);lhOval(g,4,1,1.6,1.6,'#fff0a3');
 }else if(id===5){
   lhBox(g,-1,-9,6,9,2,'#315b70','#ceffff');lhLine(g,[[2,-7],[2,-3]],c,1);
   lhLine(g,[[2,0],[2,4],[6,6]],'#74e9d8',.9);
 }else if(id===6){
   lhBox(g,-4,-8,13,8,2,'#182c4a','#f7c7cd');lhLine(g,[[-2,-4],[0,-4],[1,-6],[3,-2],[4,-4],[7,-4]],c,.85);
 }else{
   lhBox(g,-2,-9,7,10,2,'#674d96','#f4dcff');lhGlint(g,1,-5,2,c);
 }
 g.restore();
}
function lhArm(g,side,base,dir,elbow,hand,sleeve,skin,rank) {
 const start=[base,-22],p=[start,elbow,hand];
 lhLine(g,p,'#10253c',7.6);lhLine(g,p,sleeve,5.8);
 lhLine(g,[[start[0],start[1]-1],[elbow[0],elbow[1]-1]],rank>=5?'#ffffffae':'#ffffff56',1);
 lhOval(g,hand[0],hand[1],2.7,2.45,'#50383e');lhOval(g,hand[0],hand[1]-.38,2.2,1.85,skin);
 if(rank>=3)lhLine(g,[[elbow[0]*.3+hand[0]*.7-.8,elbow[1]*.3+hand[1]*.7],[elbow[0]*.3+hand[0]*.7+1.1,elbow[1]*.3+hand[1]*.7]],rank>=8?'#f3d192':'#d2f5f5',.65);
}
function lhOneDoctor(g,d,id,spriteIndex,rank,t,now,reduced,opts,scale,member) {
 const art=typeof getSprite==='function'?getSprite(spriteIndex,false,0,rank):null;
 if(!art)return false;
 const state=lhReact(t,opts),dir=lhAim(t),seed=member*2.47+(t.slot??id)*1.31,clock=reduced?0:now;
 const specialist=opts.color||d?.c||lhDocAccent[id]||'#b3a2f6';
 const pulse=reduced?0:Math.sin(clock*3.55+seed),cycle=reduced?0:Math.sin(clock*14.2+seed);
 const peak=state.atk,joy=state.celebrate,tired=state.fatigue,stride=state.walk,awake=peak>.07||joy>.08||stride>.05;
 const windup=peak>0&&peak<.36?Math.sin(peak*Math.PI/.36):0;
 const visible=peak>0?Math.sin(Math.PI*lhClamp(peak))*.32:0,hit=peak*.72+visible;
 const shove=[9,5,12,6,14,7,11,8][id]||8, gesture=[5,14,13,8,5,9,15,10][id]||8;
 const lurch=reduced?0:hit*shove-windup*4.75;
 const bounce=(reduced?0:pulse*(1.15+stride*2.6)-joy*4.2-hit*2.35)+tired*5;
 const squash=reduced?0:peak*.14+(joy*.17-tired*.07)-windup*.19;
 const accent=rank>=9?'#ffdf91':rank>=6?'#a1ffe9':specialist;
 const jacket=[0,4,6].includes(spriteIndex)&&rank<3?(typeof hdUniform==='undefined'?specialist:hdUniform[spriteIndex%8]):'#c8e0ed';
 const skin=lhHandColors[spriteIndex%8]||lhHandColors[0];
 const px=member===1?-17:member===2?17:0;
 const size=(member?1.06:1.23)*scale, basex=t.x+px*scale, basey=t.y+7+(member===2?3:0);
 const loop=lhFract((now+seed*4.73)/(23+(id%3)*5)), idle=!reduced&&!awake&&tired<.15&&loop>.94;
 const gag=idle?Math.sin(Math.PI*(loop-.94)/.06):0;
 const blink=!reduced&&!awake&&!idle&&lhFract((now+seed*2.1)/3.7)>.962;
 // Broad, double-contact shadows read well on the dark floor without a per-frame blur.
 g.save();g.translate(basex,basey);
 lhOval(g,2,2,24*size,5.3*size,'#0d0e23a8');
 lhOval(g,1.3,1.8,17.8*size,3.1*size,'#0c1029bd');
 lhOval(g,-8*size,1,5.6*size,1.8*size,'#050c1ec6');
 lhOval(g,7*size,1,5.4*size,1.6*size,'#050c1ec6');
 g.scale(dir*size*lhDocBuild[spriteIndex%8],size*lhDocHeight[spriteIndex%8]);
 if(stride>.08&&!reduced){
   g.save();g.globalAlpha=stride*.4;
   for(let j=0;j<3;j++)lhOval(g,-12-j*5,1.7+j%2,4-j*.7,1.35,'#b0dedf');
   g.restore();
 }
 for(const s of [-1,1]){
   const x=s<0?13:25, walk=cycle*s*stride,lift=Math.max(0,walk)*5;
   g.save();g.translate(s*7.2,-10+bounce*.23);g.rotate(walk*.43+hit*s*.06);
   lhPart(g,art,x,47,13,17,-7,-3-lift,14.3,18.6);g.restore();
 }
 g.translate(lurch,bounce);
 g.scale(1-squash*.65,1+squash);
 if((rank>=6||peak>.25)&&!reduced){
   g.save();g.globalAlpha=rank>=6?.16+hit*.11:hit*.16;
   lhOval(g,0,-21,22+peak*3,17,accent);g.restore();
 }
 const lift=joy*13-tired*2+gag*8, sweep=(id===1?5:shove*1.04)*hit;
 const farX=-15-peak*4-gag*7,farY=-10-lift+cycle*stride*3-(id===3?hit*5:0);
 lhArm(g,-1,-11,dir,[-15-gag*3,-16-lift*.55],[farX,farY],jacket,skin,rank);
 // Visible color stripe wraps the role across the whole uniform instead of relying on a tiny prop.
 lhPart(g,art,14,33,24,24,-13,-30,26,26);
 lhLine(g,[[-12,-19],[-9,-24],[-6,-22]],'#182c44',3.5);
 lhLine(g,[[8,-23],[12,-20],[12,-16]],'#182c44',3);
 lhLine(g,[[-12,-19],[-9,-24],[-6,-22]],accent,2.2);
 lhLine(g,[[8,-23],[12,-20],[12,-16]],specialist,1.65);
 if(rank>=7){lhLine(g,[[-9,-16],[-7,-20],[0,-17],[7,-20],[9,-16]],accent,1.2);}
 // Oversized heads, a dropped jaw, scrunched brows and acting glasses/smile read at phone scale.
 const tilt=(reduced?0:pulse*.061+peak*.18-joy*.16+Math.sin(clock*22+seed)*gag*.15)+tired*.13;
 g.save();g.translate(gag*3.5,-29);g.rotate(tilt);g.scale(1.1+(reduced?0:hit*.06+gag*.1),1.05+(reduced?0:joy*.08));
 lhPart(g,art,8,1,35,34,-17.5,-32,35,34);
 const eye='#1e293d';
 if(joy>.13||gag>.28){
   for(const x of [-5.4,5.4]){lhLine(g,[[x-2,-9.5],[x,-11.7],[x+2,-9.6]],eye,1.25);}
   lhOval(g,.6,-3.9,3.9,2.4,'#5e2942');lhLine(g,[[-1.6,-4.6],[2.9,-4.6]],'#fff6e8',.94);
 }else if(tired>.3||blink){
   lhLine(g,[[-8.1,-9.8],[-3.1,-9.4]],eye,1.35);lhLine(g,[[3.6,-9.4],[8.3,-9.8]],eye,1.35);
   if(tired>.3)lhOval(g,.7,-3.4,2.5,1.95,'#6d3d59');
 }else if(peak>.25){
   lhLine(g,[[-8.4,-14.2],[-3.4,-12.7]],eye,1.35);
   lhLine(g,[[3.4,-12.7],[8.4,-14.2]],eye,1.35);
   lhOval(g,.72,-3.3,hit> .7?2.35:1.6,hit>.7?1.8:1.04,'#673247');
 }
 g.restore();
 const hX=14+sweep+joy*4+stride*cycle*2.5+gag*5, hY=-10-hit*gesture-lift+stride*cycle*4;
 const elbow=[13+sweep*.49,-15-hit*6-lift*.58];
 lhArm(g,1,11,dir,elbow,[hX,hY],jacket,skin,rank);
 if(peak>.05||(!opts.away&&rank>=2)||joy>.1||gag>.4){
  g.save();g.translate(hX,hY);g.scale(1.16+hit*.18,1.16+hit*.18);
  if(!reduced)g.rotate((id%2?1:-1)*(hit*.39+gag*.27));
  lhTool(g,id,0,0,specialist,peak,member===2);g.restore();
 }
 if(peak>.32&&!reduced){
   g.save();g.globalAlpha=(peak-.2)*.82;
   const tail=id===6?'#ffe4e9':specialist;
   for(let j=0;j<3;j++)lhLine(g,[[hX+5+j*2,hY-7+j*4],[hX+12+j*3,hY-10+j*5]],tail,1.4);
   g.restore();
 }
 if(tired>.30){
   g.save();g.globalAlpha=.88;lhBox(g,-20,-64,14,8,3,'#183247','#a0c1cf',.8);
   lhLine(g,[[-17,-60],[-10,-60]],'#d9e8d8',1.2);g.restore();
 }
 if(gag>.4){
   const quips=['¿Cultivos?','¿Y el TAC?','¡UBP!','¡Es brote!','Ayuno','☕','¡El eco!','8/8'];
   const word=quips[id]||'¡Guardia!',w=word.length*3.65+10;
   g.save();g.scale(dir,1);g.globalAlpha=Math.min(1,gag*1.45);
   lhBox(g,-w/2,-78,w,11,4,'#1d2d48','#e1fcf0',.7);lhText(g,word,0,-70,6.75,'#fff3c8','center');
   g.restore();
 }
 if(joy>.25||gag>.48){lhGlint(g,-19,-62,3.2,'#f4dc80');lhGlint(g,17,-57,4.1,'#f2edab');}
 const badge=rank>=9?'#ffdf91':rank>=6?'#98f3e2':rank>=3?'#ceddef':'#9db5c5';
 const cells=Math.ceil(rank/2),band=rank%2===0;
 for(let j=0;j<cells;j++)lhBox(g,-(cells-1)*2.45+j*4.9-1.65,-7.6,3.3,band?2.6:1.8,.65,badge);
 if(rank>=8){
   lhLine(g,[[-13,-25],[-16,-20],[-13,-17]],badge,1.12);
   lhLine(g,[[11,-24],[15,-21],[13,-18]],badge,1.12);
 }
 if(rank===10){lhGlint(g,-19,-53,3.7,'#ffebbb');lhGlint(g,19,-49,2.4,'#fff5d6');}
 g.restore();
 return true;
}
function livingDoctor(g,t,now,reduced=false,pose={}) {
 if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)||typeof getSprite!=='function')return false;
 const opts=typeof pose==='number'?{attack:pose===3?Math.max(.65,lhClamp((Number(t.blink)||0)*6)):0}:pose||{};
 const id=Number(t.id)||0,d=typeof docs==='undefined'?null:docs[id],scale=opts.scale||1;
 const rank=lhClamp(Math.round(Number(t.lv)||1),1,10);
 if(!d&&id<7)return false;
 if(d?.dual){lhOneDoctor(g,d,id,4,rank,t,now,reduced,opts,scale,1);return lhOneDoctor(g,d,id,6,rank,t,now,reduced,opts,scale,2);}
 const sp=d?.sprite??opts.sprite??7;
 return lhOneDoctor(g,d,id,sp,rank,t,now,reduced,opts,scale,0);
}
