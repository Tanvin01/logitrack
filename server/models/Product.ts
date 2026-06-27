import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  sku: string;
  name: string;
  description?: string;
  category: string;
  barcode?: string;
  variants: Array<{
    name: string;
    sku: string;
    stockQty: number;
    reserved: number;
    warehouseLocation: string;
    reorderPoint: number;
    unitCost: number;
  }>;
  supplier: mongoose.Types.ObjectId;
  imageUrl?: string;
  active: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const VariantSchema = new Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  stockQty: { type: Number, default: 0, min: 0 },
  reserved: { type: Number, default: 0, min: 0 },
  warehouseLocation: { type: String, default: "ZONE-A" },
  reorderPoint: { type: Number, default: 10 },
  unitCost: { type: Number, required: true },
});

const ProductSchema = new Schema<IProduct>(
  {
    sku: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    description: String,
    category: { type: String, required: true, index: true },
    barcode: { type: String, unique: true, sparse: true },
    variants: [VariantSchema],
    supplier: { type: Schema.Types.ObjectId, ref: "Supplier", required: true },
    imageUrl: String,
    active: { type: Boolean, default: true },
    tags: [String],
  },
  { timestamps: true }
);

// Virtual: total stock across all variants
ProductSchema.virtual("totalStock").get(function () {
  return this.variants.reduce((sum, v) => sum + v.stockQty, 0);
});

// Virtual: available stock (stock minus reserved)
ProductSchema.virtual("availableStock").get(function () {
  return this.variants.reduce((sum, v) => sum + (v.stockQty - v.reserved), 0);
});

// Virtual: is low stock
ProductSchema.virtual("isLowStock").get(function () {
  return this.variants.some((v) => v.stockQty <= v.reorderPoint);
});

ProductSchema.index({ name: "text", description: "text", tags: "text" });

export const Product = mongoose.model<IProduct>("Product", ProductSchema);
