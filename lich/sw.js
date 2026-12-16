/* Lịch: (1) giữ sẵn khung app trong máy để mở ra là thấy ngay, không chờ mạng;
   (2) nhận thông báo nhắc việc (Web Push). Máy chủ chỉ "gõ cửa", nội dung chữ máy tự hỏi lại ngay sau đó. */
var API = "https://script.google.com/macros/s/AKfycbx_NyKfxgTSXEImnwtHHNJ5SuR-M3kRewOqDPOH551LpakorU9TxIkZjfo7xEZ6QWhv/exec";

/* Tên kho luôn bắt đầu "lich-": cùng tên miền còn app khác, không được đụng kho của họ. */
var KHUNG = "lich-khung-v1", PHONG = "lich-phong-v1";
var FILE = ["./", "manifest.json", "icon-192.png", "favicon-32.png", "apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(KHUNG).then(function (c) {
    return Promise.all(FILE.map(function (f) {
      var u = new URL(f, self.registration.scope).href;
      return fetch(u, { cache: "no-cache" }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
    }));
  }).catch(function () {}));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("lich-") === 0 && k !== KHUNG && k !== PHONG; })
      .map(function (k) { return caches.delete(k); }));
  }).catch(function () {}).then(function () { return self.clients.claim(); }));
});

/* Trả ngay bản trong máy, đồng thời lấy bản mới cất sẵn cho lần mở sau. Dữ liệu lịch không đi qua đây. */
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  var u = new URL(r.url), goc = new URL(self.registration.scope);

  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(PHONG).then(function (c) {
      return c.match(r.url, { ignoreVary: true }).then(function (cu) {
        return cu || fetch(r).then(function (m) { if (m.ok) e.waitUntil(c.put(r.url, m.clone())); return m; });
      });
    }));
    return;
  }

  if (u.origin !== goc.origin || u.pathname.indexOf(goc.pathname) !== 0) return;
  var ten = u.pathname.slice(goc.pathname.length);
  if (r.mode === "navigate" && ten === "index.html") ten = "";
  if (FILE.indexOf(ten || "./") < 0) return;
  var khoa = goc.href + ten;   /* không cất phần ?k=... */

  var kho = caches.open(KHUNG).then(function (c) {
    return c.match(khoa, { ignoreVary: true }).then(function (cu) { return { c: c, cu: cu }; });
  });
  var moi = kho.then(function (o) {
    return fetch(khoa, { cache: "no-cache" }).then(function (m) {
      if (m.ok && !m.redirected) return o.c.put(khoa, m.clone()).then(function () { return m; });
      return m;
    });
  });
  e.respondWith(kho.then(function (o) { return o.cu || moi; }));
  e.waitUntil(moi.catch(function () {}));
});

function hien() {
  var chung = { t: "Lịch", b: "Có việc sắp tới giờ. Mở app Lịch để xem." };
  return self.registration.pushManager.getSubscription().then(function (s) {
    if (!s) return chung;
    var ac = new AbortController(), tm = setTimeout(function () { ac.abort(); }, 6000);
    return fetch(API + "?op=nhac&e=" + encodeURIComponent(s.endpoint) + "&_=" + Date.now(), { signal: ac.signal, cache: "no-store" })
      .then(function (r) { clearTimeout(tm); return r.json(); })
      .then(function (d) { return d && d.ok ? d : chung; });
  }).catch(function () { return chung; }).then(function (d) {
    return self.registration.showNotification(d.t || chung.t, {
      body: d.b || "", tag: "lich-nhac", renotify: true, icon: "icon-192.png", badge: "favicon-32.png"
    });
  });
}

self.addEventListener("push", function (e) { e.waitUntil(hien()); });

self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) { if ("focus" in l[i]) return l[i].focus(); }
    return self.clients.openWindow(self.registration.scope);
  }));
});
