# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fileSystem.spec.js >> upload file
- Location: tests/fileSystem.spec.js:3:6

# Error details

```
Error: toHaveText can be only used with Locator object, was called with 
    test.png
  
```

# Test source

```ts
  1  | import {test, expect} from  '@playwright/test';
  2  | 
  3  | test.only('upload file', async({page})=>{
  4  | 
  5  |     await page.goto('https://the-internet.herokuapp.com/upload');
  6  |     const filePath = 'files/test.png';
  7  |     await page.setInputFiles("#file-upload", filePath);
  8  |     await page.click('#file-submit');
  9  |     const uploadedFileName = await page.locator('#uploaded-files').textContent();
> 10 |     expect(uploadedFileName).toHaveText('test.png');
     |                              ^ Error: toHaveText can be only used with Locator object, was called with 
  11 |     
  12 | })
```