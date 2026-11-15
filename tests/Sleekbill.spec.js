const {test, expect}= require('@playwright/test');
const loginpayload = {user: {password: "Sarthakp@1602", email: "sarthak@vkcontrol.com"}};


test.beforeAll(async ({ browser }) => {

    const apiContext = await browser.newContext();

    const response = await apiContext.request.post(
        'https://app.sleekbill.in/users/sign_in',
        {
            data: loginpayload,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        }
    );

   expect(response.status()).toBe(201);

    const responseBody = await response.json();

    console.log("Login Response:", responseBody);

    // Extract token
    const token = responseBody.token;

    expect(token).toBeTruthy();

    console.log("Token:", token);

});

test('sleekbill', async ({browser}) =>{

    const email='sarthak@vkcontrol.com';
    const password='Sarthakp@1602';
    const context = await browser.newContext();
    const page = await context.newPage();
await page.goto('https://app.sleekbill.in/login');
await page.getByRole('textbox',{name: 'Email'}).fill(email);
await page.getByRole('textbox',{name: 'Password'}).fill(password);
await page.getByRole('button',{name: 'Sign in',exact: true}).click();
await page.waitForLoadState('networkidle');
await expect(page).toHaveURL('https://app.sleekbill.in/dashboard');
await context.storageState({ path: 'state.json' });

});

test('create invoice', async ({browser}) =>{

    const context = await browser.newContext({storageState: 'state.json'});
    const page = await context.newPage();
    await page.goto('https://app.sleekbill.in/login');
    const title=await page.locator('.resources li').allTextContents();
    for
    (let i=0;i<title.length;i++){
   console.log(title[i]);
    }
    await expect(page).toHaveTitle(/Sleek Bill/);
    await page.getByRole('link',{name: 'Clients / Customers',exact: true}).click();
    await page.getByRole('link',{name: 'New',exact: true}).click();
    await page.getByRole('button',{name: 'Select a GST Treatment'}).click();
    
});