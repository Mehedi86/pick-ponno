'use client';

import { useState, useEffect } from 'react';
import { getProduct, updateProduct, createProduct } from '@/lib/api';
import ImageSlider from '@/components/ImageSlider';
import { Product, PriceTier } from '@/types';

export default function ProductsPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [newColor, setNewColor] = useState('');
  const [newTier, setNewTier] = useState({ quantity: 1, price: 0 });
  const [newImageUrl, setNewImageUrl] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const fetchedProduct = await getProduct();
        if (fetchedProduct) {
          setProduct(fetchedProduct);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        // Don't use mock data - show empty state instead
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <p className="text-gray-600">No product found. Please create a product.</p>
        </div>
      </div>
    );
  }

  const handleAddColor = () => {
    if (newColor.trim() && !product.colors.includes(newColor.trim())) {
      setProduct({
        ...product,
        colors: [...product.colors, newColor.trim()],
      });
      setNewColor('');
    }
  };

  const handleRemoveColor = (color: string) => {
    setProduct({
      ...product,
      colors: product.colors.filter((c) => c !== color),
    });
  };

  const handleAddPriceTier = () => {
    if (newTier.quantity > 0 && newTier.price > 0) {
      const updatedTiers = [...product.priceTiers, { ...newTier }].sort(
        (a, b) => a.quantity - b.quantity
      );
      setProduct({
        ...product,
        priceTiers: updatedTiers,
      });
      setNewTier({ quantity: 1, price: 0 });
    }
  };

  const handleRemovePriceTier = (index: number) => {
    setProduct({
      ...product,
      priceTiers: product.priceTiers.filter((_, i) => i !== index),
    });
  };

  const handleAddImageUrl = () => {
    if (newImageUrl.trim()) {
      const images = product.images || [];
      if (!images.includes(newImageUrl.trim())) {
        setProduct({
          ...product,
          images: [...images, newImageUrl.trim()],
        });
        setNewImageUrl('');
      }
    }
  };

  const handleRemoveImageUrl = (index: number) => {
    const images = product.images || [];
    setProduct({
      ...product,
      images: images.filter((_, i) => i !== index),
    });
  };

  const handleSave = async () => {
    if (!product) return;
    
    setSaving(true);
    try {
      // Ensure imageUrl is set from images array if images exist
      const productToSave = {
        ...product,
        imageUrl: product.images && product.images.length > 0 
          ? product.images[0] 
          : (product.imageUrl || ''),
      };
      
      if (productToSave._id) {
        const updatedProduct = await updateProduct(productToSave);
        setProduct(updatedProduct);
        alert('Product updated successfully!');
      } else {
        const newProduct = await createProduct(productToSave);
        setProduct(newProduct);
        alert('Product created successfully!');
      }
      setIsEditing(false);
    } catch (error: any) {
      console.error('Error saving product:', error);
      alert(`Failed to save product: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Product Management</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your product details, pricing, and stock</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg text-sm sm:text-base font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95 w-full sm:w-auto"
        >
          {isEditing ? 'Cancel' : 'Edit Product'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Image Section */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Product Images</h2>
          
          {/* Image Slider */}
          {product.images && product.images.length > 0 ? (
            <div className="mb-4">
              <ImageSlider images={product.images} />
            </div>
          ) : (
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <span className="text-gray-400">No Images</span>
              </div>
            </div>
          )}

          {/* Image URL Management */}
          {isEditing && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddImageUrl()}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
                  />
                  <button
                    onClick={handleAddImageUrl}
                    className="px-4 py-2 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95"
                  >
                    Add
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Enter a valid image URL (JPG, PNG, WebP, etc.)
                </p>
              </div>

              {/* Image List */}
              {product.images && product.images.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image URLs ({product.images.length})
                  </label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {product.images.map((imageUrl, index) => (
                      <div
                        key={index}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <span className="flex-1 text-xs text-gray-600 break-all sm:truncate" title={imageUrl}>
                          {imageUrl}
                        </span>
                        <button
                          onClick={() => handleRemoveImageUrl(index)}
                          className="text-red-500 hover:text-red-700 text-xs sm:text-sm font-medium px-2 self-end sm:self-auto"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Product Details Section */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 space-y-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={product.name}
                onChange={(e) => setProduct({ ...product, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
              />
            ) : (
              <p className="text-lg font-semibold text-gray-900">{product.name}</p>
            )}
          </div>

          {/* Product Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            {isEditing ? (
              <textarea
                value={product.description}
                onChange={(e) => setProduct({ ...product, description: e.target.value })}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none text-neutral-950 placeholder:text-neutral-400"
              />
            ) : (
              <p className="text-gray-700 whitespace-pre-wrap">{product.description}</p>
            )}
          </div>

          {/* Stock Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Status
            </label>
            {isEditing ? (
              <div className="space-y-3">
                <div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={product.inStock}
                      onChange={(e) =>
                        setProduct({ ...product, inStock: e.target.checked })
                      }
                      className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
                    />
                    <span className="text-sm text-gray-700">In Stock</span>
                  </label>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    min="0"
                    value={product.stock}
                    onChange={(e) =>
                      setProduct({ ...product, stock: parseInt(e.target.value) || 0 })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {product.inStock ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    In Stock ({product.stock} items)
                  </span>
                ) : (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                    Out of Stock
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Available Colors */}
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Available Colors</h2>
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
          {product.colors.map((color) => (
            <div
              key={color}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg"
            >
              <span className="font-medium text-gray-900">{color}</span>
              {isEditing && (
                <button
                  onClick={() => handleRemoveColor(color)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
        {isEditing && (
          <div className="flex gap-2">
            <input
              type="text"
              value={newColor}
              onChange={(e) => setNewColor(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddColor()}
              placeholder="Add new color"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
            />
            <button
              onClick={handleAddColor}
              className="px-4 py-2 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              Add Color
            </button>
          </div>
        )}
      </div>

      {/* Price Tiers */}
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Price Tiers (Quantity-based Pricing)</h2>
        <div className="overflow-x-auto mb-4 -mx-4 sm:mx-0 px-4 sm:px-0">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Quantity
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Price per Unit
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Total Price
                </th>
                {isEditing && (
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {product.priceTiers.map((tier, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm text-gray-900">{tier.quantity} {tier.quantity === 1 ? 'piece' : 'pieces'}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">
                    {tier.price.toFixed(0)} tk
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                    {(tier.price * tier.quantity).toFixed(0)} tk
                  </td>
                  {isEditing && (
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleRemovePriceTier(index)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
        {isEditing && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={newTier.quantity}
                onChange={(e) =>
                  setNewTier({ ...newTier, quantity: parseInt(e.target.value) || 1 })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price per Unit (tk)
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={newTier.price}
                onChange={(e) =>
                  setNewTier({ ...newTier, price: parseFloat(e.target.value) || 0 })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleAddPriceTier}
                className="w-full px-4 py-2 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95"
              >
                Add Tier
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-3 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      )}
    </div>
  );
}

