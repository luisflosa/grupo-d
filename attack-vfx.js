"use strict";

// Arcade illustrations, not clinical guidance. Self-contained to avoid changing gameplay.
const {advancedShot,advancedImpact,advancedSupport}=(()=>{
 const ink="#1b2441",paper="#fff7e5",steel="#b9d7df",dark="#0a1b31";
 const colors=["#62eab0","#8cceff","#c59bff","#ff93b5","#ffbc68","#6debf0","#ff888a"];
 const bounds=(v)=>Math.max(0,Math.min(1,v));
 const ease=t=>{t=bounds(t);return t*t*(3-2*t)};
 const tau=2*Math.PI;
 function path(g,p,fill,stroke=ink,width=1.25){
   g.beginPath();
   for(const [m,...a] of p)g[m](...a);
   g.lineJoin="round";g.lineCap="round";
   if(fill){g.fillStyle=fill;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
 }
 const M=(x,y)=>["moveTo",x,y],L=(x,y)=>["lineTo",x,y],Q=(x,y,x2,y2)=>["quadraticCurveTo",x,y,x2,y2],C=(a,b,c,d,e,f)=>["bezierCurveTo",a,b,c,d,e,f],Z=["closePath"];
 function panel(g,x,y,w,h,r,fill,stroke=ink,wide=1.3){
   r=Math.min(r,w/2,h/2);
   path(g,[M(x+r,y),L(x+w-r,y),Q(x+w,y,x+w,y+r),L(x+w,y+h-r),Q(x+w,y+h,x+w-r,y+h),L(x+r,y+h),Q(x,y+h,x,y+h-r),L(x,y+r),Q(x,y,x+r,y),Z],fill,stroke,wide)
 }
 function oval(g,x,y,rx,ry,fill,stroke=ink){
   g.beginPath();g.ellipse(x,y,rx,ry,0,0,tau);g.fillStyle=fill;g.fill();
   if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke()}
 }
 function label(g,t,x,y,px=6,fill=ink){
   g.fillStyle=fill;g.textBaseline="middle";g.textAlign="center";g.font="bold "+px+"px system-ui, sans-serif";
   g.fillText(t,x,y)
 }
 function prop(g,x,y,a,s,draw){
   g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);draw(g);g.restore()
 }
 function iv(g,letter="#147e65",frame=0){
   panel(g,-8,-15,16,4,1.7,steel);panel(g,-7,-12,14,24,4,"#f3fffb");
   panel(g,-6,2,12,9,2,"#c3f7df",null);panel(g,-8,-6,16,11,2,paper);
   label(g,"ABX",0,-.5,5.8,letter);
   path(g,[M(-4,-11),L(-4,-8),M(5,5),L(5,8)],null,"#ffffff",1.5);
   for(let j=0;j<3;j++)path(g,[M(-5+j*5,-14),L(-5+j*5,-12)],null,"#789ca8",.7);
   if(frame>0)oval(g,3-frame,-8+frame,1.15,1.15,"#a2ebc4",null)
 }
 function culture(g){
   oval(g,0,1,12,8,"#a3e8cc",ink);oval(g,0,-2,12,7,"#d7fff0",ink);
   oval(g,0,-1.2,9,4.6,"#fbeeaa","#648a82");
   for(let i=0;i<6;i++)oval(g,Math.cos(i*2.41)*6,Math.sin(i*2.41)*2.8-1,.9,1.1,i%2?"#ab5492":"#568379",null)
 }
 function sheet(g,title="LAB",frame=0){
   path(g,[M(-10,-13),Q(-4,-16,4,-13),L(12,-7),L(10,12),Q(0,15,-11,12),Z],paper);
   path(g,[M(4,-13),L(4,-6),L(12,-7)],"#c9e2ee","#698799",.7);
   panel(g,-8,-9,10,4,1,title==="PTT"?"#dd465b":"#3575aa",null);label(g,title,-3,-6.95,3.7,"white");
   for(let i=0;i<3;i++){
     panel(g,-7,-1+i*4,2.8,2.8,.5,i<=frame?"#8cdbc7":"#eff9ff","#578999",.5);
     path(g,[M(-3,-.15+i*4),L(6-i, -.15+i*4)],null,"#69859a",.72);
     if(i<=frame)path(g,[M(-7,.3+i*4),L(-6,1.6+i*4),L(-4.2,-1.2+i*4)],null,"#116959",.9)
   }
 }
 function hemo(g){
   panel(g,-13,-9,26,18,3,"#7f3c63");panel(g,-11,-12,22,4,1,"#cf96b6");
   for(let j=0;j<3;j++){
     let x=-8+j*8;panel(g,x-2.8,-10,5.6,16,2,"#e6e7fc");
     panel(g,x-2,0,4,5,1,"#cf6a8c",null);panel(g,x-3,-11,6,4,1,"#a685e4")
   }
   label(g,"PTT",0,10,5.5,"#fff2ff")
 }
 function pump(g,frame=0,scaleTail=1){
   path(g,[M(7,8),C(13,9,17,17*scaleTail,9,20*scaleTail),C(5,23*scaleTail,-3,19*scaleTail,-1,15*scaleTail)],null,"#bba5ff",2);
   panel(g,-11,-13,22,26,4,"#a18ce7");panel(g,-10,-12,19,22,3,"#e6daff");
   panel(g,-7,-8,14,8,1,"#273052");label(g,frame%2?"· FLUJO":"BOMBA",0,-4,4.8,"#c6f9eb");
   for(let i=0;i<3;i++)panel(g,-6+i*4.8,3,3,3,.8,i===frame%3?"#86d6b5":"#f9f3ff","#573b89",.65);
   panel(g,-4,9,8,2,.6,"#7163b7",null)
 }
 function petal(g,i){
   g.rotate(i*tau/5);path(g,[M(0,2),C(-5,-1,-6,-6,-2,-8),C(2,-10,5,-5,2,0),Z],i%2?"#ffa9c5":"#f07ea9","#b8427c",.9)
 }
 function rose(g){
   for(let j=0;j<5;j++){g.save();petal(g,j);g.restore()}
   oval(g,0,0,2.7,2.35,"#ffe3ab","#aa5970")
 }
 function cream(g){
   path(g,[M(-12,-8),Q(0,-12,10,-6),L(12,5),Q(10,12,-8,9),Z],"#ffe8f1");
   panel(g,8,-5,7,10,1.5,"#b76bbb");path(g,[M(10,-3),L(10,3),M(13,-3),L(13,3)],null,"#eed3fa",.8);
   panel(g,-8,-3,15,9,2,"#fffafd",null);label(g,"ROSAS",-1,1,4.6,"#97355f");
   path(g,[M(-9,-7),Q(-4,-9,2,-7)],null,"#ffffff",1)
 }
 function blister(g,frame=0){
   panel(g,-12,-11,26,26,2.4,"#e0edf0");
   path(g,[M(-8,-8),L(11,-8),M(-8,8),L(11,8)],null,"#aacae2",.9);
   for(let j=0;j<4;j++){
     let x=-6+(j%2)*8,y=-3+((j/2)|0)*7;
     if(j===frame%4&&frame>0){path(g,[M(x-2,y-1),L(x+1,y-2),L(x+2,y),L(x,y+2),Z],"#96aeb7","#7793a4",.55);continue}
     oval(g,x,y,3.1,2.5,"#fff4cc","#6889a1");path(g,[M(x,y-2),L(x,y+2)],null,"#ec906a",1.2)
   }
   panel(g,-9,9,20,4,1,"#fff4dc",null); label(g,"OMEP",1,11.15,4.3,"#966049")
 }
 function capsule(g){
   panel(g,-6,-3,12,6,3,"#ffe4a9");path(g,[M(0,-2.8),L(2.7,-2.8),Q(7,0,2.7,2.8),L(0,2.8),Z],"#f48c6d",null)
 }
 function syringe(g,frame=0){
   const p=frame*.8;
   panel(g,-16+p,-1.6,9-p,3.2,.8,"#cee7f0");panel(g,-18+p,-5,2.8,10,1,"#afdcde");
   panel(g,-9,-5.5,19,11,2,"#eefaff");panel(g,-6+p,-4,14-p,8,1,"#63cee0",null);
   path(g,[M(-7,-4),L(7,-4)],null,"white",1.2);
   for(let j=0;j<5;j++)path(g,[M(-5+j*2.5,-2.5),L(-5+j*2.5,j%2?-.6:.5)],null,"#136e81",.85);
   panel(g,10,-2.3,4,4.6,.7,"#c9eced");path(g,[M(14,0),L(19,0)],null,"#dff8fc",1.5);
   label(g,"MORF",1,3,3.8,"#244d65")
 }
 function ribbon(g,span,phase,tint="#aff4f4"){
   path(g,[M(-span,-1),C(-span*.55,-10+phase,span*.16,11-phase,span,0),C(span*.23,15-phase,-span*.52,-4+phase,-span,-1),Z],tint,null)
 }
 function sleepStar(g,s){
   label(g,"z",0,0,s,"#dffcff");label(g,"z",-6,4,s*.7,"#7ae0e5")
 }
 function ecg(g,scale=1){
   g.save();g.scale(scale,scale);
   for(let i=-8;i<=8;i+=4)path(g,[M(i,-5),L(i,5)],null,"#25485c",.5);
   for(let i=-4;i<=4;i+=4)path(g,[M(-10,i),L(10,i)],null,"#25485c",.5);
   path(g,[M(-10,1),L(-6,1),L(-4,0),L(-2,1),L(0,-4),L(2,4),L(4,0),L(6,1),L(10,1)],null,"#87f3ae",1.15);
   g.restore()
 }
 function defib(g,frame=0){
   path(g,[M(-5,-11),L(-5,-14),Q(0,-16,5,-14),L(5,-11)],null,"#df91a2",2.2);
   path(g,[M(9,5),C(18,20,24,8,19,4),M(10,4),C(19,13,25,2,18,-2)],null,"#e1b5b9",1.65);
   panel(g,-13,-11,26,22,3,"#e88789");panel(g,-11,-9,22,14,2,"#152b43");
   prop(g,0,-2,0,1,ecg);
   panel(g,-9,6,5,2,.7,frame%2?"#fff0a7":"#7df3bf");panel(g,4,6,5,2,.7,"#fff9ee");
   g.save();g.translate(19,-3);g.rotate(-.30);paddle(g,frame);g.restore()
 }
 function paddle(g,frame=0){
   panel(g,-4,-5,8,9,2,"#fff0db");panel(g,-2,-7,4,4,1.25,"#faaba3");
   panel(g,-3,2,6,2,.5,frame%2?"#fff6a7":"#c2a8de",null)
 }
 function bolt(g){
   path(g,[M(-2,-9),L(5,-9),L(1,-2),L(7,-2),L(-4,10),L(-2,2),L(-7,2),Z],"#ffe6a0","#e68870",1.2);
   path(g,[M(1,-6),L(-1,-1),L(3,-1)],null,"white",.9)
 }
 function fragment(g,id,j,frame,late=false){
   switch(id){
    case 0: return j%3===0?culture(g):iv(g,"#147e65",frame);
    case 1: return late&&j%3===0?hemo(g):sheet(g,late?(j%2?"PTT":"HEM"):"LAB",frame);
    case 2: return j%3===0?pump(g,frame,.7):panel(g,-4,-5,8,10,2,"#e7ccff","#9269d7");
    case 3: return j%3===0?cream(g):rose(g);
    case 4: return j%3===0?blister(g,frame):capsule(g);
    case 5: return j===0?syringe(g,frame):sleepStar(g,12);
    case 6: return j%2?bolt(g):paddle(g,frame);
   }
 }
 function hero(g,id,lv,frame){
   switch(id){
    case 0: return lv>=5&&frame%2?culture(g):iv(g,"#147e65",frame);
    case 1: {
     if(lv>=6){prop(g,-7,3,-.3,.77,a=>sheet(a,"HEM",frame));prop(g,6,0,.13,.9,hemo)}
     else{prop(g,-4,1,-.33,.88,a=>sheet(a,"LAB",frame));prop(g,4,-2,.11,1,a=>sheet(a,"LAB",frame));}
     return;
    }
    case 2: return pump(g,frame,1+.1*Math.sin(frame));
    case 3: prop(g,-10,7,0,.65,rose);return cream(g);
    case 4: prop(g,7,8,.2,.8,capsule);return blister(g,frame);
    case 5: return syringe(g,frame);
    case 6: return defib(g,frame);
   }
 }
 function advancedShot(g,o,k,reduced=false){
   const {x,y,x2,y2,id}=o;if(id<0||id>6||!Number.isInteger(id))return false;
   k=bounds(k);const lv=Number(o.text)||1,gameFrame=Math.min(5,(k*7)|0);
   const prepare=reduced?.05:.2,p=ease((k-prepare)/(.88-prepare)),arc=reduced?0:11+(id%3)*4;
   const ax=x+(x2-x)*p,ay=y+(y2-y)*p-Math.sin(p*Math.PI)*arc;
   const angle=Math.atan2(y2-y,x2-x),turn=reduced?0:(id===5?angle:id===1?k*2.4:Math.sin(k*2.5)*.5);
   g.save();g.globalAlpha*=Math.max(.48,1-k*.4);
   if(k<prepare&&!reduced){
     prop(g,x-4,y+7,-.32,.42+gameFrame*.1,a=>fragment(a,id,1,gameFrame,lv>=6));
     prop(g,x+5,y-5,.25,.48+gameFrame*.09,a=>fragment(a,id,2,gameFrame,lv>=6))
   }
   if(!reduced&&p>.07){
     const num=lv>=5?4:2;
     for(let j=num;j>0;j--){
       const q=bounds(p-j*.07),qx=x+(x2-x)*q,qy=y+(y2-y)*q-Math.sin(q*Math.PI)*arc+Math.sin(j*2+k*9)*5;
       g.save();g.globalAlpha*=Math.max(.14,.56-j*.08);
       if(id===5)prop(g,qx,qy,angle,.68,a=>ribbon(a,11,j,colors[id]));
       else prop(g,qx,qy,turn-j*.43,.48-j*.035,a=>fragment(a,id,j,gameFrame,lv>=6));
       g.restore()
     }
   }
   prop(g,ax,ay,turn,1.02+(lv>=6?.17:0)+(k<prepare?.19*(k/prepare):.07*Math.sin(k*8)),a=>hero(a,id,lv,gameFrame));
   g.restore();return true
 }
 function advancedImpact(g,o,k,reduced=false){
   const {x,y,id}=o;if(id<0||id>6||!Number.isInteger(id))return false;
   k=bounds(k);const lv=Number(o.text)||1,e=ease(k),frame=Math.min(5,(k*7)|0),n=reduced?2:(lv>=6?7:5);
   g.save();g.globalAlpha*=1-k*.43;
   if(id===5){
     for(let j=0;j<(reduced?1:3);j++){
       g.save();g.globalAlpha*=.68-j*.13;
       prop(g,x,y+j*7-7-(reduced?0:k*7),.05*j,1+e*.6,a=>ribbon(a,18+j*4,k*4,"#b2fbf5"));g.restore()
     }
   }
   if(id===6)prop(g,x,y-3,.11,1.4+e*.3,bolt);
   else prop(g,x,y-3,0,.61+(1-e)*.32,a=>hero(a,id,lv,frame));
   for(let j=0;j<n;j++){
     const t=(j+.5)*tau/n,rr=7+e*(13+(j%3)*4);
     const xx=x+Math.cos(t)*rr,yy=y+Math.sin(t)*rr*(id===5?.52:.74)-(id===5?e*8:0);
     prop(g,xx,yy,reduced?0:t*.4+k*(j%2?-3:3),.55-.18*e,a=>fragment(a,id,j,frame,lv>=6))
   }
   g.restore();return true
 }
 function monitor(g,frame=0){
   panel(g,-12,-10,25,20,2,"#788da9");panel(g,-10,-8,21,13,1,"#18324b");
   prop(g,0,-2,0,.83,ecg);
   panel(g,-8,7,4,1.5,.5,"#9af6ba");panel(g,5,7,4,1.5,.5,frame%2?"#ffd098":"#ebf4fa")
 }
 function cart(g,frame){
   panel(g,-18,9,38,4,1.25,"#97c8db");
   path(g,[M(-14,12),L(-14,25),M(15,12),L(15,25)],null,"#9ebbcc",3);
   panel(g,-16,20,33,3,1.1,"#8cb1c8");
   for(let j of [-13,14])oval(g,j,26,3.1,3.1,"#2e3e57","#9bc4ce");
   panel(g,-6,12,13,7,1.25,"#e0f4ff");label(g,"UCI",.5,15.5,4.6,"#284e69");
   prop(g,-7,0,0,.84,a=>monitor(a,frame));prop(g,13,2,0,.57,a=>defib(a,frame));
 }
 function advancedSupport(g,o,k,reduced=false){
   if(o.kind!=="icu")return false;
   k=bounds(k);const frame=Math.min(6,(k*9)|0);
   const x=Number.isFinite(o.x)?o.x:400,y=Number.isFinite(o.y)?o.y:265;
   const lift=reduced?0:Math.sin(k*Math.PI)*9;
   g.save();g.globalAlpha*=Math.max(.35,1-k*.5);
   prop(g,x,y-21-lift,0,1.1+(reduced?0:.13*Math.sin(k*Math.PI)),a=>cart(a,frame));
   if(!reduced){
     prop(g,x-22-ease(k)*11,y-32-lift,-.25-k*.9,.57,a=>sheet(a,"UCI",frame%3));
     prop(g,x+23+ease(k)*12,y-31-lift,.28+k*.9,.56,a=>pump(a,frame,.65));
     prop(g,x+12+ease(k)*13,y+8,.22-k,.53,a=>iv(a,"#207581",frame));
   }
   g.restore();return true
 }
 return {advancedShot,advancedImpact,advancedSupport}
})();
