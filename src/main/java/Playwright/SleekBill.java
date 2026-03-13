package Playwright;

import java.nio.file.Paths;
import java.util.List;

import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.AriaRole;

public class SleekBill {
	

	@Test
    public void launchBrowser() throws InterruptedException {
		Playwright playwright= Playwright.create();
		Browser browser=playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
		BrowserContext context= browser.newContext();
		Page page=browser.newPage();
		page.navigate("https://app.sleekbill.in/login");
		page.locator("text='Email'").fill("sales@sleekbill.in");
		page.locator("text='Password'").fill("Test1@sleekbill");
		Locator signin= page.locator("text='Sign in'");
		context.storageState(new BrowserContext.StorageStateOptions().setPath(Paths.get("appLogin.json")));
		System.out.println(signin.textContent());
		signin.click();
		Locator item= page.locator("//a[text()=\"Items\"]");	
		item.click();
		System.out.println(item.textContent());
		Locator New= page.locator("(//a[text()=\"New\"])[2]");
		New.click();
		System.out.println(New.textContent());
		
	Locator unitdropdown=	page.locator("//label[text()=\"Unit\"]//following-sibling::div[1]//div[@role=\"button\"]");
   unitdropdown.click();
   System.out.println(unitdropdown.textContent());
   
   Locator listItems = page.locator("//ul[@role='listbox']//li");
   List<String> items = listItems.allTextContents();
   for (String item1 : items) {
       System.out.println(item1);
   }
   Locator unit=page.locator("//input[@placeholder=\"Type to search\"]");
	unit.fill("Bale");
	Thread.sleep(4000);
	unit.press("Enter");
		Thread.sleep(15000);
		
		Locator TaxOption= page.locator("//label[text()=\"Tax\"]//following-sibling::div[1]//div[@role=\"button\"]");
		TaxOption.click();
		
		Locator listItems1 = page.locator("//ul[@role='listbox']//li");
		   List<String> items1 = listItems1.allTextContents();
		   for (String item2 : items1) {
		       System.out.println(item2);
		   }
		   
		   Locator tax=page.locator("//input[@placeholder=\"Type to search\"]");
			tax.fill("GST 5%");
			Thread.sleep(4000);
			tax.press("Enter");
			Thread.sleep(15000);
	}

}
