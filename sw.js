'use strict';
const VERSION='hsjd-gd-pages-7';
const REL=['./','./index.html','./style.css','./app.js','./data.js','./engine.js','./art.js','./hd-sprites.js','./hd-room.js','./cinema.js','./sequences.js','./sans.ttf','./logo.svg','./guardia.webp','./guardia-hd.svg','./icon-192.png','./icon-180.png','./icon-512.png','./app.webmanifest','./Grupo-D.html'];
const URLS=new Set(REL.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 await Promise.all([...URLS].map(async url=>{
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
 if(e.request.method!=='GET'||!URLS.has(e.request.url))return;
 e.respondWith((async()=>{
   const cache=await caches.open(VERSION);
   try{
     const res=await fetch(e.request);
     if(res.ok&&!res.redirected)await cache.put(e.request,res.clone()).catch(()=>{});
     return res;
   }catch{
     const cached=await cache.match(e.request);
     if(cached)return cached;
     return Response.error();
   }
 })());
});
