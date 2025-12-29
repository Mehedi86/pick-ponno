// Mock data for UI development
import { Product, Order } from '@/types';

export const mockProduct: Product = {
  _id: '1',
  name: 'Premium Cotton T-Shirt',
  description: 'Experience ultimate comfort with our premium cotton t-shirt. Made from 100% organic cotton, this shirt features a soft, breathable fabric that keeps you cool all day long. Perfect for casual wear, workouts, or lounging at home. Available in multiple vibrant colors to match your style.',
  colors: ['Black', 'White', 'Navy Blue', 'Red', 'Gray'],
  priceTiers: [
    { quantity: 1, price: 200 },   // 1 piece: 200 tk per piece
    { quantity: 5, price: 180 },   // 5 pieces: 180 tk per piece (900 tk total)
    { quantity: 10, price: 170 },  // 10 pieces: 170 tk per piece (1700 tk total)
  ],
  stock: 45,
  imageUrl: '/placeholder-product.jpg',
  images: [
    '/placeholder-product-1.jpg',
    '/placeholder-product-2.jpg',
    '/placeholder-product-3.jpg',
    '/placeholder-product-4.jpg',
  ],
  inStock: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

// Helper function to get today's date with time
function getTodayDate(hours: number, minutes: number): Date {
  const today = new Date();
  today.setHours(hours, minutes, 0, 0);
  return today;
}

// Helper function to get a past date
function getPastDate(daysAgo: number, hours: number, minutes: number): Date {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export const mockOrders: Order[] = [
  {
    _id: '1',
    customerName: 'John Doe',
    email: 'john.doe@example.com',
    address: '123 Main St, New York, NY 10001',
    selectedColor: 'Black',
    quantity: 2,
    totalPrice: 55.98,
    orderDate: getTodayDate(10, 30),
    confirmed: false,
    createdAt: getTodayDate(10, 30),
    updatedAt: getTodayDate(10, 30),
  },
  {
    _id: '2',
    customerName: 'Jane Smith',
    email: 'jane.smith@example.com',
    address: '456 Oak Ave, Los Angeles, CA 90001',
    selectedColor: 'White',
    quantity: 1,
    totalPrice: 29.99,
    orderDate: getTodayDate(14, 20),
    confirmed: true,
    createdAt: getTodayDate(14, 20),
    updatedAt: getTodayDate(14, 20),
  },
  {
    _id: '3',
    customerName: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    address: '789 Pine Rd, Chicago, IL 60601',
    selectedColor: 'Navy Blue',
    quantity: 5,
    totalPrice: 119.95,
    orderDate: getPastDate(1, 9, 15),
    confirmed: false,
    createdAt: getPastDate(1, 9, 15),
    updatedAt: getPastDate(1, 9, 15),
  },
  {
    _id: '4',
    customerName: 'Alice Williams',
    email: 'alice.williams@example.com',
    address: '321 Elm St, Houston, TX 77001',
    selectedColor: 'Red',
    quantity: 3,
    totalPrice: 77.97,
    orderDate: getPastDate(1, 16, 45),
    confirmed: true,
    createdAt: getPastDate(1, 16, 45),
    updatedAt: getPastDate(1, 16, 45),
  },
  {
    _id: '5',
    customerName: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    address: '654 Maple Dr, Phoenix, AZ 85001',
    selectedColor: 'Gray',
    quantity: 2,
    totalPrice: 55.98,
    orderDate: getPastDate(2, 11, 0),
    confirmed: true,
    createdAt: getPastDate(2, 11, 0),
    updatedAt: getPastDate(2, 11, 0),
  },
  {
    _id: '6',
    customerName: 'David Wilson',
    email: 'david.wilson@example.com',
    address: '987 Cedar Ln, Miami, FL 33101',
    selectedColor: 'Black',
    quantity: 3,
    totalPrice: 77.97,
    orderDate: getTodayDate(8, 45),
    confirmed: false,
    createdAt: getTodayDate(8, 45),
    updatedAt: getTodayDate(8, 45),
  },
  {
    _id: '7',
    customerName: 'Emma Davis',
    email: 'emma.davis@example.com',
    address: '147 Birch St, Seattle, WA 98101',
    selectedColor: 'Navy Blue',
    quantity: 1,
    totalPrice: 29.99,
    orderDate: getTodayDate(16, 30),
    confirmed: true,
    createdAt: getTodayDate(16, 30),
    updatedAt: getTodayDate(16, 30),
  },
];

// Helper function to calculate price based on quantity
// Pricing tiers: 1 piece = 200 tk, 5 pieces = 900 tk, 10 pieces = 1700 tk
export function calculatePrice(quantity: number, priceTiers: { quantity: number; price: number }[]): number {
  // Sort tiers by quantity descending (10, 5, 1)
  const sortedTiers = [...priceTiers].sort((a, b) => b.quantity - a.quantity);
  
  // Find the appropriate tier based on quantity
  // 1-4 pieces: use 200 tk per piece
  // 5-9 pieces: use 180 tk per piece (5 piece tier)
  // 10+ pieces: use 170 tk per piece (10 piece tier)
  for (const tier of sortedTiers) {
    if (quantity >= tier.quantity) {
      return tier.price * quantity;
    }
  }
  
  // If quantity is less than the smallest tier (shouldn't happen with min 1), use the smallest tier
  const smallestTier = sortedTiers[sortedTiers.length - 1];
  return smallestTier.price * quantity;
}

// Helper function to group orders by date
export function groupOrdersByDate(orders: Order[]): { date: string; orders: Order[] }[] {
  const grouped: { [key: string]: Order[] } = {};
  
  orders.forEach(order => {
    const dateKey = new Date(order.orderDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(order);
  });
  
  // Convert to array and sort by date (newest first)
  return Object.entries(grouped)
    .map(([date, orders]) => ({ date, orders }))
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB.getTime() - dateA.getTime();
    });
}

