const router = require("express").Router();
const auth = require("../middleware/auth");
const Product = require("../models/Product");
router.use(auth);
router.get("/", async (req, res) => {
  try {
    const { page=1, limit=20, category, lowStock, search } = req.query;
    const query = { active: true };
    if (category) query.category = category;
    if (search) query.name = { $regex: search, $options: "i" };
    let products = await Product.find(query).populate("supplier","name").skip((page-1)*limit).limit(+limit).lean();
    if (lowStock === "true") products = products.filter(p => p.variants.some(v => v.stockQty <= v.reorderPoint));
    const total = await Product.countDocuments(query);
    res.json({ products: products.map(p => ({ ...p, totalStock: p.variants.reduce((s,v) => s+v.stockQty,0), isLowStock: p.variants.some(v => v.stockQty<=v.reorderPoint) })), total });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
router.post("/:id/adjust", async (req, res) => {
  try {
    const { variantSku, quantity, reason } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Not found" });
    const variant = product.variants.find(v => v.sku === variantSku);
    if (!variant) return res.status(404).json({ error: "Variant not found" });
    variant.stockQty = Math.max(0, variant.stockQty + quantity);
    await product.save();
    res.json({ message: "Stock adjusted", newQty: variant.stockQty });
  } catch (e) { res.status(400).json({ error: e.message }); }
});
router.get("/alerts/low-stock", async (req, res) => {
  const products = await Product.find({ active: true }).lean();
  const low = products.filter(p => p.variants.some(v => v.stockQty <= v.reorderPoint));
  res.json(low);
});
module.exports = router;
