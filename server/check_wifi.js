async function checkInternet() {
  console.log("1. Testing connection to Google...");
  try {
    await fetch('https://www.google.com');
    console.log("✅ Google is reachable! Internet is working.");
  } catch (e) {
    console.log(" Google failed. Your Node.js has NO internet access.");
    console.log(" Try switching to your Mobile Hotspot.");
    return;
  }

  console.log("\n2. Testing connection to Books Site...");
  try {
    const res = await fetch('https://books.toscrape.com/catalogue/sharp-objects_997/index.html');
    console.log(` Book Site responded! Status: ${res.status}`);
  } catch (e) {
    console.log(" Book Site failed. The University blocked this specific site.");
  }
}

checkInternet();
