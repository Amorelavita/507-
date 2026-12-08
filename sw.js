// Service Worker: legt die ganze App beim ersten Besuch offline ab.
const VERSION='mm507-v1';
const FILES=["./", "index.html", "data.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "plates/p008.png", "plates/p010.png", "plates/p012.png", "plates/p014.png", "plates/p016.png", "plates/p018.png", "plates/p020.png", "plates/p022.png", "plates/p024.png", "plates/p026.png", "plates/p028.png", "plates/p030.png", "plates/p032.png", "plates/p034.png", "plates/p036.png", "plates/p038.png", "plates/p040.png", "plates/p042.png", "plates/p044.png", "plates/p046.png", "plates/p048.png", "plates/p050.png", "plates/p052.png", "plates/p054.png", "plates/p056.png", "plates/p058.png", "plates/p060.png", "plates/p062.png", "plates/p064.png", "plates/p066.png", "plates/p068.png", "plates/p070.png", "plates/p072.png", "plates/p074.png", "plates/p076.png", "plates/p078.png", "plates/p080.png", "plates/p082.png", "plates/p084.png", "plates/p086.png", "plates/p088.png", "plates/p090.png", "plates/p092.png", "plates/p094.png", "plates/p096.png", "plates/p098.png", "plates/p100.png", "plates/p102.png", "plates/p104.png", "plates/p106.png", "plates/p108.png", "plates/p110.png", "plates/p112.png", "plates/p114.png", "plates/p116.png", "plates/p118.png", "plates/p120.png"];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(req,cp));return res}).catch(()=>caches.match('index.html'))));
  }else if(url.hostname.endsWith('googleapis.com')||url.hostname.endsWith('gstatic.com')){
    // Schriften: aus dem Cache, sonst laden und merken
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(VERSION+'-fonts').then(c=>c.put(req,cp));return res}).catch(()=>new Response('',{status:504}))));
  }
});
