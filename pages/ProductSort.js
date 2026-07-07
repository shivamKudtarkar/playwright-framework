class ProductSort {
    constructor(page) {
        this.page = page;
        this.sortDropdown = '#products-orderby';
        this.option = 'Price: Low to High';
        this.prices = page.locator('.prices .price')
        this.nextButton = page.locator('li.next-page a'); 
        
    }
async selectSortingOption() {
    await this.page.selectOption(this.sortDropdown, this.option);
    await this.page.waitForLoadState('networkidle');    
}

async getAllPrices(){

    let allPrices = []
    while(true){
        const currentPrices =  await this.prices.allTextContents();
        allPrices.push(...currentPrices);
        if(await this.nextButton.count()==0){
            break;
        }
        await this.nextButton.click();
        await this.page.waitForLoadState('networkidle');
    }
    return allPrices;
}

async sortPrices(allPrices){
    const numericPrices = allPrices.map(price =>
        Number(price)
    );
    const sortedPrices = [...numericPrices].sort((a, b) => {
        return a - b;
    });
    return {numericPrices,sortedPrices};
}
}


module.exports =  ProductSort;