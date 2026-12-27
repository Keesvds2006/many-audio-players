// Keeps the player on the device so it opens offline; picks up new versions when online.
const NAME='many-audio-app',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(NAME).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const fresh=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old){e.waitUntil(fresh.catch(()=>{}));return old}
    return fresh;
  }));
});
