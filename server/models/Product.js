const mongoose = require('mongoose');

const PriceHistorySchema = new mongoose.Schema({
  price: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  selector: { type: String, required: true }, 
  currentPrice: { type: Number },
  priceHistory: [PriceHistorySchema],
  category: { type: String, default: 'General' }
});

module.exports = mongoose.model('Product', ProductSchema);