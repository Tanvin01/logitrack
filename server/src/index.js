const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const inventoryRoutes = require("./routes/inventory");
const shipmentRoutes = require("./routes/shipments");
const app = express();
app.use(cors()); app.use(express.json());
app.use("/api/inventory", inventoryRoutes);
app.use("/api/shipments", shipmentRoutes);
app.get("/health", (_, res) => res.json({ status:"ok" }));
mongoose.connect(process.env.MONGODB_URI).then(() => {
  app.listen(process.env.PORT || 5000, () => console.log("LogiTrack server running"));
}).catch(console.error);
