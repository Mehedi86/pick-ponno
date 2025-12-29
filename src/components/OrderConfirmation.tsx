'use client';

interface OrderConfirmationProps {
  order: {
    customerName: string;
    email: string;
    address: string;
    selectedColor: string;
    quantity: number;
    totalPrice: number;
  };
}

export default function OrderConfirmation({ order }: OrderConfirmationProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8 md:p-12">
        {/* Success Icon */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <svg
              className="w-12 h-12 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">
            Thank you for your purchase. We've received your order and will process it shortly.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-medium text-gray-900">
                #{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Customer Name:</span>
              <span className="font-medium text-gray-900">{order.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Email:</span>
              <span className="font-medium text-gray-900">{order.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping Address:</span>
              <span className="font-medium text-gray-900 text-right max-w-xs">
                {order.address}
              </span>
            </div>
            <div className="border-t pt-3 mt-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Color:</span>
                <span className="font-medium text-gray-900">{order.selectedColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quantity:</span>
                <span className="font-medium text-gray-900">{order.quantity}</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
                <span className="text-2xl font-bold text-gray-900">
                  {order.totalPrice.toFixed(0)} tk
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>You will receive an order confirmation email shortly</li>
            <li>We'll notify you when your order ships</li>
            <li>Expected delivery: 3-5 business days</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => window.location.href = '/'}
            className="flex-1 py-3 px-6 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 px-6 bg-gradient-to-br from-white to-gray-50 border-2 border-gray-300 text-gray-900 rounded-lg font-semibold hover:from-gray-50 hover:to-gray-100 hover:border-gray-400 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}

