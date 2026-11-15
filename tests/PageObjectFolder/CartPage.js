class CartPage {
    constructor(page) {
        this.page = page;
        this.cartTitle = page.locator('.cartSection h3');
        this.productName = page.locator('.cartSection h3'); 

    }

    async checkoutProduct(productName) {
        await this.page.locator("[routerlink*='cart']").click();
        await this.page.locator("div li").first().waitFor();
        const bool = await this.page.locator(`h3:has-text('${productName}')`).isVisible();
        expect(bool).toBeTruthy();
        await this.page.locator("text=Checkout").click();
    }
}
module.exports = { CartPage };