const C="trajectory-v51";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 const own=u.origin===location.origin,lib=u.hostname==="cdn.jsdelivr.net"||u.hostname==="d8j0ntlcm91z4.cloudfront.net"||u.hostname.endsWith("fonts.googleapis.com")||u.hostname.endsWith("fonts.gstatic.com");if(!own&&!lib)return;
 const fresh=own&&(e.request.mode==="navigate"||/\/$|\.html$|\.webmanifest$/.test(u.pathname));
 e.respondWith((fresh?fetch(u.href,{cache:"no-cache",credentials:"same-origin"}):fetch(e.request)).then(r=>{if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||(own?caches.match("./index.html"):undefined))))});
