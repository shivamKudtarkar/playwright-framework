import {test, expect} from  '@playwright/test';

test.only('amazon search', async({page})=>{
   const input = 'iphone 14 case cover';
    await page.goto('https://www.amazon.in/');
    await page.fill('#twotabsearchtextbox', input);
    const formattedText = input.replaceAll(' ', '+');
    await page.locator('.s-suggestion.s-suggestion-ellipsis-direction').first().waitFor()
    const els = await page.locator('.s-suggestion.s-suggestion-ellipsis-direction').elementHandles()
   for(let el of els){
    const text = await el.textContent();
    if(text.trim() === 'iphone 14 case cover'){
        await el.click();
        break;
    }
   }
await page.waitForURL(url =>
  url.href.includes(`/mks?k=${formattedText}`)
);
 console.log(await page.url());
await expect(page.locator('body')).toContainText(
  /results for "iphone 14 case cover"/i
);
})