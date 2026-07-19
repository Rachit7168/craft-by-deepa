import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:5173/admin/dashboard', { waitUntil: 'networkidle0' });
  const html = await page.content();
  console.log('HTML OUT:', html);
  await browser.close();
})();
