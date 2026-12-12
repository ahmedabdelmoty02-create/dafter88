const V='dyb-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(new Promise(res=>{let done=false;
      const fromCache=()=>caches.match(r,{ignoreSearch:true});
      const t=setTimeout(()=>fromCache().then(m=>{if(m&&!done){done=true;res(m)}}),2000);
      fetch(r).then(n=>{clearTimeout(t);const c=n.clone();caches.open(V).then(ca=>ca.put(r,c));if(!done){done=true;res(n)}})
        .catch(()=>fromCache().then(m=>{clearTimeout(t);if(!done){done=true;res(m||new Response('offline',{status:503}))}}))}));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{const c=n.clone();caches.open(V).then(ca=>ca.put(r,c));return n})));
  }
});
