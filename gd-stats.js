"use strict";
(function (root) {
  // Public project ID only. No API token or user identity is stored here.
  const WEBSITE = 'f036f2f9-26d0-4863-a8e0-2501b24b1d44';
  const PATH = '/grupo-d/';
  const KEY = 'grupo-d-analytics-consent-v1';
  const endpoint = 'https://gateway.umami.is/api/send';
  const live = () => location.protocol === 'https:' && location.hostname === 'luisflosa.github.io' && (location.pathname === PATH || location.pathname === PATH+'index.html');
  const configured = () => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(WEBSITE);
  const privacySignal = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || root.doNotTrack === '1';
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch {}
  let pageSent = false, last = null, wasActive = false, milliseconds = 0;
  function available() { return live() && configured() && !privacySignal(); }
  function enabled() { return available() && choice === 'yes'; }
  function send(name, data) {
    if (!enabled() || navigator.onLine === false) return;
    const payload = {website:WEBSITE, hostname:'luisflosa.github.io', url:PATH, title:'Grupo D · La última guardia'};
    if (name) payload.name=name;
    if (data) payload.data=data;
    try {
      // Only the fixed game page and small numeric event properties are sent.
      // No query strings, referrer, saved game, account, names or identifiers.
      fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'event',payload}),keepalive:true}).catch(()=>{});
    } catch {}
  }
  function visit() {
    if (enabled() && !pageSent && navigator.onLine !== false) {pageSent=true; send();}
  }
  function flush() {
    if (!enabled()) {milliseconds=0;return;}
    const seconds=Math.floor(milliseconds/1000);
    if(seconds<1 || navigator.onLine===false) return;
    milliseconds-=seconds*1000;
    visit();send('tiempo-activo',{segundos:seconds});
  }
  function sample(active, now) {
    if (!enabled()) {last=null;wasActive=false;milliseconds=0;return;}
    const current=Boolean(active&&!document.hidden&&navigator.onLine!==false);
    if(last!==null && wasActive && current) {
      const delta=now-last;
      if(delta>=0 && delta<=1500) milliseconds+=delta;
    }
    last=now;
    if(wasActive&&!current || milliseconds>=60000) flush();
    wasActive=current;
  }
  function choose(allowed) {
    choice=allowed?'yes':'no';
    try{localStorage.setItem(KEY,choice)}catch{}
    last=null;wasActive=false;milliseconds=0;
    if(allowed)visit();
  }
  function start(resume, level, infinite) {
    flush();last=null;wasActive=false;
    visit();send(resume?'partida-reanudada':'partida-iniciada',{guardia:infinite?0:level+1});
  }
  function finish(won,level,infinite) {
    flush();
    if(!infinite)send(won?'guardia-completada':'guardia-no-completada',{guardia:level+1});
    else send('modo-infinito-finalizado');
  }
  function background(){flush();last=null;wasActive=false}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)background();else visit()});
  root.addEventListener('pagehide',background);
  root.addEventListener('online',visit);
  root.gdStats={available,enabled,needsChoice:()=>available()&&choice===null,choose,visit,start,finish,sample,flush:background};
  visit();
})(window);
