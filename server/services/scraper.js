const cheerio = require('cheerio');

async function scrapePrice(url, selector) {
  try {
    console.log(`\n Fetching: ${url}`);
    
    // 1. REAL Internet Request (Works now because you are on Hotspot!)
    const response = await fetch(url, {
        headers: {
            // We pretend to be a real Chrome browser so the site lets us in
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
    });

    if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
    }

    // 2. Load the HTML
    const html = await response.text();
    const $ = cheerio.load(html);

    // 3. Find the price text
    const rawText = $(selector).text().trim();
    console.log(` Found text: "${rawText}"`);

    if (!rawText) return null;

    // 4. CLEAN IT: Remove '£' or '$' symbols automatically
    const cleanPrice = rawText.replace(/[^0-9.]/g, '');
    
    return parseFloat(cleanPrice);

  } catch (err) {
    console.error(` Scrape Failed: ${err.message}`);
    return null;
  }
}

module.exports = scrapePrice;