const { test, expect } = require('@playwright/test');

test('homepage positions applied AI alongside financial risk and data analytics with public evidence', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero-title')).toHaveText(/Financial Risk\s*,?\s*Data Analytics\s*&\s*Applied AI/i);
  await expect(page.locator('.hero-intro')).toContainText(/machine learning/i);
  const projects = page.locator('#work .project-grid > article h3');
  await expect(projects).toHaveText(['Global Economic Intelligence 2027', 'IEEE-CIS Fraud Detection', 'Hermes Obsidian Retrieval', 'Hermes Crypto Lab']);
  await expect(page.locator('#skills + .skill-grid article').first()).toContainText('Applied AI');
  await expect(page.locator('#experience .timeline-item').first()).toContainText('retrieval-augmented generation');
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator('#hero-title').evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'hero title at ' + width).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'page at ' + width).toBe(true);
  }
});
