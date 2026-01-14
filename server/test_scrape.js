const scrapePrice = require('./services/scraper');

async function test() {
  console.log("Starting Test...");
  
  const url = "https://books.toscrape.com/catalogue/sharp-objects_997/index.html"; 
  const selector = ".price_color";

  const price = await scrapePrice(url, selector);
  
  if (price) {
    console.log(`\nSUCCESS! The scraper works. The price is: ${price}`);
  } else {
    console.log("\nFailed.");
  }
}

test();
