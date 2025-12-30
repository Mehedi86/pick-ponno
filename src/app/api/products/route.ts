import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';

// GET - Fetch all products (or single product by ID)
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (id) {
      const product = await Product.findById(id);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      // Convert MongoDB document to plain object
      const productObj = product.toObject();
      // Ensure images array is properly set
      if (productObj.images && productObj.images.length > 0 && !productObj.imageUrl) {
        productObj.imageUrl = productObj.images[0];
      }
      return NextResponse.json(productObj);
    }

    const products = await Product.find().sort({ createdAt: -1 });
    // Convert MongoDB documents to plain objects
    return NextResponse.json(products.map(product => {
      const productObj = product.toObject();
      // Ensure images array is properly set
      if (productObj.images && productObj.images.length > 0 && !productObj.imageUrl) {
        productObj.imageUrl = productObj.images[0];
      }
      return productObj;
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST - Create a new product
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    // Ensure imageUrl is set from images array if not provided
    if (body.images && body.images.length > 0 && !body.imageUrl) {
      body.imageUrl = body.images[0];
    }
    const product = new Product(body);
    await product.save();

    const productObj = product.toObject();
    return NextResponse.json(productObj, { status: 201 });
  } catch (error: any) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}

// PUT - Update a product
export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    const { _id, ...updateData } = body;

    if (!_id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    // Ensure imageUrl is set from images array if not provided
    if (updateData.images && updateData.images.length > 0 && !updateData.imageUrl) {
      updateData.imageUrl = updateData.images[0];
    }

    const product = await Product.findByIdAndUpdate(
      _id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const productObj = product.toObject();
    return NextResponse.json(productObj);
  } catch (error: any) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update product' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a product
export async function DELETE(request: NextRequest) {
  try {
    await connectDB();
    
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}

