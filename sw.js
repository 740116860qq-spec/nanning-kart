// 南宁卡丁车在线版离线缓存。
// 赛道资产约 72 MB，GitHub Pages 的 max-age 只有 600 秒，二次访问仍要重下；
// 这里对 assets/ 走「缓存优先」，第二次打开直接从 Cache Storage 读，不再走网络。
//
// 改动资产后必须把 VERSION 加一，否则老玩家会一直拿到旧资产。
const VERSION = 'v1';
const CACHE = 'nks-assets-' + VERSION;

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('nks-assets-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

// 资产文件名固定（collision.bin / vis/*.bin），所以只能靠 VERSION 判断新旧；
// 带内容哈希的 JS/CSS 天然不可变，可以放心缓存优先。
function isImmutable(url) {
  return /\/assets\//.test(url.pathname) || /\/assets\/[^/]+\.[0-9a-f]{8}\.(js|css)$/.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (isImmutable(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  // 页面与入口脚本：网络优先，断网时回退缓存，保证能离线进入。
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
