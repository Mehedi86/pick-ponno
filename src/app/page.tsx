'use client';

import { useState, useEffect } from 'react';
import { calculatePrice } from '@/lib/mockData';
import { getProduct, createOrder } from '@/lib/api';
import OrderForm from '@/components/OrderForm';
import OrderConfirmation from '@/components/OrderConfirmation';
import Navigation from '@/components/Navigation';
import ImageSlider from '@/components/ImageSlider';
import { Product } from '@/types';

export default function Home() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const fetchedProduct = await getProduct();
        if (fetchedProduct) {
          setProduct(fetchedProduct);
          if (fetchedProduct.colors && fetchedProduct.colors.length > 0) {
            setSelectedColor(fetchedProduct.colors[0]);
          }
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        // Don't use mock data - show error state instead
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No product found. Please add a product in the admin panel.</p>
        </div>
      </div>
    );
  }

  const currentPrice = calculatePrice(quantity, product.priceTiers);
  const pricePerUnit = currentPrice / quantity;

  const handleOrderSubmit = async (orderInfo: any) => {
    try {
      const orderDataToSave = {
        ...orderInfo,
        selectedColor,
        quantity,
        totalPrice: currentPrice,
        orderDate: new Date(),
      };
      
      // Save order to database
      const savedOrder = await createOrder(orderDataToSave);
      
      setOrderData(savedOrder);
      setShowConfirmation(true);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create order. Please try again.');
    }
  };

  if (showConfirmation && orderData) {
    return <OrderConfirmation order={orderData} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation />
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="mb-6 sm:mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600">Premium Quality, Exceptional Comfort</p>
        </header>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Image Slider */}
            <div className="relative">
              <div className="relative">
                <ImageSlider images={
                  product.images && product.images.length > 0 
                    ? product.images 
                    : (product.imageUrl ? [product.imageUrl] : [])
                } />
                {/* Stock Status Badge */}
                <div className="absolute top-4 right-4 z-20">
                  {product.inStock ? (
                    <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      In Stock
                    </span>
                  ) : (
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Out of Stock
                    </span>
                  )}
                </div>
              </div>
              {/* Optional Countdown */}
              {product.stock < 50 && product.inStock && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    ⚠️ Limited stock! Only <strong>{product.stock}</strong> items remaining
                  </p>
                </div>
              )}
            </div>

            {/* Product Details and Order Form */}
            <div className="space-y-6">
              {/* Product Description */}
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">Product Details</h2>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Available Colors */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Available Colors</h3>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-all ${
                        selectedColor === color
                          ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white shadow-lg'
                          : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:bg-gradient-to-br hover:from-gray-50 hover:to-white'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Display */}
              <div className="bg-white rounded-lg p-4 sm:p-6 shadow-md">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-sm sm:text-base text-gray-600">Price per unit:</span>
                  <span className="text-xl sm:text-2xl font-bold text-gray-900">
                    {pricePerUnit.toFixed(0)} tk
                  </span>
                </div>
                {quantity > 1 && (
                  <div className="text-xs sm:text-sm text-green-600 mb-2 font-medium">
                    ✓ Bulk discount applied
                  </div>
                )}
                <div className="border-t pt-4 mt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-base sm:text-lg font-semibold text-gray-900">Total Price:</span>
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                      {currentPrice.toFixed(0)} tk
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  Select Quantity
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <button
                    onClick={() => setQuantity(1)}
                    disabled={!product.inStock}
                    className={`px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all ${
                      quantity === 1
                        ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white shadow-xl scale-105 hover:shadow-2xl'
                        : 'bg-white text-gray-900 border-2 border-gray-300 hover:border-gray-900 hover:shadow-md hover:bg-gradient-to-br hover:from-gray-50 hover:to-white'
                    } ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    1 Piece
                    <div className="text-xs sm:text-sm font-normal mt-1">200 tk</div>
                  </button>
                  <button
                    onClick={() => setQuantity(5)}
                    disabled={!product.inStock}
                    className={`px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all ${
                      quantity === 5
                        ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white shadow-xl scale-105 hover:shadow-2xl'
                        : 'bg-white text-gray-900 border-2 border-gray-300 hover:border-gray-900 hover:shadow-md hover:bg-gradient-to-br hover:from-gray-50 hover:to-white'
                    } ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    5 Pieces
                    <div className="text-xs sm:text-sm font-normal mt-1">900 tk</div>
                  </button>
                  <button
                    onClick={() => setQuantity(10)}
                    disabled={!product.inStock}
                    className={`px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all ${
                      quantity === 10
                        ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white shadow-xl scale-105 hover:shadow-2xl'
                        : 'bg-white text-gray-900 border-2 border-gray-300 hover:border-gray-900 hover:shadow-md hover:bg-gradient-to-br hover:from-gray-50 hover:to-white'
                    } ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    10 Pieces
                    <div className="text-xs sm:text-sm font-normal mt-1">1700 tk</div>
                  </button>
                </div>
              </div>

              {/* Order Form */}
              <OrderForm
                onSubmit={handleOrderSubmit}
                disabled={!product.inStock}
                selectedColor={selectedColor}
                quantity={quantity}
                totalPrice={currentPrice}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
