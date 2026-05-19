const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:8100/menu', {waitUntil: 'networkidle0'});
  await page.click('#btn-cadastrar-chamado');
  await page.waitForTimeout(2000);
  const pages = await page.evaluate(() => {
    const outlets = document.querySelectorAll('ion-router-outlet');
    if (outlets.length === 0) return 'No outlet';
    const children = Array.from(outlets[0].children).map(c => ({
      tagName: c.tagName,
      className: c.className,
      style: c.getAttribute('style')
    }));
    return children;
  });
  console.log(JSON.stringify(pages, null, 2));
  await browser.close();
})();
