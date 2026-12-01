const {test,expect}=require('@playwright/test');
for(const locale of ['en','ar']){
 const prefix=locale==='ar'?'/ar':'';
 test(`${locale}: gallery only advertises populated categories`,async({page})=>{
  await page.goto(prefix+'/work/graphic-design');
  await expect(page.locator('.category-link')).toHaveCount(1);
  await expect(page.locator('.category-link')).toHaveAttribute('href',prefix+'/work/discord');
  await expect(page.locator('.category-count')).toHaveText('4 '+(locale==='ar'?'أعمال':'works'));
  await page.locator('.category-link').click();
  await expect(page.locator('[data-design]')).toHaveCount(4);
 });
 for(const width of [390,1440])test(`${locale} ${width}: cold-image chapter links stay aligned`,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.route('**/_next/image?**',async route=>{await new Promise(resolve=>setTimeout(resolve,1300));await route.continue()});
  await page.goto(prefix+'/projects/bud-discord-events');
  await page.locator('.caseContents a[href="#outcome"]').click();
  await expect(page).toHaveURL(/#outcome$/);
  const margin=await page.locator('#outcome').evaluate(el=>parseFloat(getComputedStyle(el).scrollMarginTop));
  await expect.poll(()=>page.locator('#outcome').evaluate(el=>Math.abs(el.getBoundingClientRect().top-parseFloat(getComputedStyle(el).scrollMarginTop))),{timeout:10000}).toBeLessThan(3);
  await page.waitForTimeout(1600);
  expect(Math.abs(await page.locator('#outcome').evaluate(el=>el.getBoundingClientRect().top)-margin)).toBeLessThan(3);
 });
}

for(const locale of ['en','ar'])for(const viewport of [{width:320,height:740},{width:390,height:844},{width:430,height:932},{width:844,height:390}])for(const theme of ['light','dark']){
 test(`${locale} ${viewport.width}x${viewport.height} ${theme}: mobile scenes and safe areas`,async({page})=>{
  await page.setViewportSize(viewport);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.addInitScript(t=>localStorage.setItem('portfolio-theme',t),theme);
  await page.goto(locale==='ar'?'/':'/en');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Digital Product Designer');
  for(const scene of ['main','work','about','contact']){
   await page.locator(`[data-scene="${scene}"]`).click();
   await expect(page.locator('#'+scene)).toHaveClass(/is-active/);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
   const selectors=scene==='main'?['.controls','.stage','.footer']:scene==='about'?['.about-copy','.cube-controls']:scene==='contact'?['.contact-copy','.contact-trigger']:['.work-header','.carousel-controls'];
   for(const selector of selectors){
    const box=await page.locator('#'+scene+' '+selector).boundingBox();
    expect(box,selector).not.toBeNull();
    expect(box.x,selector).toBeGreaterThanOrEqual(-1);expect(box.x+box.width,selector).toBeLessThanOrEqual(viewport.width+1);
    expect(box.y,selector).toBeGreaterThanOrEqual(-1);expect(box.y+box.height,selector).toBeLessThanOrEqual(viewport.height+1);
   }
   if(viewport.width===390&&scene==='about')await page.screenshot({path:`test-results/review-evidence/${locale}-about-${theme}-390.png`});
  }
  await page.locator('#contact-trigger').click();
  await expect(page.locator('#contact-modal')).toBeVisible();
  await expect(page.locator('#contact-modal-close')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(page.locator('#contact-trigger')).toBeFocused();
 });
}
