import {test, expect} from '@playwright/test';

test('screenshot', async ({page})=>{
    await page.goto('https://8888.read.astrozop.com/tarot-card-readings/pick')
    await expect(page).toHaveScreenshot('screenshot.png')
  
//await expect(page.locator('.checkout-btn'))
 // .toHaveCSS('background-color', 'rgb(0, 123, 255)');
})
