/* SPDX-License-Identifier: AGPL-3.0-or-later */
'use strict';
const CACHE_NAME = 'developer-world-shell-v0.5.0';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './dw-logo.svg',
  './dw-mark.svg',
  './favicon.svg',
  './contributors.html',
  './projects.html',
  './projects.js',
  './projects-core.js',
  './projects-ui_new.js',
  './validate_new.html',
  './validate_new.js',
  './project_new.html',
  './project_new.js',
  './projects.json',
  './project-manifest.schema.json'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
// Network-first: Developer World is an online platform, so visitors with a connection always get the
// freshest files and data. The cache is only a convenience fallback for flaky or missing connections.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request).then((response) => {
      if (response && response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(request, { ignoreSearch: request.mode === 'navigate' });
      if (cached) return cached;
      return request.mode === 'navigate' ? (await caches.match('./index.html')) || Response.error() : Response.error();
    })
  );
});
