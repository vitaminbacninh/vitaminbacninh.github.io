/* Service worker tối giản: cho phép cài app lên màn hình chính. Không lưu đệm, mọi thứ lấy qua mạng. */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
