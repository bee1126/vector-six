const CACHE="vector-six-5c23ff7fd9a46f"
const FILES=["./","./assets/barlow-condensed-latin-800-italic-Cnej2eWp.woff2","./assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2","./assets/index-CACoxL4Z.js","./assets/index-DQq5wShE.css","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","./echelon.webp","./handbook.webp","./helmet.webp","./icon-180.png","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest","./vector.svg"]
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 await c.addAll(FILES.map(p=>new Request(p,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('vector-six-')&&k!==CACHE)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
  const c=await caches.open(CACHE)
  const r=await c.match(event.request,{ignoreSearch:true,ignoreVary:true})
  if(r)return r
  try{return await fetch(event.request)}
  catch(e){if(event.request.mode==='navigate')return (await c.match('./index.html'))||Response.error();return Response.error()}
 })())
})