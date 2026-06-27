const mongoose = require("mongoose");
const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String, address: String, country: String,
  contactPerson: String, paymentTerms: String,
  active: { type: Boolean, default: true },
  rating: { type: Number, min: 1, max: 5 },
}, { timestamps: true });
module.exports = mongoose.model("Supplier", supplierSchema);
