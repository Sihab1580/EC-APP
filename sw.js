var C="cs-v1",SH=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SH)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var h=new URL(r.url).hostname;if(h==="script.google.com"||/googleusercontent\.com$/.test(h))return;
e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(s){if(s&&(s.ok||s.type==="opaque")){var c=s.clone();caches.open(C).then(function(k){k.put(r,c)})}return s}).catch(function(){return m})}))});
