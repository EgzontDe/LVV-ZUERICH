// Service worker of VV Pika Zürich: shows push notifications and opens the app when one is tapped.
// (No offline cache: the app always loads the newest version from the server.)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || "VV Pika Zürich", {
    body: d.body || "",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: d.tag,
    data: { tab: d.tab || "home" },
    lang: "sq",
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = "/?tab=" + encodeURIComponent((e.notification.data && e.notification.data.tab) || "home");
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (new URL(c.url).origin === self.location.origin) {
        c.postMessage({ type: "open-tab", tab: e.notification.data && e.notification.data.tab });
        return c.focus();
      }
    }
    return self.clients.openWindow(url);
  })());
});
