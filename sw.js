if (!self.define) {
  let e, t = {};
  const i = (i, r) => (i = new URL(i + ".js", r).href, t[i] || new Promise(t => {
    if ("document" in self) {
      const e = document.createElement("script");
      e.src = i, e.onload = t, document.head.appendChild(e);
    } else e = i, importScripts(i), t();
  }).then(() => {
    let e = t[i];
    if (!e) throw new Error(`Module ${i} didn’t register its module`);
    return e;
  }));
  self.define = (r, n) => {
    const s = e || ("document" in self ? document.currentScript.src : "") || location.href;
    if (t[s]) return;
    let o = {};
    const c = e => i(e, s),
      f = { module: { uri: s }, exports: o, require: c };
    t[s] = Promise.all(r.map(e => f[e] || c(e))).then(e => (n(...e), o));
  }
}

define(["./workbox-1c674fbd"], function (workbox) {
  "use strict";

  // Cache con versión
  const CACHE_NAME = "personas-cache-v2";

  // Precache archivos importantes
  workbox.precacheAndRoute([
    { url: "index.html", revision: "19b06544ff2ea7512ef90d44a007465a" },
    { url: "app.js", revision: "fb3f25e8d4dc89723c2bf06028c903c7" },
    { url: "style.css", revision: "1" }, // agrega tu css
    { url: "manifest.json", revision: "1" },
    { url: "icon-192.png", revision: "1" }
  ], { ignoreURLParametersMatching: [/^utm_/, /^fbclid$/] });

  // Activación: borrar caches antiguos
  self.addEventListener("activate", event => {
    event.waitUntil(
      caches.keys().then(keys => {
        return Promise.all(
          keys.map(key => {
            if (key !== CACHE_NAME) return caches.delete(key);
          })
        );
      })
    );
  });

  // Forzar actualización desde la app
  self.addEventListener("message", event => {
    if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
  });

  // Opcional: fetch handler para actualizar cache dinámicamente
  self.addEventListener("fetch", event => {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request);
      })
    );
  });
});