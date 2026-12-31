// Saves the app on the phone. Opens from the saved copy, then refreshes it when internet is available.
var C='pocket-bot-1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||e.request.url.indexOf(self.registration.scope)!==0)return;
  var key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(function(c){return c.match(key).then(function(hit){
    var net=fetch(e.request).then(function(r){if(r.ok)c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}
    return net;
  })}));
});
