const CACHE='spanish-step-by-step-dominican-v2';
const LOCAL=['./','./index.html','./styles.css','./content.js','./app.js','./icon.svg','./manifest.webmanifest','./libro_para_imprimir.html','./Libro_completo.pdf','./Cuaderno_completo.pdf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(LOCAL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))})