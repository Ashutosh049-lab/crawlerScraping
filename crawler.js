
const puppeteer = require("puppeteer");
const { pool } = require("./db");

async function crawlWebsite() {
  const browser = await puppeteer.launch({
    headless: false, 
  });

  const page = await browser.newPage();

  await page.goto("https://books.toscrape.com/", {
    waitUntil: "networkidle2",
  });

  await page.waitForSelector(".product_pod");

  const books = await page.$$eval(".product_pod", (elements) => {
    return elements.map((el) => {
      const title = el.querySelector("h3 a")?.getAttribute("title");
      const price = el.querySelector(".price_color")?.innerText;
      return { title, price };
    });
  });

  for (let book of books) {
    await pool.query(
      `
      INSERT INTO products (title, price)
      VALUES ($1, $2)
      ON CONFLICT (title)
      DO UPDATE SET price = EXCLUDED.price
      `,
      [book.title, book.price]
    );

    console.log("Saved:", book.title);
  }

  await browser.close();
  console.log("Crawling Finished ");
}

module.exports = crawlWebsite;
