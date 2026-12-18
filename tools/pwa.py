# Tạo game/sw.js: danh sách file cần lưu cho chơi offline, phiên bản = băm nội dung (đổi file nào là trình duyệt nhận bản mới)
import os,hashlib,json
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','game')
F=['index.html','manifest.webmanifest','sprites.js','bgart.js','gear.js','skills.js','pets.js','fxart.js','fonts/fonts.css','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png']
F+=sorted('fonts/'+f for f in os.listdir(G+'/fonts') if f.endswith('.woff2'))
hs=hashlib.sha256()
for f in F:hs.update(f.encode());hs.update(open(os.path.join(G,f),'rb').read())
V='tts-'+hs.hexdigest()[:12]
sw=f"""// Tạo tự động bởi tools/pwa.py, đừng sửa tay
const V={json.dumps(V)},FILES={json.dumps(['./']+F)};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:'reload'}})))))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))}});
self.addEventListener('message',e=>{{if(e.data==='skip')self.skipWaiting()}});
self.addEventListener('fetch',e=>{{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{{ignoreSearch:true}}).then(m=>m||(r.mode==='navigate'?c.match('./'):null)).then(m=>m||fetch(r))))}});
"""
open(os.path.join(G,'sw.js'),'w',encoding='utf-8',newline='\n').write(sw);print(V,len(F),'files')
