const Product = require("../models/Product");
const nodemailer = require("nodemailer");
async function checkLowStock() {
  const products = await Product.find({ active: true }).populate("supplier","email name").lean();
  const lowStock = products.filter(p => p.variants.some(v => v.stockQty <= v.reorderPoint));
  if (!lowStock.length) return;
  console.log(`Low stock alert: ${lowStock.length} products need reordering`);
}
module.exports = { checkLowStock };
