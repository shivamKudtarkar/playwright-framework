# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshots.spec.js >> screenshot
- Location: tests/screenshots.spec.js:3:6

# Error details

```
ReferenceError: goto is not defined
```

# Test source

```ts
  1 | import {test, expect} from '@playwright/test';
  2 | 
  3 | test.only('screenshot', async ({page})=>{
> 4 |     await goto('https://9111.read.astrozop.com/tarot-card-readings/pick')
    |     ^ ReferenceError: goto is not defined
  5 |     expect(page).toHaveScreenshot('screenshot.png')
  6 | })
```