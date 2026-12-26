/* auto-update-v2: HTMLとversion.jsonは毎回ネットワークから最新版を取る（ホーム画面ショートカットでも古い版が残らないように） */
var CACHE = "quest-auto-update-v2";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    })
  ]));
});
self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch(err) { return; }
  if (url.origin !== self.location.origin) return;
  var isPage = req.mode === "navigate" || /\.html$/.test(url.pathname) || url.pathname.endsWith("/");
  var isVersion = url.pathname.endsWith("/version.json");
  if (!isPage && !isVersion) return; /* 画像などは通常のキャッシュに任せる */
  e.respondWith(
    fetch(req.url, { cache: "no-store", credentials: "same-origin" }).then(function(res){
      if (res && res.ok && !isVersion) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
      }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){
        return hit || caches.match("./index.html");
      });
    })
  );
});
