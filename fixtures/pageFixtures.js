import {test as base} from '@playwright/test'
const Logpage = require('../pages/LogPage');
const ProductPage = require('../pages/ProductsPage');
const ProductSort = require('../pages/ProductSort');


export const test = base.extend({
  logPage: async({page},use)=>{
    await use(new LogPage(page));
  },
  productPage: async({page},use)=>{
    await use(new ProductPage(page));
  },
  productSort: async({page},use)=>{
    await use(new ProductSort(page));
  }
})

export const expect =  test.expect;