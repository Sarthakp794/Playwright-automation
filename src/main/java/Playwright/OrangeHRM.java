package Playwright;

import java.util.List;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

public class OrangeHRM {

	@org.testng.annotations.Test
	public  void Test() throws InterruptedException {
		// TODO Auto-generated method stub
  Playwright  playwright = Playwright.create();
  Browser browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
  Page page = browser.newPage();
  page.navigate("https://www.orangehrm.com/en/30-day-free-trial");
  List<String> country=page.locator("select#Form_getForm_Country").allTextContents();
  for(String element:country) {
	  System.out.println(element);
	  if(element.equals("India")) {
	  }
  }
  Locator Country= page.locator("select#Form_getForm_Country");
    Country.selectOption("India");
  
  
  
//  page.navigate("https://www.orangehrm.com/en/30-day-free-trial");
//		Locator links= page.locator("div.footer-main ul li >> nth=0");
//				String Links= links.textContent();
//		System.out.println(Links);
//		links.click();
		Thread.sleep(15000);
	}

}
