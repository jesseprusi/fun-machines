const APP_VERSION = '0.6.0-basketball.9';
const IS_PREVIEW = new URL(self.registration.scope).pathname.includes('/rc/');
const CACHE_PREFIX = IS_PREVIEW ? 'fm-preview-' : 'fun-machines-prod-';
const CACHE_NAME = `${CACHE_PREFIX}${APP_VERSION}`;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css?v=0.6.0-basketball.9",
  "./app.js?v=0.6.0-basketball.9",
  "./manifest.webmanifest",
  "./assets/A1.png",
  "./assets/A2.png",
  "./assets/A3.png",
  "./assets/A4.png",
  "./assets/A5.png",
  "./assets/A6.png",
  "./assets/B1.png",
  "./assets/B2.png",
  "./assets/B3.png",
  "./assets/B4.png",
  "./assets/B5.png",
  "./assets/B6.png",
  "./assets/C1.png",
  "./assets/C2.png",
  "./assets/C3.png",
  "./assets/C4.png",
  "./assets/C5.png",
  "./assets/C6.png",
  "./assets/P1.png",
  "./assets/P10.png",
  "./assets/P11.png",
  "./assets/P12.png",
  "./assets/P2.png",
  "./assets/P3.png",
  "./assets/P4.png",
  "./assets/P5.png",
  "./assets/P6.png",
  "./assets/P7.png",
  "./assets/P8.png",
  "./assets/P9.png",
  "./assets/coke_machine.png",
  "./assets/icon-180.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/pepsi_machine.png",
  "./assets/Yodel.m4a",
  "./assets/bowling-strike.wav",
  "./assets/basketball.png",
  "./assets/basketball-crowd-countdown.mp3",
  "./assets/race/butterfly-karner-blue.jpg",
  "./assets/race/IMAGE_CREDITS.md",
  "./assets/race/butterfly-monarch.jpg",
  "./assets/race/butterfly-painted-lady.jpg",
  "./assets/race/butterfly-swallowtail.jpg",
  "./assets/race/butterfly-white.jpg",
  "./assets/race/horse-black.jpg",
  "./assets/race/horse-chestnut.jpg",
  "./assets/race/horse-gold.jpg",
  "./assets/race/horse-paint.jpg",
  "./assets/race/horse-white.jpg",
  "./assets/race/host-drew-close.jpg",
  "./assets/race/host-ellen-close.jpg",
  "./assets/race/host-pat-close.jpg",
  "./assets/race/host-ryan-close.jpg",
  "./assets/race/host-vanna-close.jpg",
  "./assets/race/machine-7up.jpg",
  "./assets/race/machine-aquafina.jpg",
  "./assets/race/machine-coke.jpg",
  "./assets/race/machine-drpepper.jpg",
  "./assets/race/machine-pepsi.jpg",
  "./assets/race/paw-chase.jpg",
  "./assets/race/paw-marshall.jpg",
  "./assets/race/paw-ryder.jpg",
  "./assets/race/paw-skye.jpg",
  "./assets/race/paw-zuma.jpg",
  "./assets/popup_coke.png",
  "./assets/popup_coke_zero.png",
  "./assets/popup_crush.png",
  "./assets/popup_dasani.png",
  "./assets/popup_diet_coke.png",
  "./assets/popup_diet_pepsi.png",
  "./assets/popup_dr_pepper.png",
  "./assets/popup_gatorade.png",
  "./assets/popup_mellow_yellow.png",
  "./assets/popup_mountain_dew.png",
  "./assets/popup_mountain_dew_zero.png",
  "./assets/popup_pepsi.png",
  "./assets/popup_pepsi_zero.png",
  "./assets/popup_sprite.png",
  "./assets/wheel-photo.png",
  "./assets/wheel-wedges/wedge-00.png",
  "./assets/wheel-wedges/wedge-01.png",
  "./assets/wheel-wedges/wedge-02.png",
  "./assets/wheel-wedges/wedge-03.png",
  "./assets/wheel-wedges/wedge-04.png",
  "./assets/wheel-wedges/wedge-05.png",
  "./assets/wheel-wedges/wedge-06.png",
  "./assets/wheel-wedges/wedge-07.png",
  "./assets/wheel-wedges/wedge-08.png",
  "./assets/wheel-wedges/wedge-09.png",
  "./assets/wheel-wedges/wedge-10.png",
  "./assets/wheel-wedges/wedge-11.png",
  "./assets/wheel-wedges/wedge-12.png",
  "./assets/wheel-wedges/wedge-13.png",
  "./assets/wheel-wedges/wedge-14.png",
  "./assets/wheel-wedges/wedge-15.png",
  "./assets/wheel-wedges/wedge-16.png",
  "./assets/wheel-wedges/wedge-17.png",
  "./assets/wheel-wedges/wedge-18.png",
  "./assets/wheel-wedges/wedge-19.png",
  "./assets/wheel-wedges/wedge-20.png",
  "./assets/wheel-wedges/wedge-21.png",
  "./assets/wheel-wedges/wedge-22.png",
  "./assets/wheel-wedges/wedge-23.png"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  const isAppShell = /\/(styles\.css|app\.js|manifest\.webmanifest)$/.test(url.pathname);
  if (isAppShell) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
