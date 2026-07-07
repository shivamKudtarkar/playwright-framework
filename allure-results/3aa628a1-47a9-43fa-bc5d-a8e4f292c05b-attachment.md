# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productData.spec.js >> validate test data
- Location: tests/productData.spec.js:5:6

# Error details

```
TypeError: _ProductsPage.ProductPage is not a constructor
```

# Test source

```ts
  1  | import {test as base, expect} from '@playwright/test'
  2  | import {LogPage} from '../pages/LogPage'
  3  | import {ProductPage} from '../pages/ProductsPage'
  4  | import {ProductSort} from '../pages/ProductSort'
  5  | 
  6  | 
  7  | export const test = base.extend({
  8  |   logPage: async({page},use)=>{
  9  |     await use(new LogPage(page));
  10 |   },
  11 |   productPage: async({page},use)=>{
> 12 |     await use(new ProductPage(page));
     |               ^ TypeError: _ProductsPage.ProductPage is not a constructor
  13 |   },
  14 |   productSort: async({page},use)=>{
  15 |     await use(new ProductSort(page));
  16 |   }
  17 | })
```