package Playwright;

import java.awt.Dimension;
import java.nio.file.Paths;

import org.testng.annotations.Test;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Download;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

public class DownloadFile {
	

	public static void main(String[] args) throws InterruptedException {
		
		Dimension d= new Dimension(1930, 1569);
		Playwright playwright= Playwright.create();
		Browser browser= playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
		BrowserContext context= browser.newContext(new Browser.NewContextOptions().setRecordVideoDir(Paths.get("myvideos/")));
		
		
		Page page=context.newPage();
		page.navigate("https://www.billingsoftware.in/");
		
		Download download= page.waitForDownload(() -> {
			page.click("a:text('Download Now')");
		});
			System.out.println(download.url());
			System.out.println(download.path());
			
			Thread.sleep(5000);
			
		
		
		
	}

}
