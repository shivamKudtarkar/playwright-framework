import {test, expect} from '../fixtures/pageFixtures';

test('product sorting', async ({ page, productSort }) => {
    await page.goto('https://demowebshop.tricentis.com/apparel-shoes');
    await productSort.selectSortingOption();
    const allPrices = await productSort.getAllPrices();
    console.log(allPrices);
    console.log([...allPrices].sort())
    const {numericPrices, sortedPrices} =await productSort.sortPrices(allPrices);
    expect(numericPrices).toEqual(sortedPrices);
});