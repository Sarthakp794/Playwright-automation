const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

const EMAIL = 'pawarsarthak480@gmail.com';
const PASSWORD = 'Pawar@123';

async function loginAndGoToBooking(page) {

  await page.goto(BASE_URL);

  await page.getByPlaceholder("you@email.com").fill(EMAIL);
  await page.getByPlaceholder("••••••").fill(PASSWORD);

  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForLoadState('networkidle');

  await page.goto(`${BASE_URL}/events`);

  await page.getByText("Book Now").first().click();

  await page.getByPlaceholder("Your full name").fill("Sarthak Pawar");
  await page.getByPlaceholder("you@email.com").fill(EMAIL);
  await page.getByPlaceholder("+91 98765 43210").fill("8605263876");

  await page.getByText("Confirm Booking").click();

  await expect(page.getByText("Booking Confirmed! 🎉").first()).toBeVisible();

  await page.getByText("View My Bookings").click();

  await expect(page).toHaveURL(`${BASE_URL}/bookings`);

  await page.getByRole('button', { name: 'View Details' }).first().click();

  await expect(
    page.locator('h2:has-text("Booking Information")')
  ).toBeVisible();

  // Booking Reference
  const bookingRef = await page
    .locator('nav span.text-gray-900.font-mono')
    .innerText();

  console.log("Booking Ref :", bookingRef);

  // Event Title
  const eventTitle = await page.locator('h1').innerText();

  console.log("Event Title :", eventTitle);

  // Validation
  expect(bookingRef[0]).toBe(eventTitle[0]);
}

test('Single ticket booking is eligible for refund', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  await loginAndGoToBooking(page);

  await page
    .locator('button:has-text("Check eligibility for refund?")')
    .click();

  const spinner = page.getByTestId('refund-spinner');

  await expect(spinner).toBeVisible();

  await expect(spinner).toBeHidden({ timeout: 6000 });

  const result = page.getByTestId('refund-result');

  await expect(result).toBeVisible();

  console.log(await result.innerText());

  await expect(page.getByText("Eligible for refund.")).toBeVisible();

  await expect(
    page.getByText("Single-ticket bookings qualify for a full refund.")
  ).toBeVisible();
});

test('Group ticket booking is NOT eligible for refund', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(BASE_URL);

  await page.getByPlaceholder("you@email.com").fill(EMAIL);
  await page.getByPlaceholder("••••••").fill(PASSWORD);

  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForLoadState('networkidle');

  await page.goto(`${BASE_URL}/events`);

  // Increase ticket quantity here (modify this locator if required)
  // Example:
   

  await page.getByText("Book Now").first().click();
  for(let i=0;i<3;i++){

  await page.getByRole('button', { name: '+' }).click();
  }

  await page.getByPlaceholder("Your full name").fill("Sarthak Pawar");
  await page.getByPlaceholder("you@email.com").fill(EMAIL);
  await page.getByPlaceholder("+91 98765 43210").fill("8605263876");

  await page.getByText("Confirm Booking").click();

  await page.getByText("View My Bookings").click();

  await page.getByRole('button', { name: 'View Details' }).first().click();

  await page
    .locator('button:has-text("Check eligibility for refund?")')
    .click();

  const spinner = page.getByTestId('refund-spinner');

  await expect(spinner).toBeVisible();

  await expect(spinner).toBeHidden({ timeout: 6000 });

  await expect(page.getByTestId('refund-result')).toBeVisible();

  await expect(page.getByText("Not eligible for refund.")).toBeVisible();

  await expect(
    page.getByText(" Group bookings (")
  ).toBeVisible();
});