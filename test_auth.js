import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  await page.goto('http://localhost:5173/');
  await page.evaluate(() => localStorage.setItem('admin_token', 'fake-jwt-token'));
  await page.goto('http://localhost:5173/admin/dashboard');
  
  await new Promise(r => setTimeout(r, 4000));
  console.log('Done waiting');
  await browser.close();
})();
