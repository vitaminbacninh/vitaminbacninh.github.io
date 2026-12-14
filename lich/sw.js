/* Lịch: nhận thông báo nhắc việc (Web Push). Máy chủ chỉ "gõ cửa", nội dung chữ máy tự hỏi lại ngay sau đó. */
var API = "https://script.google.com/macros/s/AKfycbx_NyKfxgTSXEImnwtHHNJ5SuR-M3kRewOqDPOH551LpakorU9TxIkZjfo7xEZ6QWhv/exec";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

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
