"use strict";
// Fictional challenges, with their own look, tactics and end-of-shift announcements.
const wardBossRoster=[
 ['visita','Visita General'],['z','Z'],['expediente','El expediente imposible'],['pasillo','Pasillo lleno'],['traslado','El referido sin referencia'],
 ['visita','Visita General: pase de tarde'],['expediente','El expediente de vuelta'],['z','Z: cambio de turno'],['pasillo','No hay campo'],['traslado','Muestra hemolizada'],
 ['z','Z: ronda nocturna'],['visita','Visita General: el último café'],['expediente','Interconsulta urgente'],['traslado','Código nocturno'],['expediente','La interconsulta eterna'],
 ['pasillo','Sin relevo'],['z','Z: madrugada'],['traslado','Traslado desde la UCI'],['visita','Visita General: Emergencias al límite'],['expediente','La caída del EDUS'],
 ['visita','Visita General: domingo'],['z','Z: Nochebuena'],['pasillo','Navidad en el San Juan'],['expediente','Un minuto más'],['final','El traslado de las 6:59']
];
const wardBossProfiles={
 visita:{line:'«¿Ya pasaron la visita?»',speed:.68,c:'#fbdc88',tip:'Trae expedientes protegidos en guardias avanzadas.'},
 z:{line:'«Solo cinco minutitos más…»',speed:.66,c:'#cdb3ff',tip:'Se adormece y después acelera por ratos.'},
 expediente:{line:'«Me falta revisar una cosita».',speed:.66,c:'#8adfff',tip:'Puede volver a cubrirse con su expediente. Medicina Interna le quita la protección.'},
 traslado:{line:'«Doctor, le tenemos un trasladito…»',speed:.69,c:'#ffc092',tip:'Avanza despacio, pero aguanta más.'},
 pasillo:{line:'«¿Seguro que quedan camillas?»',speed:.73,c:'#a3fad1',tip:'Al entrar, acelera brevemente a quienes tiene cerca.'},
 final:{line:'«Último trasladito, antes del relevo».',speed:.65,c:'#ffb1b5',tip:'El jefe más resistente de la campaña.'}
};
function wardBossEntry(level,infinite){
 const [kind,name]=infinite?['traslado','Traslado especial']:wardBossRoster[level]||wardBossRoster[0];
 return {...wardBossProfiles[kind],kind,name};
}
function wardBossLabel(p){
 if(p?.nunBoss)return 'La visita de medianoche';
 return p?.wardBossName||wardBossEntry(S.level,S.infinite).name;
}
function wardBossCamillas(p){
 return p?.nunBoss?1:p?.type===3?((p.wardBoss&&!S.infinite)?Math.min(4,2+Math.floor((S.level+1)/8)):4):p?.type===2&&p?.role!=='convoy'?2:1;
}
function wardBossMove(p,dt){
 if(!p.wardBoss)return 1;
 p.wardAge=(p.wardAge||0)+dt;
 if(p.wardBoss==='z')return p.wardAge%10<3?.73:1.14;
 if(p.wardBoss==='pasillo'){
  if((p.wardPulse??0)<=0){p.wardPulse=11;for(const e of S.enemies)if(e!==p&&e.type<3&&e.hp>0&&meters(e,p)<125)e.wardHurry=2.25}
  p.wardPulse-=dt;
 }
 if(p.wardBoss==='expediente'&&S.level!==14&&S.level>=3&&!p.wardRefilled&&p.hp<=p.max*.51){
  p.wardRefilled=true;if(!(p.mark>0))p.shield=true;
 }
 if(p.wardBoss==='visita'&&!p.wardOpened&&p.hp<p.max*.72){
  p.wardOpened=true;p.shield=false;
 }
 return 1;
}
