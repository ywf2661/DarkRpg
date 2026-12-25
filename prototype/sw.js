// 홈 화면 앱용. 그림: 저장해 둔 것을 바로 보여 주고 뒤에서 새 파일을 받아 다음 실행 때 씀(바뀐 그림은 두 번째 실행부터 보임)
// 나머지(게임 코드, 소리): 항상 네트워크에서 최신 파일을 받고, 실패하면(오프라인) 마지막으로 받은 파일을 씀
const CACHE = 'darkrpg-2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('darkrpg').then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const fresh = fetch(e.request).then(r => {
    if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r;
  });
  const saved = () => caches.open(CACHE).then(c => c.match(e.request));
  if (/\.(png|webp|jpg)$/.test(new URL(e.request.url).pathname)) {
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith(saved().then(r => r || fresh));
  } else e.respondWith(fresh.catch(saved));
});
