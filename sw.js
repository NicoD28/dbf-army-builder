// sw.js — Service worker du DBF Army Builder.
//
// Rend l'application utilisable hors-ligne : indispensable en club, ou le wifi
// est souvent absent. Ne sert a rien en file:// — la page ne l'enregistre que
// sur http(s).
//
// Strategie : stale-while-revalidate. La reponse en cache part immediatement
// (demarrage instantane, et ca marche sans reseau), pendant qu'une requete
// reseau rafraichit le cache en arriere-plan. Une mise a jour de dbf-armies.js
// sur le serveur est donc visible au chargement SUIVANT.
//
// Pour forcer tous les appareils a repartir d'un cache neuf, incrementer
// CACHE_VERSION : l'ancien cache est supprime a l'activation.

const CACHE_VERSION = "dbf-v1";

const SHELL = [
  "./dbf-list-builder-v9.html",
  "./dbf-catalog.js",
  "./dbf-core.js",
  "./dbf-armies.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      // addAll echoue en bloc si UN fichier manque : on tolere les absences
      // pour qu'une icone oubliee n'empeche pas toute l'installation.
      .then(cache => Promise.all(SHELL.map(url =>
        cache.add(url).catch(err => console.warn("[sw] non mis en cache :", url, err))
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;

  // Laisser passer tout ce qui n'est pas une lecture de notre propre origine.
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_VERSION).then(cache =>
      cache.match(request).then(cached => {
        const fromNetwork = fetch(request)
          .then(response => {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
          })
          .catch(() => cached);          // hors-ligne : on se rabat sur le cache
        return cached || fromNetwork;    // cache d'abord, reseau en arriere-plan
      })
    )
  );
});
