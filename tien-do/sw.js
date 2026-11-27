/* Service worker — cho phép cài vào máy và mở nhanh (app shell).
   Dữ liệu (gọi tới Apps Script) luôn lấy qua mạng, không cache. */
var CACHE = "vtm-tiendo-v2";
var ASSETS = [
  "./", "./index.html", "./manifest.json",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./favicon-32.png"
];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;                 // ghi dữ liệu: để mạng lo
  var u = e.request.url;
  if (u.indexOf("script.google") > -1 || u.indexOf("googleusercontent") > -1) return; // API: luôn mạng
  if (u.indexOf("fonts.googleapis") > -1 || u.indexOf("fonts.gstatic") > -1) return;   // phông: mạng
  e.respondWith(
    caches.match(e.request).then(function(r){ return r || fetch(e.request); })
  );
});
