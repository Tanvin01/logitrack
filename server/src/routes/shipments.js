const router = require("express").Router();
const auth = require("../middleware/auth");
const Shipment = require("../models/Shipment");
router.use(auth);
router.get("/", async (req, res) => {
  const { status, page=1, limit=20 } = req.query;
  const query = status ? { status } : {};
  const [shipments, total] = await Promise.all([
    Shipment.find(query).populate("supplier","name").sort({ createdAt: -1 }).skip((page-1)*limit).limit(+limit),
    Shipment.countDocuments(query),
  ]);
  res.json({ shipments, total });
});
router.post("/", async (req, res) => {
  try {
    const shipment = await Shipment.create(req.body);
    res.status(201).json(shipment);
  } catch (e) { res.status(400).json({ error: e.message }); }
});
router.patch("/:id/status", async (req, res) => {
  const { status } = req.body;
  const shipment = await Shipment.findByIdAndUpdate(req.params.id, { status, ...(status==="delivered" && { arrivedAt: new Date() }) }, { new: true });
  if (!shipment) return res.status(404).json({ error: "Not found" });
  res.json(shipment);
});
module.exports = router;
