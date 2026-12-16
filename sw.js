// Offline-Cache für Dampf & Säbel. Bei jeder neuen Version VERSION erhöhen.
const VERSION='ds-v3';
const ASSETS=[
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/AlegreyaSans-400-latin-ext.woff2',
  'fonts/AlegreyaSans-400-latin.woff2',
  'fonts/AlegreyaSans-700-latin-ext.woff2',
  'fonts/AlegreyaSans-700-latin.woff2',
  'fonts/AlegreyaSans-800-latin-ext.woff2',
  'fonts/AlegreyaSans-800-latin.woff2',
  'fonts/Rye-400-latin-ext.woff2',
  'fonts/Rye-400-latin.woff2',
  'fonts/fonts.css',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);if(url.origin!==location.origin)return;
  // Seite: erst Netz (für Updates), sonst Cache. Übrige Dateien: erst Cache.
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));return res})));
});
