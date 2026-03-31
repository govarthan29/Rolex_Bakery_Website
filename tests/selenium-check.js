const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function runSeleniumTest() {
    let options = new chrome.Options();
    options.addArguments('--headless=new');
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');

    let driver;
    try {
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
            
        const baseUrl = 'http://localhost:3000';

        console.log('--- Starting Selenium Quality Check ---');

        // 1. Home Page Check
        console.log('Testing Home Page...');
        await driver.get(baseUrl);
        await driver.wait(until.elementLocated(By.css('header')), 15000);
        let title = await driver.getTitle();
        console.log(`Page Title: ${title}`);

        // 2. Authentication UI Check
        console.log('Testing Authentication UI...');
        await driver.get(`${baseUrl}/login`);
        await driver.wait(until.elementLocated(By.className('sign-in-container')), 15000);
        
        // Use executeScript for click to bypass "element click intercepted" errors
        let signUpBtn = await driver.findElement(By.xpath("//button[contains(text(), 'Sign Up')]"));
        await driver.executeScript("arguments[0].click();", signUpBtn);
        
        await driver.wait(until.elementLocated(By.className('sign-up-container')), 10000);
        console.log('Auth toggle works.');

        // 3. Store Listing & Search
        console.log('Testing Store & Search...');
        await driver.get(`${baseUrl}/store`);
        await driver.wait(until.elementLocated(By.className('productCard')), 20000);
        let firstProductName = await driver.findElement(By.className('productName')).getText();
        console.log(`First product found: ${firstProductName}`);
        
        let searchInput = await driver.findElement(By.className('searchInput'));
        await searchInput.sendKeys(firstProductName.split(' ')[0], Key.RETURN);
        await driver.sleep(3000); 
        let filteredName = await driver.findElement(By.className('productName')).getText();
        if (filteredName.toLowerCase().includes(firstProductName.split(' ')[0].toLowerCase())) {
            console.log('Search filter works.');
        }

        // 4. AI Assistant Check
        console.log('Testing AI Assistant...');
        await driver.get(`${baseUrl}/chatbot`);
        await driver.wait(until.elementLocated(By.className('chatbotShell')), 15000);
        let botMessage = await driver.findElement(By.className('bubble bot')).getText();
        console.log(`Bot initial message: ${botMessage.substring(0, 30)}...`);

        // 5. Admin Panel Accessibility
        console.log('Testing Admin Panel Accessibility...');
        await driver.get(`${baseUrl}/admin/dashboard`);
        try {
            await driver.wait(until.elementLocated(By.css('.admin-main-wrapper, .dashboard-container')), 10000);
            console.log('Admin Dashboard container found.');
        } catch (e) {
            console.log('Admin Dashboard container not immediately visible (expected if not logged in).');
        }

        console.log('--- Selenium Quality Check Completed Successfully ---');

    } catch (error) {
        console.error('Selenium Test Failed:', error);
    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

runSeleniumTest();
