// Keeps the app working offline: newest version when online, saved copy otherwise.
const NAME='pocketkit-34',FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pocketkit-')&&x!==NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// no-cache: always ask GitHub whether there is something newer, instead of trusting the phone's own copy for ten minutes
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.searchParams.has('check')){e.respondWith(fetch(e.request));return}
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))});
