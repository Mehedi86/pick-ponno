'use client';

import { useState, FormEvent } from 'react';

interface OrderFormProps {
  onSubmit: (data: {
    customerName: string;
    email: string;
    address: string;
  }) => void;
  disabled?: boolean;
  selectedColor: string;
  quantity: number;
  totalPrice: number;
}

export default function OrderForm({
  onSubmit,
  disabled = false,
  selectedColor,
  quantity,
  totalPrice,
}: OrderFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    address: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-4 sm:p-6 shadow-md space-y-4">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Place Your Order</h3>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <div className="text-sm text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span>Color:</span>
            <span className="font-medium text-gray-900">{selectedColor}</span>
          </div>
          <div className="flex justify-between">
            <span>Quantity:</span>
            <span className="font-medium text-gray-900">{quantity}</span>
          </div>
          <div className="flex justify-between border-t pt-2 mt-2">
            <span className="font-semibold">Total:</span>
            <span className="font-bold text-lg text-gray-900">{totalPrice.toFixed(0)} tk</span>
          </div>
        </div>
      </div>

      {/* Customer Name */}
      <div>
        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="customerName"
          value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400 ${
            errors.customerName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="your name"
        />
        {errors.customerName && (
          <p className="mt-1 text-sm text-red-500">{errors.customerName}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="your email"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
      </div>

      {/* Address */}
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
          Shipping Address <span className="text-red-500">*</span>
        </label>
        <textarea
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          rows={3}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none text-neutral-950 placeholder:text-neutral-400 ${
            errors.address ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="123 Main St, City, State, ZIP Code"
        />
        {errors.address && (
          <p className="mt-1 text-sm text-red-500">{errors.address}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={disabled}
        className={`w-full py-3 rounded-lg font-semibold text-white transition-all shadow-lg ${
          disabled
            ? 'bg-linear-to-r from-gray-400 to-gray-500 cursor-not-allowed'
            : 'bg-linear-to-r from-gray-800 via-gray-900 to-black hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 active:scale-95 shadow-xl hover:shadow-2xl'
        }`}
      >
        {disabled ? 'Out of Stock' : 'Place Order'}
      </button>
    </form>
  );
}

