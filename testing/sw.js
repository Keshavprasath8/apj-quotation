const CACHE_NAME = 'quotation-app-v1';

const urlsToCache = [
  './',
  './newindex.html',
  './jspdf.umd.min.js',
  './html2canvas.min.js',
  './Assets/TMSlogo.png',
  './Assets/LOGOss.png'
];

self.addEventListener('install', event => {

  event.waitUntil(

    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))

  );
});

self.addEventListener('fetch', event => {

  event.respondWith(

    caches.match(event.request)
      .then(response => response || fetch(event.request))

  );
});