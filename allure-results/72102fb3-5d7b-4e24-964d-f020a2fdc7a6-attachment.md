# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshots.spec.js >> screenshot
- Location: tests/screenshots.spec.js:3:5

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  44757 pixels (ratio 0.05 of all image pixels) are different.

  Snapshot: screenshot.png

Call log:
  - Expect "toHaveScreenshot(screenshot.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 44757 pixels (ratio 0.05 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 44757 pixels (ratio 0.05 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - img "background-image" [ref=e5]
    - generic [ref=e8]:
      - navigation [ref=e9]:
        - generic [ref=e10]:
          - generic [ref=e12]:
            - button "Back Button" [ref=e13] [cursor=pointer]:
              - img "Back Button" [ref=e14]
            - paragraph [ref=e15]: Pick Tarot Cards
          - generic [ref=e16]:
            - button "Home Icon Home" [ref=e18] [cursor=pointer]:
              - img "Home Icon" [ref=e19]
              - paragraph [ref=e20]: Home
            - button "Hamburger Menu Menu" [ref=e22] [cursor=pointer]:
              - img "Hamburger Menu" [ref=e23]
              - paragraph [ref=e24]: Menu
      - complementary:
        - button
      - generic [ref=e25]:
        - paragraph [ref=e29]: Advertisement
        - generic [ref=e32]:
          - generic [ref=e33]:
            - heading "Online Tarot Card Reading" [level=1] [ref=e34]
            - paragraph [ref=e35]: Let the 3 cards show you the path
          - generic [ref=e36]:
            - generic [ref=e38]:
              - link "Two of Pentacles" [ref=e39] [cursor=pointer]:
                - /url: /tarot-card-readings/results?session-start-screen=pick-tarot-cards-page&int-nav=1
                - img "Two of Pentacles" [ref=e40]
              - img "Card Image" [ref=e42]
            - generic [ref=e44]:
              - link "King of Swords" [ref=e45] [cursor=pointer]:
                - /url: /tarot-card-readings/results?session-start-screen=pick-tarot-cards-page&int-nav=1
                - img "King of Swords" [ref=e46]
              - img "Card Image" [ref=e48]
            - generic [ref=e50]:
              - link "Seven of Swords" [ref=e51] [cursor=pointer]:
                - /url: /tarot-card-readings/results?session-start-screen=pick-tarot-cards-page&int-nav=1
                - img "Seven of Swords" [ref=e52]
              - img "Card Image" [ref=e54]
          - button "Pick 3 cards for me" [ref=e56] [cursor=pointer]
    - img "background-image" [ref=e59]
  - alert [ref=e60]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test('screenshot', async ({page})=>{
  4  |     await page.goto('https://8888.read.astrozop.com/tarot-card-readings/pick')
> 5  |     await expect(page).toHaveScreenshot('screenshot.png')
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  6  |   
  7  | //await expect(page.locator('.checkout-btn'))
  8  |  // .toHaveCSS('background-color', 'rgb(0, 123, 255)');
  9  | })
  10 | 
```