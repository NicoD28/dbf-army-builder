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

// CacheStorage est partage par toute l'ORIGINE, pas par la portee du worker :
// sur nicod28.github.io, tous les projets GitHub Pages du compte s'y melangent.
// La purge ne doit donc viser que nos propres caches, d'ou le prefixe.
//
// v2 : repart d'un cache neuf pour purger les installations piegees par
// l'absence de waitUntil (voir le gestionnaire fetch plus bas).
const CACHE_PREFIX = "dbf-";
const CACHE_VERSION = CACHE_PREFIX + "v2";

// NOTE : ce fichier ne touche QUE CacheStorage. Les armees enregistrees vivent
// dans localStorage (cle dbf_army_library_v1, cf. dbf-core.js), une API
// separee qu'aucun caches.delete() ne peut atteindre. Ne jamais ajouter
// d'acces au stockage ici.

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
        keys
          .filter(k => k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_VERSION)
          .map(k => caches.delete(k))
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
        // "no-cache" force une revalidation conditionnelle aupres du serveur
        // (If-None-Match). Sans ca, GitHub Pages renvoie Cache-Control:
        // max-age=600 et cette requete d'arriere-plan pouvait etre satisfaite
        // par le cache HTTP du navigateur, donc reconduire la version perimee.
        const fromNetwork = fetch(request, { cache: "no-cache" })
          .then(response => {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
          })
          .catch(() => cached);          // hors-ligne : on se rabat sur le cache

        // waitUntil est INDISPENSABLE : sans lui, le navigateur peut arreter le
        // service worker des que la reponse du cache est delivree, ce qui tue la
        // requete en vol avant son cache.put. La mise a jour n'arrivait alors
        // jamais — recharger ne changeait rien, surtout sur mobile ou les
        // workers sont arretes agressivement pour economiser la batterie.
        event.waitUntil(fromNetwork);

        return cached || fromNetwork;    // cache d'abord, reseau en arriere-plan
      })
    )
  );
});
