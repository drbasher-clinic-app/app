const V='clinic-shell-v217';
/* الملفات الأساسية: بتتجاب من النت الأول كل مرة (لو النت شغال)، والكاش بديل بس لو النت وقع.
   ده بيمنع إن كاش قديم/ناقص يخلي التطبيق يفتح «offline» والنت شغال. */
const CORE=['./','index.html','app.js','style.css','config.js'];
const EXTRA=['padbg.js','manifest.webmanifest','icon-192.png','icon-192-maskable.png','icon-512.png','icon-512-maskable.png',
 'fonts/IBMPlexSansArabic-400.woff2','fonts/IBMPlexSansArabic-600.woff2','fonts/IBMPlexSansArabic-700.woff2',
 'fonts/ClinicSymbols-400.woff2','fonts/ClinicSymbols-600.woff2',
 'fonts/Cairo-arabic.woff2','fonts/Cairo-latin.woff2','fonts/Cairo-latin-ext.woff2'];
const NETFIRST=['/sw.js','/','/index.html','/app.js','/style.css','/config.js','/manifest.webmanifest'];
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const c=await caches.open(V);
  /* الأساسيات لازم تتحفظ — لو واحدة فشلت، التثبيت يفشل والنسخة القديمة تفضل شغالة (مفيش كاش ناقص) */
  for(const f of CORE){await c.add(new Request(f,{cache:'reload'}));}
  for(const f of EXTRA){try{await c.add(new Request(f,{cache:'reload'}))}catch(_){}}
  const chk=await c.match('app.js')||await c.match('index.html');
  if(!chk)throw new Error('cache incomplete');
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const c=await caches.open(V);
  const ok=await c.match('app.js');
  const ks=await caches.keys();
  /* بنمسح النسخ القديمة بس لو النسخة الجديدة كاملة */
  if(ok)await Promise.all(ks.filter(k=>k!==V&&k.indexOf('clinic-shell')===0).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 const nf=NETFIRST.some(p=>u.pathname===p||u.pathname.endsWith(p));
 e.respondWith((async()=>{
  const c=await caches.open(V);
  if(nf){
   /* مهلة ٣ ثواني: لو النت ضعيف/مقطوع من غير ما يعلن، منقعدش نستنى — نفتح من الكاش فورًا */
   const ac=new AbortController();const tm=setTimeout(()=>{try{ac.abort()}catch(_){}},3000);
   try{
    const res=await fetch(r,{cache:'no-store',signal:ac.signal});
    clearTimeout(tm);
    if(res&&res.ok){try{c.put(r,res.clone())}catch(_){}}
    return res;
   }catch(err){
    clearTimeout(tm);
    const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
    return hit||new Response('مفيش نت — افتح التطبيق لما الاتصال يرجع',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
   }
  }
  const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  const fb=r.mode==='navigate'?await c.match('index.html'):null;
  if(fb){e.waitUntil(net);return fb}
  return (await net)||new Response('',{status:503});
 })());
});
