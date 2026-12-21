"use strict";
// Character portraits/sprites use the same collision-free dimensions as the original atlas.
// All illustration is drawn only once per character, pose, and rank by the shared sprite cache.
const hdSkin=[
 ['#fac492','#bd775a','#864938'],['#c59369','#9c6147','#693f33'],['#ffe4bc','#d99c76','#9c6251'],['#bd825c','#925138','#61392e'],
 ['#ffe7d2','#eab99e','#aa7868'],['#c5916a','#9c6045','#694235'],['#fff0dd','#ecc4b2','#b48477'],['#c8916e','#975c48','#653b32']
];
const hdHair=[
 ['#57403d','#211d29'],['#653e48','#261c2a'],['#51667b','#222936'],['#79514b','#3b2531'],
 ['#513b56','#211b30'],['#4f484f','#222430'],['#4c4148','#201e2a'],['#844650','#37223a']
];
// Index order is the sprite atlas, not the order in the shop.
const hdBeard=Object.freeze({0:true});
const hdIris=Object.freeze({7:['#a6dbe1','#355468']});
const hdUniform=['#1db599','#885ec2','#408bc9','#279ea5','#2f995d','#327bb0','#5d8eca','#aa59a7'];
const hdPatient=['#ba595d','#e1af4a','#8c71c5','#d9729e','#4ba5a7','#c6a871','#5c94c1'];
function hdMorph(g,segments,fill,outline='',width=.6){
 g.beginPath();
 for(const [kind,...a] of segments)g[kind](...a);
 if(fill){g.fillStyle=fill;g.fill()}
 if(outline){g.lineJoin='round';g.lineCap='round';g.lineWidth=width;g.strokeStyle=outline;g.stroke()}
}
const hdM='moveTo',hdL='lineTo',hdQ='quadraticCurveTo',hdC='bezierCurveTo',hdZ='closePath';
function hdEl(g,x,y,rx,ry,fill,outline='',width=.6){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);
 if(fill){g.fillStyle=fill;g.fill()}
 if(outline){g.lineWidth=width;g.strokeStyle=outline;g.stroke()}
}
function hdFade(g,x,y,u,v,a,b){
 const p=g.createLinearGradient(x,y,u,v);p.addColorStop(0,a);p.addColorStop(1,b);return p;
}
function hdSprite(n,patient=false,pose=0,rank=1){
 const cv=document.createElement('canvas');cv.width=208;cv.height=256;
 const g=cv.getContext('2d');g.scale(4,4);
 const i=((n%8)+8)%8,[lit,mid,dark]=hdSkin[i];
 let [hairLit,hairDark]=hdHair[i];
 if(patient&&n%4===0){hairLit='#ddd1d6';hairDark='#765e73'}
 const uniform=patient?hdPatient[n%hdPatient.length]:hdUniform[i];
 const long=[1,3,4,7].includes(i), coat=!patient&&(![0,4,6].includes(i)||rank>=3), active=!patient&&pose===3;
 const cross=patient&&pose===1?-1:patient&&pose===2?1:0;
 const head=hdSculpt(g,20,16,22,[[0,lit],[.44,hdMix(lit,mid,.30)],[.73,mid],[1,dark]]),hair=hdFade(g,12,6,40,27,hairLit,hairDark);
 const material=hdSculpt(g,18,35,27,[[0,hdMix(uniform,'#ffffff',.36)],[.37,uniform],[.70,hdMix(uniform,'#172840',.42)],[1,'#172840']]);
 const sleeve=coat?hdFade(g,8,40,21,51,'#f5ffff','#94b0cf'):material;
 const under='#172840';
 // Long hair and the gold edge read clearly behind the face.
 if(long){
  hdMorph(g,[[hdM,14,18],[hdC,13,1,36,2,39,15],[hdQ,44,26,39,39],[hdQ,36,45,32,36],[hdQ,28,40,23,37],[hdQ,6,46,10,31],[hdZ]],hair,'#302336',1);
  if(i===3||i===7)hdEl(g,12,17,6,9,hair,'#35283b',.9);
 }
 // Feet and independently articulated legs.
 for(const [j,x] of [[-1,19],[1,31]]){
  const knee=51+j*cross,ankle=57+j*cross*2,foot=60+j*cross;
  const pant=patient?hdFade(g,x-4,48,x+4,61,'#6b859b','#243c58'):hdFade(g,x-5,48,x+5,61,'#506f88','#1b2f49');
  hdMorph(g,[[hdM,x-5,47],[hdQ,x,44,x+5,47],[hdL,x+4.2,knee],[hdL,x+3.1,ankle],[hdQ,x+.5,ankle+3,x-3.7,ankle],[hdL,x-4.1,knee],[hdZ]],pant,under,.7);
  hdMorph(g,[[hdM,x-4,ankle],[hdQ,x,ankle+2,x+3,ankle],[hdQ,x+6.5,foot-1,x+6,foot+1],[hdQ,x+5,foot+3,x-4,foot+2],[hdQ,x-6,foot+1,x-4,ankle],[hdZ]],'#edf9fa','#25394f',.7);
  hdMorph(g,[[hdM,x-4,foot+1],[hdQ,x+1,foot+2,x+5,foot+1]],'','#b8c8db',.7);
 }
 // Torso folds and arm cuffs. Pose 3 raises the near hand to operate the station.
 hdMorph(g,[[hdM,19,33],[hdQ,14,34,13,39],[hdL,13,51],[hdQ,15,57,25,55],[hdQ,37,56,39,51],[hdL,40,40],[hdQ,38,34,32,33],[hdZ]],material,under,1);
 for(const [side,x] of [[-1,13],[1,40]]){
  const raised=side===1&&active, elbow=raised?36:45+side*cross, hand=raised?34:52+side*cross;
  hdMorph(g,[[hdM,x-4,40],[hdQ,x-2,34,x+2,36],[hdQ,x+5,38,x+4,44],[hdL,x+side*(raised?9:5),hand-1],[hdL,x+side*(raised?5:1),hand+3],[hdQ,x+side*3,elbow+4,x-3,elbow],[hdZ]],sleeve,under,.8);
  hdEl(g,x+side*(raised?8.2:3.5),hand+1,2.65,2.9,mid,dark,.5);
 }
 if(coat){
  const white=hdSculpt(g,19,34,27,[[0,'#fffff5'],[.36,'#d9e7e7'],[.68,'#9dbbc8'],[1,'#597e9a']]);
  hdMorph(g,[[hdM,17,35],[hdL,22,33],[hdQ,24,39,25,55],[hdQ,21,56,14,55],[hdL,13,47],[hdZ]],white,'#7391ac',.7);
  hdMorph(g,[[hdM,31,33],[hdQ,38,34,39,42],[hdL,39,55],[hdQ,32,56,27,55],[hdQ,27,39,31,33],[hdZ]],white,'#7391ac',.7);
  hdMorph(g,[[hdM,17,37],[hdL,20,40],[hdL,17,43],[hdL,23,48],[hdM,35,38],[hdL,31,41],[hdL,34,43],[hdL,28,49]],'','#6f8fa9',.7);
 }else{
  hdMorph(g,[[hdM,15,47],[hdQ,19,49,22,49],[hdM,37,44],[hdQ,34,46,29,48]],'','#effaff47',.8);
 }
 if(!patient){
  if(i===0||i===2||i===6){
   hdMorph(g,[[hdM,20,36],[hdQ,16,39,17,46],[hdQ,20,52,24,47],[hdM,33,36],[hdQ,37,44,32,49]],'','#1b304d',1.1);
   hdEl(g,32,50,2,2,'#dcecff','#2a4660',.7);
  }else if(i===1||i===5){
   hdMorph(g,[[hdM,20,36],[hdL,26,47],[hdL,33,36]],'','#8be3ec',1);
   hdEl(g,26,48,2,1.6,'#b5f5ee');
  }
  hdMorph(g,[[hdM,31,44],[hdQ,34,43,37,44],[hdL,37,48],[hdQ,34,49,31,48],[hdZ]],'#f2fcff','#5b7b9a',.55);
  g.fillStyle=uniform;g.fillRect(32,45,4,1);
  if(i===3||i===4){g.fillStyle='#ffdca8';g.fillRect(15,42,3,4);g.fillStyle='#6b3f43';g.fillRect(16,41,1,5)}
  if(rank>=3){
   const med=rank>=8?'#ffdc92':rank>=5?'#8ef4eb':'#d0ebf8';
   hdMorph(g,[[hdM,16,37],[hdQ,18,35,21,35],[hdM,31,35],[hdQ,35,36,37,38]],'',med,1.45);
   for(let j=0;j<Math.min(7,rank-3);j++)hdEl(g,19+j*2.2,53.3,.6,.6,med);
  }
  if(active){
   const hand=uniform;
   hdMorph(g,[[hdM,43,30],[hdL,50,30],[hdL,50,36],[hdL,43,36],[hdZ]],'#1f3d57','#c6f1f7',.7);
   g.fillStyle=hand;g.fillRect(44,31,5,4);g.fillStyle='#ffffe9';g.fillRect(45,32,3,1);
  }
 }
 hdMorph(g,[[hdM,21,29],[hdQ,26,26,31,29],[hdL,31,35],[hdQ,25,40,22,35],[hdZ]],hdFade(g,21,28,26,37,dark,lit),'',.8);
 if(!patient)hdUniformDetail(g,i,uniform,coat,rank);
 // Character-specific facial landmarks are painted over the articulated atlas.
 const f=hdFaceTraits[i];
 if(!patient){
  g.save();g.translate(26,22);g.scale(f.width,1);g.translate(-26,-22);
 }
 // Face, ears, shaded cheek and temple.
 hdEl(g,13.2,23,2.7,4.25,mid,dark,.7);hdEl(g,38.8,23,2.6,4.1,mid,dark,.7);
 hdMorph(g,[[hdM,15,18],[hdC,15,9,36,7,39,18],
  [hdC,39,27,35,f.jaw,27,35],[hdC,19,f.jaw,14,28,14,21],[hdZ]],head,'#38283c',.72);
 if(!patient)hdFaceLight(g,i,lit,mid,dark);
 hdEl(g,19,26,2.65,1.25,'#e8887a6e');hdEl(g,34,26,2.4,1.2,'#e8887a61');
 hdMorph(g,[[hdM,25,21],[hdQ,25,24,24.2,25.8],[hdQ,26,27,27.5,25.6]],'',dark+'aa',.55);
 // Hairlines vary, with curls, tied hair or side sweep, and soft highlights instead of pixels.
 if(i===6&&!patient){
  // Ricardo: close-cropped top following the scalp, not the shared curly silhouette.
  hdMorph(g,[[hdM,14,22],[hdQ,11,16,16,11],[hdC,20,7,31,6,36,11],[hdQ,41,15,38,22],[hdL,36.8,18.8],[hdQ,35,13.2,29,13],[hdQ,21,11.2,16,17],[hdZ]],hair,'#30263c',.69);
  hdMorph(g,[[hdM,17,14],[hdQ,25,8.5,33,12]],'',hairLit,.6);
  for(let j=0;j<6;j++)hdEl(g,19+j*2.6,11.9+Math.cos(j*.7)*1.1,.33,.46,hairLit);
 }else if([0,5,6].includes(i)&&!long){
  hdMorph(g,[[hdM,13,21],[hdC,8,15,12,11,14,10],[hdQ,13,4,20,7],[hdQ,23,1,28,6],[hdQ,35,2,37,9],[hdQ,43,11,40,17],[hdL,38,23],[hdL,35,18],[hdQ,32,18,32,13],[hdQ,26,17,23,13],[hdQ,20,17,17,16],[hdL,15,22],[hdZ]],hair,'#222037',.72);
  for(const [x,y] of [[18,10],[23,8],[31,9],[36,12]])hdMorph(g,[[hdM,x-2,y+1],[hdQ,x-1,y-2,x+2,y-1]],'',hairLit,.65);
 }else{
  hdMorph(g,[[hdM,14,23],[hdC,8,16,12,8,21,5],[hdC,32,1,42,9,40,19],[hdL,37,22],[hdQ,37,14,32,12],[hdQ,26,19,22,17],[hdQ,18,17,16,20],[hdZ]],hair,'#26243a',.8);
  hdMorph(g,[[hdM,15,15],[hdQ,22,6,33,8],[hdM,18,14],[hdQ,26,12,28,9]],'',hairLit,.72);
 }
 if(i===7&&!patient)hdMorph(g,[[hdM,14,13],[hdQ,25,5,38,12]],'','#ff9aa6',1.7);
 if(hdBeard[i]&&!patient)
  hdMorph(g,[[hdM,16,25],[hdQ,19,31,23,29],[hdQ,26,28,29,29],[hdQ,34,30,37,25],[hdQ,36,35,27,35],[hdQ,19,35,16,25],[hdZ]],hair,'',.7);
 if(!patient)hdEyesDetail(g,i,hairDark,dark);
 else for(const [j,x] of [[-1,21],[1,32]]){
  hdMorph(g,[[hdM,x-3.4,19],[hdQ,x-.5,17.5,x+2.5,19]],'',hairDark,.85);
  hdEl(g,x,22,2.7,1.55,'#fffaf0');
  hdEl(g,x+j*.15,22,1.2,1.52,'#42536c');
  hdEl(g,x+.35,21.6,.46,.43,'#fff');
 }
 if(!patient)hdHairDetail(g,i,hairLit,hairDark);
 if([2,4].includes(i)){
  hdEl(g,21,22,4.1,3.1,'#d7f3ff24','#344863',.8);hdEl(g,32,22,4.1,3.1,'#d7f3ff24','#344863',.8);
  hdMorph(g,[[hdM,25,21],[hdQ,26.5,20.4,28,21],[hdM,15,21],[hdL,17,21],[hdM,36,21],[hdL,38,20]],'','#2a3b56',.8);
 }
 if(patient&&n>=8){
  hdMorph(g,[[hdM,17,25],[hdQ,26,28,36,24],[hdL,34,31],[hdQ,26,35,18,31],[hdZ]],hdFade(g,22,26,29,34,'#ecfbff','#8abed9'),'#c7e5e9',.65);
  hdMorph(g,[[hdM,18,27],[hdQ,26,29,34,26],[hdM,19,30],[hdQ,26,32,33,29]],'','#729fb7',.62);
 }else{
  const worried=patient&&(pose===1||pose===2);
  hdMorph(g,[[hdM,23,29],[hdQ,26.5,worried?26.7:31.1,30,28.6],[hdQ,27,32.5,23,29],[hdZ]],'#783b4a','',.6);
  if(!worried)hdMorph(g,[[hdM,24.5,29],[hdQ,27,29.7,29,29]],'','#fff0e9',.65);
 }
 if(!patient)g.restore();
 return cv;
}


// Inking and volume highlights are baked into the atlas.
const hdFaceTraits=[
 {width:1.06,jaw:35.3,eye:.25,brow:.90,iris:'#667f60'},
 {width:.94,jaw:32.8,eye:-.3,brow:.37,iris:'#613e31'},
 {width:1.01,jaw:35.1,eye:.06,brow:.60,iris:'#41576a'},
 {width:.98,jaw:32.4,eye:.02,brow:.52,iris:'#523244'},
 {width:.96,jaw:33.6,eye:-.22,brow:.64,iris:'#54516b'},
 {width:1.01,jaw:33.7,eye:.12,brow:.85,iris:'#433e43'},
 {width:1.03,jaw:34.8,eye:.32,brow:.43,iris:'#566771'},
 {width:.93,jaw:32.9,eye:-.24,brow:.58,iris:'#8ef1e5'}
];
function hdMix(a,b,t){
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),out=[];
 for(const shift of [16,8,0]){const s=(x>>shift)&255,d=(y>>shift)&255;out.push(Math.round(s+(d-s)*t).toString(16).padStart(2,'0'))}
 return '#'+out.join('');
}
function hdSculpt(g,x,y,r,stops){
 const a=g.createRadialGradient(x,y,0,x,y,r);
 for(const [n,c] of stops)a.addColorStop(n,c);
 return a;
}
function hdFaceLight(g,i,lit,mid,dark){
 // Small, sculpted planes of color are clearer than cheek circles at phone scale.
 hdMorph(g,[[hdM,15.1,18.6],[hdQ,15.5,25,18.7,28.4],[hdQ,18,27.8,20.6,31.7],[hdQ,15.4,29.9,14.9,24.8],[hdZ]],'#63537a59');
 hdMorph(g,[[hdM,31.9,18.8],[hdQ,36.2,21.5,36,25.7],[hdQ,34.6,31.8,28.8,33.6],[hdQ,35.1,33.4,37.4,26.6],[hdQ,39.3,21.1,37.7,17.8],[hdZ]],'#5e36515b');
 hdMorph(g,[[hdM,16.5,20],[hdQ,18,16.9,23,17.1],[hdQ,23.4,18,20.9,18.7],[hdQ,18.2,18.9,17.8,21.2],[hdZ]],hdMix(lit,'#fff8db',.29)+'b5');
 hdMorph(g,[[hdM,18,24.6],[hdQ,20.9,24.8,23,25.9],[hdQ,20.7,27.8,18.4,27.3],[hdZ]],hdMix(mid,'#ca6e6a',.38)+'82');
 hdMorph(g,[[hdM,25.4,21.5],[hdQ,24.8,24.8,23.5,26.5],[hdQ,25.1,27.5,27.7,25.8],[hdL,26.2,25.7],[hdL,26.5,23],[hdZ]],hdMix(mid,dark,.29)+'ad');
 hdEl(g,25.8,25.6,.95,.39,hdMix(lit,'#fff4d7',.44)+'ad');
 if([3,4,7].includes(i)){hdEl(g,14.1,27.9,.70,1.1,'#edd281','#a07c61',.31);hdEl(g,37.6,27.9,.70,1.0,'#eedda6','#a07c61',.31)}
 if(i===0||i===5)for(let j=0;j<3;j++)hdEl(g,18.9+j*1.26,26+(j%2)*.47,.25,.24,dark+'74');
}
function hdEyesDetail(g,i,hair,dark){
 const f=hdFaceTraits[i],shape=.95+i%3*.085;
 for(const [j,x] of [[-1,21],[1,32]]){
  const y=22+f.eye+(j===1?.17:0), tilt=f.brow*j*.4;
  hdMorph(g,[[hdM,x-3.5,y-3],[hdQ,x-.54,y-4.9-tilt,x+2.75,y-3.2+tilt]],'',hair,1.12);
  hdMorph(g,[[hdM,x-2.85,y-.25],[hdQ,x-.8,y-1.71*shape,x+.84,y-1.63],[hdQ,x+2,y-1.5,x+2.76,y+.10],[hdQ,x+.8,y+1.59,x-.86,y+1.25],[hdQ,x-2.3,y+.88,x-2.85,y-.25],[hdZ]],'#fff3de','#352a3e',.43);
  hdEl(g,x+j*.17,y-.17,i===7?1.64:1.43,1.34,f.iris,'#2d3547',.34);
  hdEl(g,x+j*.16,y-.08,.68,.89,'#182338');
  hdEl(g,x-.27,y-.75,.42,.35,'#fffdf4');
  hdMorph(g,[[hdM,x-2.64,y-0.15],[hdQ,x-.40,y-2.41,x+2.51,y-.1]],'',hair,.68);
  if([1,3,4,7].includes(i))hdMorph(g,[[hdM,x+2.53,y-.27],[hdL,x+3.32,y-.73]],'','#282437',.46);
 }
}
function hdHairDetail(g,i,lit,dark){
 const gleam=hdMix(lit,'#f3cbad',.38)+'a1', gl=hdMix(lit,'#ffecdf',.48)+'63';
 if(i===6)return;
 if([0,5].includes(i)){
  for(const [x,y] of [[15.8,13],[19.8,9],[25.7,7.7],[31.4,9],[36,12]])
   hdMorph(g,[[hdM,x-1.7,y+.6],[hdQ,x+.1,y-2.6,x+2.45,y-.38],[hdQ,x+1.34,y-.5,x+.78,y+.72]],'',gleam,.94);
 }else{
  for(const [a,q,b] of [[15,17.6,23],[17.2,20.2,25.1],[19.9,23,27.5],[24.8,27.6,32.5]])
   hdMorph(g,[[hdM,a,13.8-(a-15)*.49],[hdQ,q,6.3+(a-15)*.11,b,8.9+(a-15)*.04]],'',gleam,.68);
  if([1,3,4,7].includes(i))for(const [x,y] of [[10.5,23],[11.8,22],[38.9,22],[40.4,23]])
   hdMorph(g,[[hdM,x,y],[hdQ,x-1,31,x-.75,37.8]],'',gl,.53);
 }
}
function hdUniformDetail(g,i,c,coat,rank){
 const a=hdMix(c,'#f2ffe4',.48);
 // Seams, tailored collars, folds, fabric, lanyards and specialty pins.
 const k=coat?'#64899e':'#183950';
 for(const q of [-1,1]){
  const x=26+q*8;
  hdMorph(g,[[hdM,x,37],[hdQ,x+q*2.1,41,x+q*2.8,44],[hdQ,x+q*.2,46,x+q*.8,50]],'',k+'ab',.61);
  hdMorph(g,[[hdM,x-q*.8,50.3],[hdQ,x-q*2,53,x-q*4.6,53.5]],'','#f7fff37b',.62);
  hdMorph(g,[[hdM,x-q*4,51.1],[hdQ,x-q*2,51.7,x,51.14]],'',k+'7d',.56);
  for(let j=0;j<4;j++)hdMorph(g,[[hdM,x-q*(3+j*.84),54],[hdL,x-q*(3+j*.84)+.35,54]],'',a,.38);
 }
 hdMorph(g,[[hdM,22.2,35],[hdL,26,40.4],[hdL,30,35.2]],'',a,1.18);
 if(coat)for(let j=0;j<3;j++)hdEl(g,26.4,42.7+j*4,.6,.68,'#dfeeea','#547185',.38);
 if(i===1||i===5){hdEl(g,26,48.4,1.25,1.02,a,'#36515e',.55);}
 const pinX=i===4?33.4:17.8,pinY=40;
 hdEl(g,pinX,pinY,1.55,1.5,rank>=7?'#ffdf8a':a,'#485a6b',.50);
 hdEl(g,pinX-.32,pinY-.36,.43,.34,'#fff8df');
}
