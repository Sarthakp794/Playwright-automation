package Playwright;

import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

public class Amazon {

	@Test
	public void browser() throws InterruptedException {
		Playwright playwright= Playwright.create();
		Browser browser=playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
		
		Page page=browser.newPage();
		page.navigate("https://www.amazon.in/");
		page.locator("input#twotabsearchtextbox").fill("Iphone 14 pro max");
		page.locator("input#nav-search-submit-button").click();
		
		String price = page.locator("span.a-price-whole").first().textContent();
		System.out.println(price);
		
		Thread.sleep(15000);
		
	}
	
	
	
}
