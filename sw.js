const CACHE='kakumei-2026-offline-2';
const ROOT=new URL('./',self.location.href), url=f=>new URL(f,ROOT).href;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function root(req){const c=await caches.open(CACHE),ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),4000);try{const r=await fetch(req,{cache:'no-store',signal:ctl.signal});if(!r.ok)throw Error('HTTP');return r;}catch(e){return await c.match(url('index.html'))||await c.match(ROOT.href)||Response.error();}finally{clearTimeout(timer)}}
async function immutable(req,key){const c=await caches.open(CACHE);const cached=await c.match(key);if(cached)return cached;const r=await fetch(req);if(r.ok)await c.put(key,r.clone());return r;}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;const f=u.pathname.slice(ROOT.pathname.length);if(f==='latest.json')return;
if(f===''||f==='index.html'){e.respondWith(root(e.request));return;}
if(/^(app-v\d+\.html|schedule-d\d+\.json|manifest-v\d+\.json|(?:apple-touch-icon|icon-\d+)-v\d+\.png)$/.test(f))e.respondWith(immutable(e.request,url(f)));});
