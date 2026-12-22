const key='an-mam-xanh-VERSION'
const assets=['./','./index.html','./icon.svg','./manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('an-mam-xanh-')&&k!==key).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
  if(e.request.method==='GET'&&assets.some(a=>new URL(a,self.registration.scope).href===e.request.url))
    e.respondWith(caches.open(key).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))
})
