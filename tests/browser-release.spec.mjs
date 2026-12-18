import {test,expect} from '@playwright/test';
test('studio renders and survives viewport changes',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#nlcStartup')).toBeHidden({timeout:60000});
 await expect(page.locator('canvas').first()).toBeVisible();
 await page.keyboard.down('w');await page.waitForTimeout(600);await page.keyboard.up('w');
 for(const [width,height] of [[390,844],[844,390],[1280,720]]){await page.setViewportSize({width,height});await page.waitForTimeout(500);await expect(page.locator('canvas').first()).toBeVisible();}
 expect(errors).toEqual([]);
});

test('graphics context recovers after interruption',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#nlcStartup')).toBeHidden({timeout:60000});
 const canvas=page.locator('canvas').first();
 const supported=await canvas.evaluate(c=>{const gl=c.getContext('webgl2')||c.getContext('webgl');const ext=gl?.getExtension('WEBGL_lose_context');if(!ext)return false;window.__testLoss=ext;ext.loseContext();return true;});
 expect(supported).toBe(true);
 await page.waitForTimeout(1200);
 await page.evaluate(()=>window.__testLoss.restoreContext());
 await page.waitForTimeout(2000);
 expect(await canvas.evaluate(c=>!(c.getContext('webgl2')||c.getContext('webgl')).isContextLost())).toBe(true);
 expect(errors).toEqual([]);
});

test('extended rendering remains responsive',async({page})=>{
 test.setTimeout(240000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#nlcStartup')).toBeHidden({timeout:65000});
 const samples=[];
 const cdp=await page.context().newCDPSession(page);
 await cdp.send('Performance.enable');
 for(let i=0;i<12;i++){
  await page.keyboard.down(i%2?'a':'w');await page.waitForTimeout(400);await page.keyboard.up(i%2?'a':'w');
  await page.waitForTimeout(9600);
  const metrics=await cdp.send('Performance.getMetrics');
  const dom=await cdp.send('Memory.getDOMCounters');
  samples.push({...await page.evaluate(async()=>{const start=performance.now();await new Promise(r=>requestAnimationFrame(r));return {frameWaitMs:performance.now()-start,heap:performance.memory?.usedJSHeapSize??null,canvases:document.querySelectorAll('canvas').length};}),preciseHeap:metrics.metrics.find(m=>m.name==='JSHeapUsedSize')?.value??null,dom});
 }
 await cdp.detach();
 console.log('STABILITY_SAMPLES',JSON.stringify(samples));
 expect(samples.every(s=>s.frameWaitMs<2000&&s.canvases===samples[0].canvases)).toBe(true);
 expect(errors).toEqual([]);
});
