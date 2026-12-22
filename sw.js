const V='clinic-shell-v157';
const FILES=['./','index.html','style.css','app.js','config.js','manifest.webmanifest','icon-192.png','icon-192-maskable.png','icon-512.png','icon-512-maskable.png','fonts/IBMPlexSansArabic-400.woff2','fonts/IBMPlexSansArabic-600.woff2','fonts/IBMPlexSansArabic-700.woff2','fonts/ClinicSymbols-400.woff2','fonts/ClinicSymbols-600.woff2','fonts/Cairo-400-800.woff2'];
const NETFIRST=['/sw.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;   /* API calls are never cached */
 const nf=NETFIRST.some(p=>u.pathname===p||u.pathname.endsWith(p));
 e.respondWith((async()=>{
  const c=await caches.open(V);
  if(nf){                                    /* network first: a new build lands on the next open */
   try{
    const res=await fetch(r,{cache:'no-store'});
    if(res&&res.ok){try{c.put(r,res.clone())}catch(_){}}
    return res;
   }catch(err){
    const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
    return hit||new Response('offline',{status:503});
   }
  }
  const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||new Response('offline',{status:503});
 })());
});
