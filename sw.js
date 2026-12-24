/* offline copy; raise V with every release */
const V='cf-4',FILES=['models/people.json','models/people.bin','models/cave.json','models/cave.bin',...['skin-f','skin-m','eye-f','eye-m','brow-f','brow-m','lash','hair-f','hair-m'].map(f=>`models/${f}.webp`),'./','manifest.webmanifest','icon-192.png','lib/three.module.min.js','lib/three.core.min.js',...[...'abcdefghijklmn','score','wind'].map(f=>`vo/${f}.mp3`)];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cf-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 /* the page itself: network first, so updates arrive; everything else: cache first */
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(V).then(c=>c.put('./',k));return r}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r})))});
