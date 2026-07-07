# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fileSystem.spec.js >> upload file
- Location: tests/fileSystem.spec.js:3:6

# Error details

```
Error: ENOENT: no such file or directory, stat '../files/test.png'
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - link "Fork me on GitHub":
      - /url: https://github.com/tourdedave/the-internet
      - img "Fork me on GitHub" [ref=e5] [cursor=pointer]
    - generic [ref=e7]:
      - heading "File Uploader" [level=3] [ref=e8]
      - paragraph [ref=e9]: Choose a file on your system and then click upload. Or, drag and drop a file into the area below.
      - generic [ref=e10]:
        - button "Choose File" [ref=e11]
        - button "Upload" [ref=e12] [cursor=pointer]
  - generic [ref=e15]:
    - separator [ref=e16]
    - generic [ref=e17]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e18] [cursor=pointer]:
        - /url: http://elementalselenium.com/
```

# Test source

```ts
  1  | import {test, expect} from  '@playwright/test';
  2  | 
  3  | test.only('upload file', async({page})=>{
  4  | 
  5  |     await page.goto('https://the-internet.herokuapp.com/upload');
  6  |     const filePath = '../files/test.png';
> 7  |     await page.setInputFiles("#file-upload", filePath);
     |     ^ Error: ENOENT: no such file or directory, stat '../files/test.png'
  8  |     await page.click('#file-submit');
  9  |     const uploadedFileName = await page.locator('#uploaded-files').textContent();
  10 |     expect(uploadedFileName).toBe('test.png');
  11 |     
  12 | })
```