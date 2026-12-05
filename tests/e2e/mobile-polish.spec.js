const { test, expect } = require('@playwright/test');

test('mobile hero shows identity, portrait, specialization and primary actions before projects without wasted height', async ({ page }) => {
  for (const theme of ['dark','light']) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 375, 390, 430, 540, 760]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto('/');
      const g = await page.evaluate(() => {
        const rect = s => document.querySelector(s).getBoundingClientRect().toJSON();
        return { hero:rect('.hero'), name:rect('.hero-name'), portrait:rect('.hero-portrait'), title:rect('#hero-title'), actions:rect('.hero-actions'), work:rect('#work'), width:document.documentElement.scrollWidth };
      });
      expect(g.portrait.top, 'portrait near identity at '+width).toBeLessThanOrEqual(g.name.bottom);
      expect(g.portrait.bottom, 'portrait before headline at '+width).toBeLessThanOrEqual(g.title.top+1);
      expect(g.hero.height, 'compact mobile hero at '+width).toBeLessThanOrEqual(width===320?730:680);
      expect(g.actions.bottom, 'CTA above fold at '+width).toBeLessThan(812);
      expect(g.work.top, 'projects start near fold at '+width).toBeLessThanOrEqual(812);
      expect(g.width).toBeLessThanOrEqual(width);
    }
  }
});

test('mobile links and disclosure controls have comfortable touch targets', async ({ page }) => {
  await page.setViewportSize({width:375,height:812});
  await page.goto('/');
  for (const selector of ['.hero-links a','.hero-actions a','.project-links a','.project-card .project-evidence a','.project-card .methodology > summary','details.supporting > summary']) {
    for (const el of await page.locator(selector).all()) {
      const box = await el.boundingBox();
      expect(box.height, selector).toBeGreaterThanOrEqual(44);
    }
  }
  await page.locator('.project-featured .methodology > summary').click();
  await expect(page.locator('.project-featured .methodology')).toHaveAttribute('open','');
});

test('short landscape mobile menu scrolls within viewport and remains keyboard accessible', async ({ page }) => {
  await page.setViewportSize({width:667,height:280});
  for (const path of ['/','/projects/fraud-risk/']) {
    await page.goto(path);
    await page.locator('#menu-toggle').click();
    const nav = page.locator('#site-nav');
    const g = await nav.evaluate(el=>({bottom:el.getBoundingClientRect().bottom,scroll:el.scrollHeight,client:el.clientHeight}));
    expect(g.bottom).toBeLessThanOrEqual(280);
    expect(g.scroll).toBeGreaterThan(g.client);
    await nav.locator('a').last().focus();
    await expect(nav.locator('a').last()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('#menu-toggle')).toBeFocused();
  }
});

test('mobile touch layout and accessibility smoke checks pass in both themes on both pages', async ({ browser }) => {
  const context = await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});
  const page = await context.newPage();
  const axePath = require.resolve('axe-core');
  for (const theme of ['dark','light']) {
    await page.emulateMedia({colorScheme:theme});
    for (const path of ['/','/projects/fraud-risk/']) {
      await page.goto(path);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.addScriptTag({path:axePath});
      const violations = await page.evaluate(async () => (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));
      expect(violations, path+' '+theme).toEqual([]);
      await page.locator('#menu-toggle').tap();
      await expect(page.locator('#site-nav')).toBeVisible();
      await page.locator('#menu-toggle').tap();
      await expect(page.locator('#site-nav')).toBeHidden();
    }
  }
  await context.close();
});
