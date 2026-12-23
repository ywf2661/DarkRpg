// 홈 화면 앱용: 항상 네트워크에서 최신 파일을 받고, 실패하면(오프라인) 마지막으로 받은 파일을 씀
const CACHE = 'darkrpg';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r;
  }).catch(() => caches.match(e.request)));
});
