// Ayudante mínimo de la app de Disco: deja que el celular la instale.
// No guarda nada en el celular: todo se sigue cargando de internet.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
