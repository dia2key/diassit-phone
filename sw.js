// 디아씻 폰 앱 알림 (2026-12-10): 앱이 닫혀 있어도 PC 디아씻이 보낸 웹 푸시를 알림으로 띄운다.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { t: "디아씻", b: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.t || "디아씻", {
    body: d.b || "", icon: "icon192.png", badge: "icon192.png",
    tag: "diassit-" + (d.s || "x"), renotify: true, requireInteraction: true,
    vibrate: [300, 120, 300, 120, 300], data: { s: d.s || "" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow("./index.html?home=1");
  })());
});
