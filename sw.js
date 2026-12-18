// Guarda la app para que abra rápido y funcione sin internet.
const CACHE='escuela-v19';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','logo.webp','icon-maskable-512.png','voz/11bgtve.mp3','voz/12j1iwc.mp3','voz/16o2809.mp3','voz/1888p0l.mp3','voz/19tzvt.mp3','voz/1db4df8.mp3','voz/1k8noja.mp3','voz/1kd1ozk.mp3','voz/1khn84s.mp3','voz/1nksyyh.mp3','voz/1p71xjc.mp3','voz/1pqwnqk.mp3','voz/1q8w18.mp3','voz/1rwlndo.mp3','voz/1vahfco.mp3','voz/1xfu7hy.mp3','voz/3iuqhb.mp3','voz/4k1mkj.mp3','voz/4ob0o9.mp3','voz/5z38dm.mp3','voz/6kmrze.mp3','voz/cgoe19.mp3','voz/dn83h7.mp3','voz/dtonmv.mp3','voz/e7vfmn.mp3','voz/exskqd.mp3','voz/gm3291.mp3','voz/gxk2xw.mp3','voz/i6x2nu.mp3','voz/iamri.mp3','voz/jfq9w.mp3','voz/k6nocn.mp3','voz/lji4ak.mp3','voz/lkl70i.mp3','voz/lwbsoa.mp3','voz/nyeak.mp3','voz/ojmmq0.mp3','voz/oncat3.mp3','voz/pjhism.mp3','voz/qxdd7.mp3','voz/too55k.mp3','voz/u5z5rh.mp3','voz/vadd3m.mp3','voz/yoadu3.mp3','voz/zgg83z.mp3','voz/zm6nlm.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
