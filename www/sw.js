// Timekeeper: service worker לעבודה בלי אינטרנט (בגרסת האתר בלבד; באפליקציה לאנדרואיד כל הקבצים כבר בפנים).
// כשמשנים קבצים באתר, מעלים את מספר הגרסה כדי שהמכשירים יורידו את החדשים.
const VERSION = "stamps-v9";
const TILES = "stamps-tiles";
const MAX_TILES = 3000; // בערך 60MB לכל היותר

const CORE = [
  "./", "index.html", "i18n.js", "config.js", "manifest.webmanifest",
  "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png",
  "lib/maplibre-gl.js", "lib/maplibre-gl.css", "lib/exifr-lite.umd.js", "lib/jszip.min.js",
  "lib/ofm-liberty.json", "lib/mapbox-gl-rtl-text.js",
  "fonts/fonts.css",
  "fonts/AmaticSC-700-hebrew.woff2", "fonts/AmaticSC-700-latin.woff2",
  "fonts/FrankRuhlLibre-500-hebrew.woff2", "fonts/FrankRuhlLibre-500-latin.woff2",
  "fonts/Rubik-300-hebrew.woff2", "fonts/Rubik-300-latin.woff2",
  "samples/sample-1797161.jpg", "samples/sample-1631665.jpg",
  "countries.json", "places.json",
  "sheets/s0_0_0.jpg", "sheets/s1_0_0.jpg", "sheets/s2_0_0.jpg", "sheets/s3_0_0.jpg",
];

// הגלובוס המפורט (כ-5MB) יורד ברקע אחרי ההתקנה
const LATER = [];
for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) LATER.push(`sheets/s4_${x}_${y}.jpg`);
for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) LATER.push(`sheets/s5_${x}_${y}.jpg`);

// תמונות הלוויין (Sentinel-2 cloudless 2016, רישיון CC BY 4.0) ומפת הרחובות (OpenFreeMap, נתוני OpenStreetMap)
// נשמרות אחרי שרואים אותן, כך שמקומות שכבר ביקרת בהם במפה זמינים גם בלי רשת.
// תמונות הלוויין החדות של Esri (עם מפתח) לא נשמרות, לפי תנאי השימוש שלהן.
const TILE_HOSTS = ["tiles.maps.eox.at", "tiles.openfreemap.org"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== TILES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => {
        caches.open(VERSION).then(async (c) => {
          for (const u of LATER) if (!(await c.match(u))) await c.add(u).catch(() => {});
        });
      }),
  );
});

let trimming = false;
async function trimTiles() {
  if (trimming) return;
  trimming = true;
  try {
    const c = await caches.open(TILES);
    const keys = await c.keys();
    for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
  } finally {
    trimming = false;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) caches.open(VERSION).then((c) => c.put("index.html", res.clone()));
          return res;
        })
        .catch(() => caches.match("index.html", { ignoreSearch: true })),
    );
    return;
  }

  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(VERSION).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  if (TILE_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.open(TILES).then(async (c) => {
        const hit = await c.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) {
          c.put(req, res.clone()).then(trimTiles);
        }
        return res;
      }),
    );
  }
  // כל השאר (גבהים, Esri) עובר ישר לרשת
});
