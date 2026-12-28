const C='gestionale-1',F=["./", "index.html", "manifest.webmanifest", "titoli.woff2", "testo.woff2", "icona-180.png", "icona-192.png", "icona-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gestionale-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Risponde subito dalla memoria e intanto cerca una versione nuova.
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;const k=r.mode==='navigate'?'./':r;
const net=caches.open(C).then(async c=>{const x=await fetch(r.mode==='navigate'?registration.scope:r,{cache:'no-cache'});if(x.ok)await c.put(k,x.clone());return x});
e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(k,{ignoreSearch:true}).then(h=>h||net))});
