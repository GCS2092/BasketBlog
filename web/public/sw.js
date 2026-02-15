// Service worker minimal pour permettre l'installation PWA (critère Chrome)
const CACHE_NAME = "basketblog-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Pass-through : pas de cache forcé, nécessaire pour que le navigateur propose "Installer"
  event.respondWith(fetch(event.request));
});
