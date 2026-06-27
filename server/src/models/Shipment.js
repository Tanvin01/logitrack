const mongoose = require("mongoose");
const shipmentSchema = new mongoose.Schema({
  reference: { type: String, required: true, unique: true },
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier" },
  status: { type: String, enum: ["pending","processing","in_transit","delivered","cancelled"], default: "pending" },
  carrier: String, trackingNumber: String,
  items: [{ sku: String, quantity: Number, unitCost: Number }],
  estimatedArrival: Date, arrivedAt: Date,
  notes: String,
}, { timestamps: true });
module.exports = mongoose.model("Shipment", shipmentSchema);
