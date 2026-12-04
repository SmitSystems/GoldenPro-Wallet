/* Sube el número de V cuando publiques una versión nueva.
   La app descarga la versión nueva sola cuando hay internet y avisa al cliente para que la acepte con un toque. */
const V='cartera-v38';
const REQ=["./","index.html"];
const OPT=["manifest.webmanifest","favicon.ico","icon-32.png","icon-48.png","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","apple-touch-icon.png","icon-144.png","icon-256.png","icon-monochrome-512.png","icon-72.png","icon-96.png","icon-128.png","icon-384.png","icon-1024.png"];
const get=u=>fetch(new Request(u,{cache:'reload'}));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{
  await Promise.all(REQ.map(async u=>{const r=await get(u);if(!r.ok)throw new Error('No se pudo descargar '+u);await c.put(u,r)}));
  await Promise.all(OPT.map(u=>get(u).then(r=>r.ok?c.put(u,r):null).catch(()=>null)))}))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(new URL(q.url).pathname.endsWith('/firebase-config.js')){e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{const k=r.clone();if(r.ok)caches.open(V).then(c=>c.put(q,k));return r}).catch(()=>caches.match(q).then(h=>h||new Response('',{status:503}))));return}
  if(new URL(q.url).pathname.endsWith('/estado.json')){e.respondWith(fetch(q,{cache:'no-store'}).catch(()=>new Response('{}',{status:503})));return}
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(q,{ignoreSearch:true});if(hit)return hit;
    try{const r=await fetch(q);if(r&&r.status===200)c.put(q,r.clone());return r}
    catch(err){if(q.mode==='navigate'){const i=await c.match('index.html');if(i)return i}throw err}}))});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus'in c)return c.focus()}return self.clients.openWindow('./')}))});
self.addEventListener('push',e=>{let d={};try{const j=e.data?e.data.json():{};d=j.data||j.notification||j}catch(x){}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title||'Cobros',{body:d.body||d.message||'Abre la app para ver el detalle.',icon:'icon-192.png',badge:'icon-monochrome-512.png',tag:d.id||'cobros',renotify:true,silent:false,vibrate:[250,120,250,120,400]}),
    self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.forEach(c=>c.postMessage({type:'SONAR'})))]))});
