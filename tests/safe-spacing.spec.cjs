const {test,expect}=require('@playwright/test');
const sizes=[{width:320,height:740},{width:390,height:844},{width:844,height:390},{width:1440,height:900}];
async function inset(locator, min, label){
 await expect(locator).toBeVisible();
 const b=await locator.boundingBox();
 const size=locator.page().viewportSize();
 expect(b.x,label).toBeGreaterThanOrEqual(min-1);
 expect(size.width-b.x-b.width,label).toBeGreaterThanOrEqual(min-1);
}
for(const locale of ['ar','en'])for(const theme of ['light','dark'])for(const viewport of sizes){
 test(`safe spacing ${locale} ${theme} ${viewport.width}x${viewport.height}`,async({page})=>{
  await page.setViewportSize(viewport);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.addInitScript(t=>localStorage.setItem('portfolio-theme',t),theme);
  await page.goto(locale==='ar'?'/':'/en');
  await inset(page.locator('.hero .controls'),12,'theme/language controls');
  for(const dot of await page.locator('.scene-dot').all()){
   await inset(dot,8,'scene navigation');
   const b=await dot.boundingBox();expect(b.width).toBeGreaterThanOrEqual(44);expect(b.height).toBeGreaterThanOrEqual(44);
  }
  for(const id of ['work','about','contact']){
   await page.locator('[data-scene="'+id+'"]').click();
   await expect(page.locator('#'+id)).toHaveClass(/is-active/);
   await inset(page.locator('#'+id+' h2').first(),16,id+' heading');
  }
  await inset(page.locator('#contact-trigger'),16,'contact action');
  await page.locator('#contact-trigger').click();
  const dialog=page.locator('#contact-modal');
  await inset(dialog,15,'contact dialog');
  const d=await dialog.boundingBox(),b=await page.locator('#contact-modal-close').boundingBox();
  expect(b.x-d.x).toBeGreaterThanOrEqual(15);expect(d.x+d.width-b.x-b.width).toBeGreaterThanOrEqual(15);
  await page.keyboard.press('Escape');
  const prefix=locale==='ar'?'/ar':'';
  await page.goto(prefix+'/work/graphic-design');
  await inset(page.locator('.gallery-controls'),16,'gallery controls');
  await page.locator('.category-link').first().click();
  await inset(page.locator('.gallery-grid .project-card').first(),16,'gallery card');
  await page.locator('.gallery-grid .project-card').first().click();
  await expect(page.locator('.gallery-modal')).toBeVisible();
  await inset(page.locator('.gallery-modal-topbar .modal-close'),16,'gallery close');
  await page.keyboard.press('Escape');
  await page.goto(prefix+'/projects/bud-discord-events');
  await inset(page.locator('.portfolioControls'),16,'case study controls');
  await expect(page.locator('.caseHeading h1')).toBeVisible();
 });
}
