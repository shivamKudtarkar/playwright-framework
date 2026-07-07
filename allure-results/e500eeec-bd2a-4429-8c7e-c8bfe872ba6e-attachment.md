# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productData.spec.js >> validate test data
- Location: tests/productData.spec.js:5:6

# Error details

```
TypeError: productpage.getAllProducts is not a function
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]: standard_user
      - textbox "Password" [active] [ref=e13]: secret_sauce
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | const ProductPage = require('../pages/ProductsPage');
  3  | import testData from '../test-data/products.json'
  4  | 
  5  | test.only('validate test data', async ({page})=> {
  6  |  const productpage = new ProductPage(page);
  7  |  await page.goto("https://www.saucedemo.com/");
  8  |  await page.locator('#user-name').fill("standard_user");
  9  |  await page.locator('#password').fill("secret_sauce");
> 10 |  const allProducts = await productpage.getAllProducts();
     |                                        ^ TypeError: productpage.getAllProducts is not a function
  11 |  console.log(allProducts);
  12 | 
  13 | })
  14 | 
  15 | 
```