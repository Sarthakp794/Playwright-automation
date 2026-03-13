package Playwright;

import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

public class checkbox {
	
	@Test
	public void Checkbox() {
		Playwright playwright= Playwright.create();
		Browser browser= playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
		
		Page page= browser.newPage();
		page.navigate("https://www.amazon.in/");
		page.check("input#twotabsearchtextbox");
	}

}
