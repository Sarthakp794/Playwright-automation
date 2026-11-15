const{test, expect}= require ('@playwright/test');
const { LoginPage } = require('./PageObjectFolder/LoginPage');
const { DashboardPage } = require('./PageObjectFolder/DashboardPage');
const { CartPage } = require('./PageObjectFolder/CartPage');
 const{dataset}=JSON.parse(JSON.stringify(require('./PageObjectFolder/PackageJson.json')));
 for(const data of dataset)

    test('Ecommerce Site ', async ({browser}) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const email= 'sarthakp794@gmail.com';
  const password= 'Sarthakp@123';
  const productName= "iphone 13 pro";
  const product = page.locator('.card-body');

  const loginPage = new LoginPage(page);
   loginPage.goto();
  loginPage.login(dataset.username, dataset.password);

const dashboardPage = new DashboardPage(page);
dashboardPage.SearchProduct(productName);

const cartPage = new CartPage(page);
await cartPage.checkoutProduct(productName);

page.locator(".action__submit").click();
const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderId);
await expect(page.locator("h1")).toHaveText(" Thankyou for the order. ");
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");

await page.locator(["routerlink*='myorders'"]).click();
const orderRows = await page.locator("tbody tr");
const orderCount = await orderRows.count();
for(let i=0;i<orderCount;i++)
{
  const rowOrderId = await orderRows.nth(i).locator("th").textContent();
  if(orderId.includes(rowOrderId))
  {
    await orderRows.nth(i).locator("button").click();
    break;
  }
}   

  });