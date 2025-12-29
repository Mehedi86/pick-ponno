import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrder extends Document {
  customerName: string;
  email: string;
  address: string;
  selectedColor: string;
  quantity: number;
  totalPrice: number;
  orderDate: Date;
  confirmed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  selectedColor: { type: String, required: true },
  quantity: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  orderDate: { type: Date, required: true, default: Date.now },
  confirmed: { type: Boolean, required: true, default: false },
}, {
  timestamps: true,
});

// Create or get the model
const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;

