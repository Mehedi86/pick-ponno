// Database seed script - Run this to initialize the database with default product
// Usage: npx tsx src/scripts/seed.ts (or add to package.json scripts)

import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), '.env.local') });

import connectDB from '../lib/db';
import Product from '../models/Product';

async function seed() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Check if product already exists
    const existingProduct = await Product.findOne();
    if (existingProduct) {
      console.log('Product already exists. Skipping seed.');
      process.exit(0);
    }

    // Create default product
    const product = new Product({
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
    });

    await product.save();
    console.log('✅ Product seeded successfully!');
    console.log('Product ID:', product._id);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();

