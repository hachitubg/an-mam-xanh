const key='an-mam-xanh-VERSION'
const assets=['./','./index.html','./icon.svg','./icon192.png','./icon512.png','./manifest.webmanifest']
const art=__ART_PATHS__
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(key).then(async cache=>{
    await cache.addAll(assets)
    // A missing picture should never block updates to the app itself.
    // Use a small pool for artwork so first-time visitors can go offline sooner.
    let next=0
    async function cacheArt(){
      while(next<art.length){
        const path=art[next++]
        try{
          const prior=await caches.match(path)
          if(prior)await cache.put(path,prior)
          else await cache.add(path)
        }catch{}
      }
    }
    await Promise.all([cacheArt(),cacheArt(),cacheArt()])
  }).then(()=>self.skipWaiting()))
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
  // Cache only static Vietnamese cues that have actually been played.
  // Keep the first visit small and never cache private requests.
  const guides=new URL('./guidance/',self.registration.scope)
  if(url.origin===guides.origin&&url.pathname.startsWith(guides.pathname)&&
    /^vi-[a-f0-9]{8}\.mp3$/.test(url.pathname.slice(guides.pathname.length))&&!url.search&&!request.headers.has('Range')){
    event.respondWith((async()=>{
      const cache=await caches.open(key)
      const hit=await cache.match(request)
      if(hit)return hit
      const response=await fetch(request)
      if(response.status===200&&response.headers.get('Content-Type')?.startsWith('audio/')){
        await cache.put(request,response.clone()).catch(()=>{})
      }
      return response
    })())
    return
  }
  if(request.mode==='navigate')url.search=''
  if(![...assets,...art].some(a=>new URL(a,self.registration.scope).href===url.href))return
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
