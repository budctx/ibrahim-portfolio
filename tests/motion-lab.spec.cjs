const {test,expect}=require('@playwright/test');
test.use({baseURL:'http://127.0.0.1:3103'});
for(const width of [320,390,844,1440])test('native interactions '+width,async({page})=>{
 await page.setViewportSize({width,height:width===844?390:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/motion-lab/index.html');
 await expect(page.locator('html')).toHaveAttribute('data-lab-ready','true');
 await page.locator('#pass').click();await expect(page.locator('#pass')).toHaveAttribute('aria-pressed','true');
 await page.locator('#pass-reset').click();await expect(page.locator('#pass')).toHaveAttribute('aria-pressed','false');
 for(let i=2;i<=4;i++){await page.locator('#next').click();await expect(page.locator('#count')).toHaveText('0'+i+' / 04');await page.waitForTimeout(150)}
 await page.locator('#cube-right').click();await expect(page.locator('#cube-label')).toHaveText('Graphic design');
 await page.locator('#env').click();await expect(page.locator('#env')).toHaveAttribute('aria-expanded','true');
 await page.locator('#env').click();await expect(page.locator('#env')).toHaveAttribute('aria-expanded','false');
 await page.locator('#stack-next').click();await expect(page.locator('#stack-count')).toHaveText('02 / 03');
 await page.locator('#stack-prev').click();await expect(page.locator('#stack-count')).toHaveText('01 / 03');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 expect(errors).toEqual([]);
});
