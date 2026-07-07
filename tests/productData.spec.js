import {test, expect} from '../fixtures/pageFixtures';
const ProductPage = require('../pages/ProductsPage');
import testData from '../test-data/products.json'

test('validate test data', async ({productPage})=> {
 await productPage.gotoSite();;
 await productPage.login("standard_user","secret_sauce");
 const allProducts = await productPage.getproductTitles();
 console.log(allProducts);

 for (let prod of testData.products){
    console.log(prod);
 }
 for (let prods of allProducts){
 expect(testData.products).toContain(prods);
 }
})

