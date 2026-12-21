const { chromium } = require('/usr/lib/node_modules/@playwright/mcp/node_modules/playwright-core') ;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  await ctx.addCookies([{ name: 'sg_session', value: 'reviewertokenreviewertokenreviewer0', url: 'http://127.0.0.1:34871' }]);
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:34871/results');
  const row = () => p.locator('[data-testid="result-row"][data-item="img_0311.jpg"]');
  console.log('before', await row().getAttribute('data-status'), await row().getAttribute('data-original-status'));
  for (const reason of ['123456789', '1234567890']) {
    await row().getByTestId('override-open').click();
    await p.getByTestId('override-status').selectOption('ALERT');
    await p.getByTestId('override-reason').fill(reason);
    await p.getByTestId('override-submit').click();
    await p.waitForLoadState('networkidle');
    const err = await p.getByTestId('override-error').count() ? await p.getByTestId('override-error').innerText() : '(no dialog)';
    console.log(reason.length, 'chars → error:', JSON.stringify(err), 'status:', await row().getAttribute('data-status'), 'orig:', await row().getAttribute('data-original-status'), 'url:', p.url());
    if (err !== '(no dialog)') { await p.goto('http://127.0.0.1:34871/results'); }
  }
  await row().getByTestId('override-open').click();
  await p.getByTestId('override-status').selectOption('OK');
  await p.getByTestId('override-reason').fill('ตรวจซ้ำแล้วปกติดี 11');
  await p.getByTestId('override-submit').click();
  await p.waitForLoadState('networkidle');
  console.log('third: status', await row().getAttribute('data-status'), 'orig', await row().getAttribute('data-original-status'));
  console.log('build-stamp:', await p.getByTestId('build-stamp').innerText());
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
