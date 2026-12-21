"use strict";
const patientCards={
 runner:{name:'El Apurado',tag:'»',color:'#ffe49a',tip:'Hace piques cortos y después toma aire. Diego y Valeria le cortan el impulso.'},
 shield:{name:'Expediente blindado',tag:'▣',color:'#a3d9ff',tip:'La carpeta absorbe parte de los impactos. Felipe la abre y cualquier equipo puede desgastarla.'},
 convoy:{name:'Traslado en camilla',tag:'+',color:'#ffc68c',tip:'Se mueve despacio y cuesta más atenderlo. El golpe concentrado de Geraldine es útil.'},
 crowd:{name:'Bandada',tag:'♦',color:'#ffd3ed',tip:'Muchos casos ligeros juntos. Las sombrillas de Diana y Ricardo sirven para cubrir al grupo.'},
 magapa:{name:'Magapa',tag:'?',color:'#b1f8d1',tip:'Despliega su mapa, se detiene a leer los rótulos y deja 35 monedas extra si recibe el alta.',line:'¡Llegó Magapa! «¿Rayos X es por aquí o donde venden empanadas?»'},
 ndm:{name:'NDM',tag:'▣',color:'#c6bbff',tip:'Trae una carpeta reforzada. Cuando se abre, pierde la protección por completo.',line:'¡Llegó un NDM! «Traje el expediente… con anexos para los anexos».'}
};
function patientGuest(level,w,infinite){
 if(w<2)return null;
 if(infinite)return w%8===2?'magapa':w%8===4?'ndm':null;
 if(w===waveTotal(level))return null;
 if(w===2&&(level===0||level%4===0))return 'magapa';
 if(w===4&&(level===0||level%4===0))return 'ndm';
 if(level>0&&w===6&&level%4===2)return 'magapa';
 if(level>0&&w===8&&level%4===2)return 'ndm';
 return null;
}
function patientRole(p){
 return p.role||(p.type===3?'boss':p.type===2?'convoy':p.shield?'shield':p.crowd!=null?'crowd':p.type===1?'runner':'walk');
}
function pacer(p,dt,running){
 const role=patientRole(p);
 if(!running)return 1;
 p.motion=(p.motion||0)+dt;
 const q=p.motion+(p.i%5||0)*.27;
 if(role==='runner')return q%4.2<.86?1.44:q%4.2<1.55?.73:.98;
 if(role==='magapa')return q%5.8<.62?.12:q%5.8<1.35?1.22:1;
 if(role==='ndm')return p.shield?.91:q%3.9<.44?1.26:1;
 if(role==='convoy')return 1+Math.sin(q*2.7)*.075;
 return 1;
}
function forecastGuest(){return patientCards[patientGuest(S.level,S.w+1,S.infinite)]||null}

// Normal admissions use alternating little pairs and longer gaps, normalized
// so the final planned arrival doesn't drift past the stated wave window.
function patientArrivalPlan(n,window,w){
 const positions=[0];
 const rhythm=w<=2?[1.02,.91,1.07,1]:[1,.85,.69,1.22,1.04,1.17,1.03];
 for(let j=1;j<n;j++)positions[j]=positions[j-1]+rhythm[(j-1)%rhythm.length];
 const total=positions.at(-1)||1;
 return positions.map(p=>p*window/total);
}
