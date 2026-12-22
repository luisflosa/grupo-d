'use strict';
const VERSION='hsjd-gd-pages-24';
const REL=['./','./index.html','./style.css','./app.js','./gd-stats.js','./data.js','./engine.js','./art.js','./hd-sprites.js','./hd-room.js','./cinema.js','./sequences.js','./guardia-events.js','./mariana.js','./mariana-art.js','./guardia-audio.js','./living-hospital.js','./patients-hd.js','./patient-roster.js','./attack-vfx.js','./comic-guardia.js','./jose.js','./jose-art.js','./ward-bosses.js','./ward-boss-art.js','./consult.js','./crowd.js','./relief.js','./sans.ttf','./logo.svg','./guardia.webp','./portada-hsjd.webp','./guardia-hd.svg','./icon-192.png','./icon-180.png','./icon-512.png','./app.webmanifest','./Grupo-D.html'];
const URLS=new Set(REL.flatMap(x=>/\.(js|css)$/.test(x)&&x!=='./sw.js'?[x,x+'?v=guardia24']:[x]).map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 await Promise.all([...URLS].filter(url=>!(/\.(js|css)$/.test(url))).map(async url=>{
  try{const response=await fetch(url,{credentials:'same-origin',cache:'reload'});
  if(response.ok&&!response.redirected)await cache.put(url,response)}catch{}
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys())if(n.startsWith('hsjd-gd-')&&n!==VERSION)await caches.delete(n);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const request=e.request;
 if(request.method!=='GET')return;
 const u=new URL(request.url),scope=new URL(self.registration.scope);
 const isShell=request.mode==='navigate'&&u.origin===scope.origin&&
   (u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html');
 if(!isShell&&!URLS.has(request.url))return;
 e.respondWith((async()=>{
   const cache=await caches.open(VERSION);
   try{
     const res=await fetch(request,isShell?{cache:'no-store'}:undefined);
     if(res.ok&&!res.redirected)await cache.put(e.request,res.clone()).catch(()=>{});
     return res;
   }catch{
     const cached=await cache.match(e.request);
     if(cached)return cached;
     if(isShell){const offline=await cache.match(new URL('./',scope).href);if(offline)return offline}
     return Response.error();
   }
 })());
});
