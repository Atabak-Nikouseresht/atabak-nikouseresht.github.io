const { test, expect } = require('@playwright/test');

const url = '/projects/global-economic-intelligence/';

test('research project page has no overflow or accessibility violations at key widths in both themes', async ({ page }) => {
  const axePath = require.resolve('axe-core');
  for (const theme of ['dark', 'light']) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(url);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${theme} ${width}`).toBe(true);
    }
    await page.addScriptTag({ path: axePath });
    const violations = await page.evaluate(async () => (await window.axe.run()).violations.map(v => `${v.id}: ${v.nodes.map(n => n.target).join(' ')}`));
    expect(violations, theme).toEqual([]);
  }
});

test('research project page images decode, section links resolve and controls are touch sized', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url);
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  for (const link of await page.locator('.case-toc a').all()) {
    await expect(page.locator(await link.getAttribute('href'))).toHaveCount(1);
  }
  for (const link of await page.locator('.gei-doc .text-link, .case-actions a').all()) {
    expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
});

test('browser dashboard controls work and it requests nothing from the network', async ({ page }) => {
  const errors = [], external = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', r => { if (!/^(data:|blob:|http:\/\/127\.0\.0\.1)/.test(r.url())) external.push(r.url()); });
  await page.goto(url);
  await page.locator('a[href="/projects/global-economic-intelligence/dashboard/"]').click();
  await expect(page.locator('#breakeven')).toContainText('about 135 bp');
  const main = page.locator('main');
  for (const id of ['#firm', '#scenario', '#measure', '#economy']) {
    const select = page.locator(id);
    const values = await select.locator('option').evaluateAll(o => o.map(x => x.value));
    expect(values.length, id).toBeGreaterThan(1);
    const before = await main.innerText();
    await select.selectOption(values[values.length - 1]);
    expect(await main.innerText(), `${id} changes the view`).not.toBe(before);
  }
  await page.locator('#firm').selectOption({ index: 2 });
  await page.locator('#reset').click();
  await expect(page.locator('#firm')).toHaveJSProperty('selectedIndex', 0);
  await expect(page.locator('#scenario')).toHaveJSProperty('selectedIndex', 0);
  const publisher = page.locator('#publishers input').first();
  const before = await main.innerText();
  await publisher.click();
  expect(await main.innerText()).not.toBe(before);
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});
