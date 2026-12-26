/* ==========================================================================
   اقرأ وتحدّى — Offline-First Service Worker (Cache-First App Shell)
   Caches all HTML/CSS/JS, cartoon stickers, icons, and optional local audio.
   ========================================================================== */

const CACHE_NAME = 'iqra-w-tahadda-v3';

const APP_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/fonts.css',
  './css/style.css',
  './js/data/curriculum.js',
  './js/engine/storage.js',
  './js/engine/audio.js',
  './js/views/gameplay.js',
  './js/views/teacher.js',
  './js/app.js',
  './assets/stickers/letters.png',
  './assets/stickers/dotless.png',
  './assets/stickers/scrambled.png',
  './assets/stickers/sound.png',
  './assets/stickers/blending.png',
  './assets/stickers/sentences.png',
  './assets/stickers/odd.svg',
  './assets/stickers/mistakes.svg',
  './assets/stickers/trophy.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/fonts/4UaerFhTvxVnHDvUkUiHg8jprP4DM79DLl8I-bKn.woff2',
  './assets/fonts/4UaerFhTvxVnHDvUkUiHg8jprP4DM79DLlEI-Q.woff2',
  './assets/fonts/4UaerFhTvxVnHDvUkUiHg8jprP4DM79DLlQI-bKn.woff2',
  './assets/fonts/4UaerFhTvxVnHDvUkUiHg8jprP4DM9tCLl8I-bKn.woff2',
  './assets/fonts/4UaerFhTvxVnHDvUkUiHg8jprP4DM9tCLlEI-Q.woff2',
  './assets/fonts/4UaerFhTvxVnHDvUkUiHg8jprP4DM9tCLlQI-bKn.woff2',
  './assets/fonts/SLXVc1nY6HkvangtZmpQdkhzfH5lkSscQyyS4J0.woff2',
  './assets/fonts/SLXVc1nY6HkvangtZmpQdkhzfH5lkSscRiyS.woff2',
  './assets/fonts/SLXVc1nY6HkvangtZmpQdkhzfH5lkSscSCyS4J0.woff2',
  './assets/audio/letters/ba_damma.mp3',
  './assets/audio/letters/ta_kasra.mp3',
  './assets/audio/letters/jeem_madd_a.mp3',
  './assets/audio/letters/seen_madd_u.mp3',
  './assets/audio/letters/meem_madd_i.mp3',
  './assets/audio/letters/ra_sukun.mp3',
  './assets/audio/words/bayt.mp3',
  './assets/audio/words/tamr.mp3',
  './assets/audio/words/jamal.mp3',
  './assets/audio/words/qamar.mp3',
  './assets/audio/words/shams.mp3',
  './assets/audio/words/khubz.mp3',
  './assets/audio/words/kataba.mp3',
  './assets/audio/words/qalam.mp3',
  './assets/audio/words/bahr.mp3',
  './assets/audio/words/samak.mp3',
  './assets/audio/words/madrasa.mp3',
  './assets/audio/words/ward.mp3',
  './assets/audio/words/nahr.mp3',
  './assets/audio/words/qalu.mp3',
  './assets/audio/words/sabah.mp3',
  './assets/audio/words/feel.mp3',
  './assets/audio/words/qaraa.mp3',
  './assets/audio/words/kitaab.mp3',
  './assets/audio/words/asfoor.mp3',
  './assets/audio/words/hadeeqa.mp3',
  './assets/audio/odd/ar_odd_sin.mp3',
  './assets/audio/odd/ar_odd_madd_a.mp3',
  './assets/audio/odd/ar_odd_cat.mp3',
  './assets/audio/odd/ar_odd_ta.mp3',
  './assets/audio/sentences/s1.mp3',
  './assets/audio/sentences/s2.mp3',
  './assets/audio/sentences/s3.mp3',
  './assets/audio/sentences/s4.mp3',
  './assets/audio/fr/fr_let_ba.mp3',
  './assets/audio/fr/fr_dot_pain.mp3',
  './assets/audio/fr/fr_scr_chat.mp3',
  './assets/audio/fr/fr_snd_lune.mp3',
  './assets/audio/fr/fr_bld_maman.mp3',
  './assets/audio/fr/fr_odd_1.mp3',
  './assets/audio/fr/fr_snt_1.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req)
        .then(res => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          if (req.mode === 'navigate') return caches.match('./index.html');
        });
    })
  );
});
