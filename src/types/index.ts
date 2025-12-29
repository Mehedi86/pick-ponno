// Type definitions for the application

export interface PriceTier {
  quantity: number;
  price: number;
}

export interface Product {
  _id?: string;
  name: string;
  description: string;
  colors: string[];
  priceTiers: PriceTier[];
  stock: number;
  imageUrl: string;
  images?: string[]; // Multiple images for slider
  inStock: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Order {
  _id?: string;
  customerName: string;
  email: string;
  address: string;
  selectedColor: string;
  quantity: number;
  totalPrice: number;
  orderDate: Date;
  confirmed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OrderGroup {
  date: string;
  orders: Order[];
}

