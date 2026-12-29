// Guarda la app para abrirla sin internet. Con conexión, siempre busca la versión más nueva.
const V='libreta-1',F=['./','manifest.webmanifest','outfit.woff2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('libreta-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const red=fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put(r.mode==='navigate'?'./':r,c)))}return x});
 const cache=()=>caches.match(r.mode==='navigate'?'./':r);
 e.respondWith(Promise.race([red,new Promise((_,n)=>setTimeout(n,3000))]).catch(async()=>await cache()||red));
});
