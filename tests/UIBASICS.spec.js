const {test, expect}= require ('@playwright/test');


test('UI Basics', async ({browser}) => {

const context = await browser.newContext();
const page = await context.newPage();


await page.locator('.title').isVisible();
await console.log(page.title());
await expect(page).toHaveTitle('Dashboard | Sleek Bill');

});

test("UI Controls", async ({browser}) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://bhulekh.mahabhumi.gov.in/');
  await page.waitForLoadState('networkidle');
 await page.locator("[value='Select8A']").click();
 expect(page.locator("[value='Select8A']")).toBeChecked;
await page.locator("select.form-control").nth(0).selectOption({
    label: 'अमरावती'});
     await page.waitForLoadState('networkidle');
await page.locator("select.form-control").nth(1).selectOption({
    label: 'धामणगाव'});
    
    await page.locator("select.form-control").nth(2).selectOption({
    label: 'कळाशी'});
    await page.locator("select.form-control").nth(3).selectOption({
    label: ' सर्वे नंबर'});
await page.locator("#ContentPlaceHolder1_txtcsno").fill("199");

await page.locator("[value='शोधा(Search)']").click();

    await page.locator("select.form-control").nth(4).selectOption({
    label: '199'});

    await page.locator("#ContentPlaceHolder1_txtmobile1").fill("8605182732");
    await page.locator("select.form-control").nth(5).selectOption({
    label: 'Hindi'});
 console.log(await page.locator("select.form-control").allTextContents());
 page.pause();

});

test('@Child windows hadl', async ({browser})=>
 {
 const { test, expect } = require('@playwright/test');
 
 
 
 
test.only('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();
 
   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})
 
 
