// GPU scenes for gpu-load.gif / gpu-failover.gif: admin1 watches /telemetry while staff1 keeps sending
// hidden-set images through the web (AI_MODE=gpu). DURATION_S and SCENE come from the environment.
const { test } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { loginOk } = require('./helpers');

const DIR = path.join(__dirname, 'gpu');
const SCENE = process.env.SCENE || 'load';
const DURATION_S = Number(process.env.DURATION_S || 30);
const IMAGES = fs.readdirSync(path.join(DIR, 'all')).filter((f) => f.endsWith('.jpg'));

test(`GPU-${SCENE} telemetry`, async ({ page, baseURL }) => {
  test.setTimeout((DURATION_S + 60) * 1000);
  const lr = await fetch(new URL('/api/login', baseURL), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: 'staff1', password: 'Hw-test-pass' }) });
  const cookie = (lr.headers.get('set-cookie') || '').split(';')[0];
  await loginOk(page, 'admin1');
  await page.goto('/telemetry');
  const t0 = new Date().toISOString();
  fs.writeFileSync(path.join(DIR, `${SCENE}-start.txt`), t0);
  let k = 0;
  const end = Date.now() + DURATION_S * 1000;
  while (Date.now() < end) {
    const form = new FormData();
    for (let i = 0; i < 10; i++) { const f = IMAGES[k++ % IMAGES.length]; form.append('files', new Blob([fs.readFileSync(path.join(DIR, 'all', f))], { type: 'image/jpeg' }), f); }
    await fetch(new URL('/api/batches', baseURL), { method: 'POST', headers: { cookie }, body: form }).catch(() => {});
    for (let i = 0; i < 2; i++) { await page.waitForTimeout(1500); await page.reload(); }
  }
});
