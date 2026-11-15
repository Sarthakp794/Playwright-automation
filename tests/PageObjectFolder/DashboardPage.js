class DashboardPage {
    constructor(page) {
        this.page = page;
        this.title = page.locator('.title');
        this.products = page.locator('.card-body b');
        this.addToCartButton = page.locator('.card-body button:last-of-type');
        this.cartButton = page.locator("[routerlink*='cart']");



    }

    async SearchProduct(productName) {
        await this.page.locator('.card-body b').first().click();
        console.log(await this.page.locator('.card-body b').allTextContents());
        await console.log(this.page.title());
        const count = await this.page.locator('.card-body b').count();
        await console.log(count);
        for (let i = 0; i < count; i++) {
            if (await this.page.locator('.card-body b').nth(i).textContent() === productName) {
                await this.page.locator('.card-body b').nth(i).locator('text= Add To Cart').click();
                break;
            }
        }
    }
        
            async navigateToCart(){
                await this.cartButton.click();

            }

            

        }
    

module.exports = { DashboardPage };