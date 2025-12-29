'use client';

import { useState, useEffect } from 'react';
import { getProduct, getOrders } from '@/lib/api';
import Link from 'next/link';
import { Product, Order } from '@/types';

export default function AdminDashboard() {
  const [product, setProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [fetchedProduct, fetchedOrders] = await Promise.all([
          getProduct().catch(() => null),
          getOrders().catch(() => []),
        ]);
        setProduct(fetchedProduct);
        setOrders(fetchedOrders);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const totalOrders = orders.length;
  const confirmedOrders = orders.filter((o) => o.confirmed).length;
  const pendingOrders = orders.filter((o) => !o.confirmed).length;
  const totalRevenue = orders
    .filter((o) => o.confirmed)
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const stats = [
    {
      title: 'Total Orders',
      value: totalOrders,
      icon: '🛒',
      color: 'bg-blue-500',
      link: '/admin/orders',
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      icon: '⏳',
      color: 'bg-yellow-500',
      link: '/admin/orders?filter=pending',
    },
    {
      title: 'Confirmed Orders',
      value: confirmedOrders,
      icon: '✅',
      color: 'bg-green-500',
      link: '/admin/orders?filter=confirmed',
    },
    {
      title: 'Total Revenue',
      value: `${totalRevenue.toFixed(0)} tk`,
      icon: '💰',
      color: 'bg-purple-500',
      link: '/admin/orders',
    },
  ];

  const stockStatus = product ? (
    product.inStock ? (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
        In Stock ({product.stock} items)
      </span>
    ) : (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
        Out of Stock
      </span>
    )
  ) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-sm sm:text-base text-gray-600">Overview of your store performance</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link
            key={stat.title}
            href={stat.link}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stock Status */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Product Stock Status</h2>
          <Link
            href="/admin/products"
            className="text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            Manage Product →
          </Link>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 mb-1">{product?.name || 'No product'}</h3>
            <p className="text-sm text-gray-600">{product?.description.substring(0, 100) || 'No description'}...</p>
          </div>
          <div className="self-start sm:self-auto sm:ml-auto">{stockStatus || <span className="text-gray-500">No product</span>}</div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-3 px-4 text-sm text-gray-600 text-center">
                    Loading...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-3 px-4 text-sm text-gray-600 text-center">
                    No orders yet
                  </td>
                </tr>
              ) : (
                orders.slice(0, 5).map((order) => (
                <tr key={order._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{order.customerName}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">
                    {order.totalPrice.toFixed(0)} tk
                  </td>
                  <td className="py-3 px-4">
                    {order.confirmed ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Confirmed
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

