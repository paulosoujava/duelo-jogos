/* Duelo! — guarda o site no celular para abrir rápido e funcionar sem internet no modo "mesmo celular".
   Página: busca a versão nova primeiro (para receber atualizações) e usa a guardada se estiver sem internet.
   Imagens, fontes e bibliotecas: usa a guardada e atualiza por trás. */
const CACHE='duelo-v40';
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
const CORE=['./','./index.html','./manifest.webmanifest','./img/icon-192.png','./img/icon-512.png','./img/jogadora1.webp','./img/jogadora2.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.protocol!=='https:'&&u.protocol!=='http:')return;
  if(r.mode==='navigate'||(u.origin===location.origin&&(u.pathname.endsWith('/')||u.pathname.endsWith('.html')))){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));return;
  }
  if(u.origin===location.origin||/(unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}));
  }
});
