/* Service worker — cài vào máy, mở nhanh (app shell) + nhận thông báo đẩy khi app đóng.
   Dữ liệu (gọi tới Apps Script) luôn lấy qua mạng, không cache. */

/* Firebase Cloud Messaging — hiện thông báo khi app đóng hẳn / chạy nền */
try{
  importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
  firebase.initializeApp({
    apiKey:"AIzaSyAwTw3s0WNFhzLXE9RsfQmwMXl82WTZJaY",
    authDomain:"tien-do-vitamin.firebaseapp.com",
    projectId:"tien-do-vitamin",
    storageBucket:"tien-do-vitamin.firebasestorage.app",
    messagingSenderId:"246721736176",
    appId:"1:246721736176:web:d1eba6810856cb822a0135"
  });
  firebase.messaging();
}catch(e){ /* không có mạng tới gstatic thì bỏ qua, app vẫn chạy */ }

var CACHE = "vtm-tiendo-v26";
var ASSETS = [
  "./", "./index.html", "./manifest.json",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./favicon-32.png"
];

self.addEventListener("install", function(e){
  // cache:"reload" để không dính bản cũ trình duyệt còn giữ tạm (GitHub cho giữ 10 phút)
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS.map(function(u){ return new Request(u,{cache:"reload"}); })); }).catch(function(){}));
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
  if (u.indexOf("gstatic") > -1 || u.indexOf("googleapis") > -1 || u.indexOf("firebase") > -1) return; // phông + firebase: mạng
  // Trang chính: có mạng thì luôn lấy bản mới nhất, mất mạng mới dùng bản lưu
  if (e.request.mode === "navigate" || /\/(index\.html)?(\?.*)?$/.test(u)) {
    e.respondWith(
      fetch(e.request, {cache:"no-store"}).then(function(r){
        if (r && r.ok) { var cp = r.clone(); caches.open(CACHE).then(function(c){ c.put("./index.html", cp); }); }
        return r;
      }).catch(function(){
        return caches.match(e.request).then(function(r){ return r || caches.match("./index.html"); });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function(r){ return r || fetch(e.request); })
  );
});
