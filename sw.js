const CACHE='drink-log-v4';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/soju-bottle.png','./assets/beer-bottle.png','./assets/soju-glass.png','./assets/beer-mug.png','./assets/soju-label.png','./assets/beer-label.png'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  // 파일 하나가 없어도 설치가 실패하지 않도록 개별로 캐시
  e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

// 캐시를 먼저 보여 주고(오프라인/느린 망에서도 즉시 열림), 뒤에서 최신 파일로 갱신
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const cached=await c.match(req,{ignoreSearch:true});
    const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r}).catch(()=>null);
    if(cached){e.waitUntil(net);return cached}
    const r=await net;
    if(r)return r;
    if(req.mode==='navigate')return(await c.match('./index.html'))||Response.error();
    return Response.error();
  }));
});
