const CACHE = "become-muslim-offline-8";
// Kept across site updates, so the voice model downloads only once.
const MODELS = "become-muslim-voice-nvidia-1";
const SHELL = [
  "./",
  "./tr.html",
  "./privacy.html",
  "./privacy-tr.html",
  "./about.html",
  "./about-tr.html",
  "./journey.js",
  "./lessons.js",
  "./practice-art.js?v=2",
  "./practice.js?v=2",
  "./practice.css?v=2",
  "./washing.webp",
  "./practice-audio/clips.json",
  "./practice-audio/ar.bin",
  "./practice-audio/tr.bin",
  "./practice-audio/en.bin",
  "./pattern.svg",
  "./bosphorus.webp",
  "./index.html",
  "./home.css?v=3",
  "./guide.js?v=2",
  "./declaration.js?v=3",
  "./model-worker.js?v=nvidia-1",
  "./icon.svg",
  "./icon-180.png",
  "./fonts/NotoKufiArabic-n-300_800-arabic.woff2",
  "./fonts/NotoKufiArabic-n-300_800-latin-ext.woff2",
  "./fonts/NotoKufiArabic-n-300_800-latin.woff2",
  "./fonts/Outfit-n-300_700-latin-ext.woff2",
  "./fonts/Outfit-n-300_700-latin.woff2",
  "./NOTICE",
  "./lucide-license.txt",
  "./licenses/OFL-FONTS.txt",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(SHELL.map((url) => new Request(url, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  );
});
// Remove voice models and runtime files saved by earlier versions.
async function removeOldModels() {
  for (const name of await caches.keys()) {
    const cache = await caches.open(name);
    for (const request of await cache.keys())
      if (/whisper|moonshine|tilawi|\.jsep\./i.test(request.url))
        await cache.delete(request);
  }
}
self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      removeOldModels().catch(() => {}),
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter(
                (key) =>
                  /^become-muslim-(offline|voice)-/.test(key) &&
                  key !== CACHE &&
                  key !== MODELS,
              )
              .map((key) => caches.delete(key)),
          ),
        ),
      self.clients.claim(),
    ]),
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== "GET")
    return;
  const immutable =
    url.pathname.includes("/models/") || url.pathname.includes("/vendor/");
  event.respondWith(
    (async () => {
      const cache = await caches.open(immutable ? MODELS : CACHE);
      if (immutable || url.pathname.includes("/practice-audio/")) {
        const saved = await cache.match(event.request);
        if (saved) return saved;
      }
      try {
        const response = await fetch(
          event.request,
          immutable ? {} : { cache: "no-cache" },
        );
        if (response.ok)
          await cache.put(event.request, response.clone()).catch(() => {});
        return response;
      } catch (error) {
        const saved = await cache.match(event.request);
        if (saved) return saved;
        throw error;
      }
    })(),
  );
});
