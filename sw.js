importScripts('./version.js?v=1.3.0');
const BUILD='1.3.0';
const CACHE='talk-insight-cache-'+BUILD;
const VERSION_URL='./version.js?v=1.3.0';
const CORE=['./','./index.html','./manifest.json','./theme.js?v=1.3.0',VERSION_URL,'./icon.svg','./apple-touch-icon.png','./updates.html','./credits.html','./privacy.html','./ura-privacy.html','./help.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('talk-insight-cache-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname.endsWith('/version.js')){
  event.respondWith(fetch(req,{cache:'no-store'}).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}
   return response;
  }).catch(()=>caches.match(req).then(cached=>cached||caches.match(VERSION_URL))));
  return;
 }
 if(req.mode==='navigate'||url.pathname.endsWith('/index.html')){
  event.respondWith(fetch(req,{cache:'no-store'}).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));}
   return response;
  }).catch(()=>caches.match('./index.html').then(cached=>cached||caches.match('./'))));
  return;
 }
 event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}
  return response;
 })));
});