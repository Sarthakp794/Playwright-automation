const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

// Replace with your credentials
const EMAIL = 'pawarsarthak480@gmail.com';
const PASSWORD = 'Pawar@123';

// ------------------------
// Mock Responses
// ------------------------

const SIX_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
    { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

const FOUR_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};

// ------------------------
// Helper Function
// ------------------------

async function loginAndGoToEvents(page) {
  await page.goto(`https://eventhub.rahulshettyacademy.com`);

  await page.getByPlaceholder(/email/i).fill(EMAIL);
  await page.getByText("password").fill(PASSWORD);

  await page.getByRole('button', { name: 'Sign In'}).click();

  await page.waitForLoadState('networkidle');

  await page.goto(`${BASE_URL}/events`);
}

// ====================================================
// Test 1
// Banner IS visible when 6 events are returned
// ====================================================

test('Banner IS visible when 6 events are returned', async ({ page }) => {

  // Mock API
  await page.route('**/api/events**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(SIX_EVENTS_RESPONSE)
    });
  });

  // Login & Navigate
  await loginAndGoToEvents(page);

  // Verify Cards
  const cards = page.getByTestId('event-card');

  await expect(cards.first()).toBeVisible();
  await expect(cards).toHaveCount(6);

  // Verify Banner
  const banner = page.getByText(/sandbox holds up to/i);

  await expect(banner).toBeVisible();
  await expect(banner).toContainText('9 bookings');
});

// ====================================================
// Test 2
// Banner is NOT visible when 4 events are returned
// ====================================================

test('Banner is NOT visible when 4 events are returned', async ({ page }) => {

  // Mock API
  await page.route('**/api/events**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(FOUR_EVENTS_RESPONSE)
    });
  });

  // Login & Navigate
  await loginAndGoToEvents(page);

  // Verify Cards
  const cards = page.getByTestId('event-card');

  await expect(cards.first()).toBeVisible();
  await expect(cards).toHaveCount(4);

  // Verify Banner
  const banner = page.getByText(/sandbox holds up to/i);

  await expect(banner).not.toBeVisible();
});

test.only('Amazone Search', async ({ page }) => {
await page.goto("https://www.amazon.com/");
await page.locator("#twotabsearchtextbox").type("iphone 13 pro");
await page.locator("#nav-search-submit-button").click();
const product= await page.locator("//a[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']//h2");

await product.first().waitFor({ state: 'visible' });

// Get all product names
const productNames = await product.allTextContents();

console.log("Total Products:", productNames.length);
console.log("Product Names:");

for (let i = 0; i < productNames.length; i++) {
    console.log(`${i + 1}. ${productNames[i].trim()}`);
}

const productName= await page.locator("//a[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']//h2").nth(2).click();


// await page.locator(".s-image").first().click();
// await page.locator("#add-to-cart-button").click();
// await page.locator("#nav-cart-count").click();
// await expect(page.locator(".sc-your-amazon-cart-is-empty")).toHaveText("Your Amazon Cart is empty.");

});