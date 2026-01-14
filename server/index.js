require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./models/Product');

const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 👇 THIS WAS THE BUG. WE FIXED THE PATH HERE.
const scrapePrice = require('./services/scraper'); 

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Route 1: Add a new Product
app.post('/add-product', async (req, res) => {
  const { name, url, selector } = req.body;
  
  // Scrape initial price
  const price = await scrapePrice(url, selector);
  
  if (!price) {
    return res.status(400).json({ error: "Could not scrape price. Check selector or URL." });
  }

  const newProduct = new Product({
    name,
    url,
    selector,
    currentPrice: price,
    priceHistory: [{ price: price }]
  });

  await newProduct.save();
  res.json(newProduct);
});

// Route 2: Get All Products
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Route 3: Refresh Prices (The "Daily Update")
app.post('/refresh-prices', async (req, res) => {
  const products = await Product.find();
  let updatedCount = 0;

  for (const product of products) {
    const newPrice = await scrapePrice(product.url, product.selector);
    if (newPrice) {
      product.currentPrice = newPrice;
      product.priceHistory.push({ price: newPrice });
      await product.save();
      updatedCount++;
    }
  }
  
  res.json({ message: `Updated ${updatedCount} products` });
});

const PORT = process.env.PORT || 5000;

// Route 4: Get AI Analysis
app.post('/analyze', async (req, res) => {
  const { name, history } = req.body;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    // We convert the price history into a simple text string for the AI
    const historyText = history.map(h => 
      `Date: ${h.date.split('T')[0]}, Price: ${h.price}`
    ).join('\n');

    const prompt = `
      I am tracking the price of "${name}". Here is the history:
      ${historyText}

      Act as a financial advisor. 
      1. Is the price trending up or down?
      2. Give me one specific tip to save money on this type of product in India.
      Keep it short (max 2 sentences).
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const advice = response.text();

    res.json({ advice });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate advice" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
