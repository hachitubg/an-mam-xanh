const key='an-mam-xanh-VERSION'
const assets=['./','./index.html','./icon.svg','./icon192.png','./icon512.png','./manifest.webmanifest']
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(key).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k.startsWith('an-mam-xanh-')&&k!==key).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET')return
  const url=new URL(request.url)
  if(request.mode==='navigate')url.search=''
  if(!assets.some(a=>new URL(a,self.registration.scope).href===url.href))return
  event.respondWith((async()=>{
    const cache=await caches.open(key)
    if(request.mode==='navigate'){
      try{
        const response=await fetch(request)
        if(response.ok)return response
      }catch{}
    }
    return await cache.match(url.href)||fetch(request)
  })())
})
