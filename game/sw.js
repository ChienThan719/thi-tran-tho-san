// Tạo tự động bởi tools/pwa.py, đừng sửa tay
const V="tts-55a3c05147a3",FILES=["./", "index.html", "manifest.webmanifest", "sprites.js", "bgart.js", "gear.js", "skills.js", "pets.js", "fxart.js", "fonts/fonts.css", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "fonts/baloo2-latin-224589.woff2", "fonts/baloo2-latin-ext-d0fd4b.woff2", "fonts/baloo2-vietnamese-059841.woff2", "fonts/nunito-latin-b8db19.woff2", "fonts/nunito-latin-ext-fd8c59.woff2", "fonts/nunito-vietnamese-09a4fc.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('./'):null)).then(m=>m||fetch(r))))});
