const CACHE_NAME = "homu-pwa-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./news.html",
  "./meetings.html",
  "./missions.html",
  "./members.html",
  "./history.html",
  "./archive.html",
  "./rules.html",
  "./profile.html",
  "./auth.html",
  "./admin.html",
  "./homu-core.js",
  "./homu-style.css",
  "./manifest.json",
  "./homunculus.jpg",
  "./homu-meet-banner.jpg",
  "./android/launchericon-192x192.png",
  "./android/launchericon-512x512.png"
];

self.addEventListener("install", (event) => {
  // كل ملف يُخزَّن لوحده: فشل ملف واحد (مفقود مثلاً) ما يلغي تخزين الباقي
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((asset) => cache.add(asset)))
    )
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
  const url = data.url || "./";

  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      icon: "./android/launchericon-192x192.png",
      badge: "./android/launchericon-192x192.png",
      tag: tag,
      renotify: true,
      dir: "rtl",
      lang: "ar",
      data: { url }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("navigate" in client && targetUrl) {
          client.navigate(targetUrl).catch(() => {});
        }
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

// الشبكة أولاً، وإذا فشلت (أوفلاين) نرجع للنسخة المخزنة.
// نخزّن أيضاً سكربتات Firebase من gstatic حتى تفتح الصفحات بدون إنترنت.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const cacheable = url.origin === location.origin || url.hostname === "www.gstatic.com";
  if (!cacheable) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (event.request.mode === "navigate") {
          return (await caches.match("./index.html")) || (await caches.match("./"));
        }
        return undefined;
      })
  );
});
