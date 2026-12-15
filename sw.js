const CACHE_NAME = "homu-pwa-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./homunculus.jpg",
  "./homu-meet-banner.jpg",
  "./.well-known/assetlinks.json",
  "./android/launchericon-192x192.png",
  "./android/launchericon-512x512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "HOMU_ADMIN_ALERT") return;

  const title = data.title || "إعلان جديد من إدارة Homu";
  const body = data.body || "تم نشر خبر أو تحديث جديد في Homunculus Baghdad.";
  const tag = data.tag || "homu-admin-update";

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      icon: "./android/launchericon-192x192.png",
      badge: "./android/launchericon-192x192.png",
      tag: tag,
      renotify: true,
      dir: "rtl",
      lang: "ar",
      data: { url: "./" }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin === location.origin) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
  }
});
