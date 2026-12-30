const CACHE_NAME = "math-games-v20";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./covers/ten-frame.jpg",
  "./covers/animal-race.jpg",
  "./covers/multiplication-shop.jpg",
  "./covers/multiplication-bingo.jpg",
  "./covers/vehicle-math.jpg",
  "./covers/directed-numbers.jpg",
  "./covers/equation-tower-defense.jpg",
  "./covers/equation-attorney.jpg",
  "./covers/atlantis-mensuration-escape.jpg",
  "./covers/locus-dalgona.jpg",
  "./covers/math-escape-room.jpg",
  "./P1/ten-frame-math/",
  "./P1/ten-frame-math/index.html",
  "./P2/animal-race-math/",
  "./P2/animal-race-math/index.html",
  "./P2/multiplication-shop/",
  "./P2/multiplication-shop/index.html",
  "./P2/multiplication-bingo/",
  "./P2/multiplication-bingo/index.html",
  "./P2/vehicle-math/",
  "./P2/vehicle-math/index.html",
  "./P2/vehicle-math/train/",
  "./P2/vehicle-math/train/index.html",
  "./P2/vehicle-math/parking/",
  "./P2/vehicle-math/parking/index.html",
  "./P2/vehicle-math/toll/",
  "./P2/vehicle-math/toll/index.html",
  "./P2/vehicle-math/race/",
  "./P2/vehicle-math/race/index.html",
  "./P2/vehicle-math/assets/hub-header.jpg",
  "./P2/vehicle-math/assets/card-train.jpg",
  "./P2/vehicle-math/assets/card-parking.jpg",
  "./P2/vehicle-math/assets/card-toll.jpg",
  "./P2/vehicle-math/assets/card-race.jpg",
  "./P2/vehicle-math/assets/train-bg.jpg",
  "./P2/vehicle-math/assets/loco.png",
  "./P2/vehicle-math/assets/conductor.png",
  "./P2/vehicle-math/assets/car-blue.png",
  "./P2/vehicle-math/assets/car-yellow.png",
  "./P2/vehicle-math/assets/car-red.png",
  "./P2/vehicle-math/assets/animal-bear.png",
  "./P2/vehicle-math/assets/animal-bunny.png",
  "./P2/vehicle-math/assets/animal-cat.png",
  "./P2/vehicle-math/assets/animal-puppy.png",
  "./P2/vehicle-math/assets/animal-fox.png",
  "./P2/vehicle-math/assets/animal-panda.png",
  "./P2/vehicle-math/assets/parking-bg.jpg",
  "./P2/vehicle-math/assets/parking-marshal.png",
  "./P2/vehicle-math/assets/veh-police.png",
  "./P2/vehicle-math/assets/veh-firetruck.png",
  "./P2/vehicle-math/assets/veh-ambulance.png",
  "./P2/vehicle-math/assets/veh-bus.png",
  "./P2/vehicle-math/assets/veh-icecream.png",
  "./P2/vehicle-math/assets/veh-excavator.png",
  "./P2/vehicle-math/assets/veh-taxi.png",
  "./P2/vehicle-math/assets/veh-sportscar.png",
  "./P2/vehicle-math/assets/veh-opentopbus.png",
  "./P2/vehicle-math/assets/toll-booth.png",
  "./P2/vehicle-math/assets/rear-police.png",
  "./P2/vehicle-math/assets/rear-firetruck.png",
  "./P2/vehicle-math/assets/rear-ambulance.png",
  "./P2/vehicle-math/assets/rear-bus.png",
  "./P2/vehicle-math/assets/rear-taxi.png",
  "./P2/vehicle-math/assets/rear-sportscar.png",
  "./P2/vehicle-math/assets/race-red.png",
  "./P2/vehicle-math/assets/race-blue.png",
  "./P2/vehicle-math/assets/race-trophy.png",
  "./S1/directed-numbers/",
  "./S1/directed-numbers/index.html",
  "./S2/equation-tower-defense/",
  "./S2/equation-tower-defense/index.html",
  "./S2/equation-attorney/",
  "./S2/equation-attorney/index.html",
  "./S2/equation-attorney/assets/courtroom-bg.jpg",
  "./S2/equation-attorney/assets/attorney.png",
  "./S2/equation-attorney/assets/culprit.png",
  "./S2/equation-attorney/assets/judge.png",
  "./S4/atlantis-mensuration-escape/",
  "./S4/atlantis-mensuration-escape/index.html",
  "./S4/atlantis-mensuration-escape/assets/room1-airlock.jpg",
  "./S4/atlantis-mensuration-escape/assets/room2-crystalhall.jpg",
  "./S4/atlantis-mensuration-escape/assets/room3-escapevault.jpg",
  "./S4/atlantis-mensuration-escape/assets/victory-surface.jpg",
  "./S5/locus-dalgona/",
  "./S5/locus-dalgona/index.html",
  "./Cross-Grade/math-escape-room/",
  "./Cross-Grade/math-escape-room/index.html",
  "./Cross-Grade/math-escape-room/assets/room1-library.jpg",
  "./Cross-Grade/math-escape-room/assets/room2-lab.jpg",
  "./Cross-Grade/math-escape-room/assets/room3-clocktower.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first (bypassing HTTP max-age cache) for HTML so iPad PWA gets updates immediately when online,
  // while still working offline from cache.
  const isHTML =
    request.mode === "navigate" ||
    (request.headers.get("accept") || "").includes("text/html");

  if (isHTML) {
    event.respondWith(
      fetch(request, { cache: "no-cache" })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Cache-first with background refresh for icons and static assets
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
