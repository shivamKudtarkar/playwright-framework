# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: amazon.spec.js >> amazon search
- Location: tests/amazon.spec.js:3:6

# Error details

```
Error: elementHandle.textContent: Test ended.
Call log:
  - waiting for locator(':scope')

```

# Test source

```ts
  1  | import {test, expect} from  '@playwright/test';
  2  | 
  3  | test.only('amazon search', async({page})=>{
  4  | 
  5  |     await page.goto('https://www.amazon.in/');
  6  |     await page.fill('#twotabsearchtextbox', 'iphone 14');
  7  |     await page.locator('.s-suggestion.s-suggestion-ellipsis-direction').first().waitFor()
  8  |     const els = await page.locator('.s-suggestion.s-suggestion-ellipsis-direction').elementHandles()
  9  |     els.forEach(async (el)=>{
> 10 |         const text = await el.textContent();
     |                               ^ Error: elementHandle.textContent: Test ended.
  11 |         console.log(text);
  12 |     })
  13 | 
  14 | 
  15 | 
  16 | })
```