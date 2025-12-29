import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPriceTier {
  quantity: number;
  price: number;
}

export interface IProduct extends Document {
  name: string;
  description: string;
  colors: string[];
  priceTiers: IPriceTier[];
  stock: number;
  imageUrl: string;
  images?: string[];
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PriceTierSchema = new Schema<IPriceTier>({
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
}, { _id: false });

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  colors: [{ type: String, required: true }],
  priceTiers: [PriceTierSchema],
  stock: { type: Number, required: true, default: 0 },
  imageUrl: { type: String, required: true },
  images: [{ type: String }],
  inStock: { type: Boolean, required: true, default: true },
}, {
  timestamps: true,
});

// Create or get the model
const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;

