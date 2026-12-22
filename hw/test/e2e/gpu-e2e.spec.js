// C1 · GPU mode end to end: the first 10 items of ORDER from the hidden set go through the web,
// the Dispatcher, NGINX on the rented machine and the trained model on both GPUs.
// Run once with the web in AI_MODE=gpu:  npx playwright test gpu-e2e.spec.js  (images in ./gpu/, not committed)
const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { reset, loginOk, waitFinal } = require('./helpers');

const DIR = path.join(__dirname, 'gpu');
const ORDER10 = JSON.parse(fs.readFileSync(path.join(DIR, 'order10.json'), 'utf8'));

test('GPU-E2E first 10 of ORDER through the web', async ({ page, request }) => {
  test.setTimeout(180000);
  await reset(request);
  await loginOk(page, 'staff1');
  await page.goto('/submit');
  await page.getByTestId('submit-files').setInputFiles(ORDER10.map((f) => path.join(DIR, f)));
  await page.getByTestId('submit-send').click();
  await page.waitForURL(/\/results/);
  const rows = await waitFinal(page, 10, 120000);
  const stamp = await page.getByTestId('build-stamp').innerText();
  expect(stamp).toContain('hw-37a-qc99yz');
  expect(stamp).toContain('gpu');
  expect(stamp).toContain('67244243');
  expect(rows.every((r) => r['request-id'])).toBe(true);
  await page.waitForTimeout(2500);
  fs.writeFileSync(path.join(DIR, 'e2e-rows.json'), JSON.stringify({ stamp, rows }, null, 1));
});
