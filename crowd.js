"use strict";
// Fictional themes. Groups replace the ordinary cadence, not campaign waves or bosses.
const crowdThemes=[
 {title:'Concierto de Karol G en el Estadio Nacional',hint:'Entran grupos rápidos. Las nubes rinden donde se junta la fila.',accent:'#fb9be6',group:6,step:.25,extra:.48,color:'#fd91ce'},
 {title:'Tope Nacional',hint:'Entran bandadas grandes. Cubrí las curvas antes de que lleguen.',accent:'#ffd782',group:8,step:.31,extra:.52,color:'#ffe09a'}
];
function nextCrowd(w=S.w+1){
 if(S.infinite)return w===3?0:w===7?1:w>=11&&w%8===3&&w%5!==0?Math.floor(w/8)%2:-1;
 if(w===S.total)return -1;
 if(w===3)return S.level%2;
 if(S.level>=5&&w===7&&S.level%3===2)return 1-S.level%2;
 return -1;
}
function crowdPlan(n,window,theme){
 const groups=Math.ceil(n/theme.group);
 const head=Math.ceil(n/groups), rem=n%groups;
 const out=[];let cursor=0;
 for(let g=0;g<groups;g++){
  const length=head-(rem>0&&g>=rem?1:0);
  const start=groups===1?0:(window-(head-1)*theme.step)*g/(groups-1);
  for(let j=0;j<length;j++)out[cursor++]={g,at:start+j*theme.step};
 }
 return out;
}
function areaSkill(t,p,power,kind,duration,radius,cap){
 const spell={kind,x:p.x,y:p.y,left:duration,total:duration,next:kind==='rune'?.34:0,radius,cap,power,lv:t.lv,path:t.path};
 S.areaSkills??=[];
 S.areaSkills.push(spell);
 if(S.areaSkills.length>38)S.areaSkills.shift();
}
// Short backwards movement, followed by recovery to prevent permanent crowd locks.
function confusePatient(p,seconds,ultimate=false){
 if(p.hp<=0)return;
 if(p.type===3){p.slow=Math.max(p.slow||0,ultimate?2.2:1.05);return}
 if(!ultimate&&p.confuseLock>0)return;
 p.confused=Math.max(p.confused||0,seconds);
 p.confuseLock=Math.max(p.confuseLock||0,seconds+6);
}
function areaSkillStep(dt){
 if(!S.areaSkills?.length)return;
 for(const a of S.areaSkills){
  a.left-=dt;a.next-=dt;
  if(a.next>0||a.left<=0)continue;
  const mist=a.kind==='mist',sun=a.kind==='sun';
  a.next=mist?.42:sun?.47:10;
  const hit=S.enemies.filter(p=>p.hp>0&&meters(a,p)<a.radius).sort((p,q)=>p.left-q.left).slice(0,a.cap);
  if(!mist&&!sun)eventsOut('arcane-pop',a);
  for(const p of hit){
   if(mist)confusePatient(p,Math.min(3.2,2.1+a.lv*.11)+(a.path===1?.8:0));
   else if(!sun)p.stun=Math.max(p.stun,p.type===3?.18:.62);
   treat(p,a.power*(p.type===3?.80:1),mist?5:sun?3:6,a.lv);
  }
 }
 S.areaSkills=S.areaSkills.filter(a=>a.left>0);
}
function drawAreaSkills(g,now,calm){
 for(const a of S.areaSkills||[]){
  const age=1-a.left/a.total;
  g.save();g.translate(a.x,a.y);
  if(a.kind==='sun'){
   drawSunCloud(g,a,age,calm);
  }else if(a.kind==='mist'){
   const r=a.radius*(.72+.28*Math.min(1,age*4));
   const layers=profile.quality==='baja'?3:6;
   const fade=Math.min(.9,a.left*2.7);
   g.globalAlpha=fade;
   for(let j=0;j<layers;j++){
    const theta=j*Math.PI*2/layers+(calm?0:now*.62);
    const x=Math.cos(theta)*r*.46,y=Math.sin(theta)*r*.39-4;
    const gl=g.createRadialGradient(x,y,0,x,y,r*.63);
    gl.addColorStop(0,j%2?'#d2f8ff78':'#88eed9a0');gl.addColorStop(.54,'#91efeb56');gl.addColorStop(1,'#56cae000');
    g.fillStyle=gl;g.fillRect(x-r*.63,y-r*.63,r*1.26,r*1.26);
   }
   if(!calm&&layers>3)for(let i=0;i<5;i++){
    const x=Math.cos(i*2.4+now*.8)*r*.63,y=Math.sin(i*2.4+now*.8)*r*.64;
    g.fillStyle=i%2?'#daffffa9':'#a1ffceaa';g.fillRect(x,y,2.5,2.5);
   }
  }else{
   const r=a.radius*(.82+.10*Math.sin(Math.min(1,age*4)*Math.PI));
   const fired=a.next>1;
   g.globalAlpha=Math.min(1,a.left*3.4);
   const gl=g.createRadialGradient(0,0,4,0,0,r);
   gl.addColorStop(0,fired?'#fff9dfaa':'#ccaff384');gl.addColorStop(.47,'#a56aff60');gl.addColorStop(1,'#8547fa00');
   g.fillStyle=gl;g.fillRect(-r,-r,r*2,r*2);
   g.scale(1,.81);g.rotate(calm?0:now*.63);
   g.lineWidth=2;g.strokeStyle=fired?'#fff4ad':'#e4aeff';
   for(const rr of [.64,.89]){g.beginPath();g.arc(0,0,r*rr,0,Math.PI*2);g.stroke()}
   for(let j=0;j<7;j++){
    g.save();g.rotate(j*Math.PI*2/7);g.translate(r*.75,0);
    g.beginPath();g.moveTo(-3,-5);g.lineTo(4,0);g.lineTo(-3,5);g.lineTo(0,0);g.closePath();g.stroke();g.restore();
   }
   g.strokeStyle='#ffc979';g.beginPath();g.moveTo(0,-r*.48);g.lineTo(-r*.21,0);g.lineTo(0,r*.48);g.lineTo(r*.21,0);g.closePath();g.stroke();
  }
  g.restore();
 }
}
function drawCrowdBadge(g,p,now,calm){
 if(p.crowd==null||p.type>1)return;
 const theme=crowdThemes[p.crowd],x=p.x+(p.dir||1)*9,y=p.y-23;
 g.save();g.translate(x,y);
 if(!calm)g.rotate(Math.sin(now*8+p.i)*.22);
 if(p.crowd===0){
  g.shadowBlur=5;g.shadowColor=theme.color;joseBox(g,-2,-5,4,10,2,theme.color,'#aa6086');
  joseOval(g,0,-5,2.7,2.2,'#fff2ff');
 }else{
  josePath(g,[[joseM,0,7],[joseL,0,-11]],'','#fff2d1',1.25);
  josePath(g,[[joseM,0,-10],[joseQ,7,-15,15,-10],[joseL,15,-2],[joseQ,6,-6,0,-2],[joseZ]],theme.color,'#874b32',.75);
 }
 g.restore();
}

function drawSunCloud(g,a,age,calm){
 const r=a.radius*.80;
 g.globalAlpha=Math.min(1,a.left*2.9);
 const glow=g.createRadialGradient(0,0,0,0,0,r*1.14);
 glow.addColorStop(0,'#fff9d7cc');glow.addColorStop(.54,'#ffd1e892');glow.addColorStop(1,'#ffacd000');
 g.fillStyle=glow;g.fillRect(-r*1.14,-r*1.14,r*2.28,r*2.28);
 const umbrellas=profile.quality==='baja'?2:3;
 for(let j=0;j<umbrellas;j++){
  const x=(j-(umbrellas-1)/2)*r*.59,y=-19-(calm?0:Math.sin(age*Math.PI+j*.5)*10);
  g.save();g.translate(x,y);g.rotate((j-1)*.23);
  const panel=j%2===0?'#ffa0ae':'#fbc26b';
  josePath(g,[[joseM,-16,0],[joseQ,-12,-13,0,-13],[joseQ,12,-13,16,0],[joseQ,9,-4,6,0],[joseQ,0,-3,-6,0],[joseQ,-10,-4,-16,0],[joseZ]],panel,'#74355a',1.3);
  josePath(g,[[joseM,0,-13],[joseQ,-5,-10,-6,0],[joseQ,0,-4,6,0],[joseQ,5,-10,0,-13],[joseZ]],'#fff9e4','#a6597a',.65);
  josePath(g,[[joseM,0,-3],[joseL,0,12],[joseQ,3,16,6,12]],'','#703657',1.5);
  if(!calm){
   for(let k=0;k<3;k++){
    const f=(age*2+.34*k+j*.12)%1;
    joseOval(g,-7+7*k,4+f*32,2.8-f,2.4-f*.5,'#fff9ed');
   }
  }
  g.restore();
 }
}
