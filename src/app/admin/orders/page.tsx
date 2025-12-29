'use client';

import { useState, useMemo } from 'react';
import { mockOrders, groupOrdersByDate, Order } from '@/lib/mockData';

export default function OrdersPage() {
  // Get today's date in YYYY-MM-DD format for default filter
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [orderIdFilter, setOrderIdFilter] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed'>('all');
  const [filterDate, setFilterDate] = useState<string>(getTodayDate());
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');

  // Filter and sort orders
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = [...mockOrders];

    // Apply date filter (show only orders from selected date)
    if (filterDate) {
      const selectedDate = new Date(filterDate);
      selectedDate.setHours(0, 0, 0, 0);
      
      filtered = filtered.filter((order) => {
        const orderDate = new Date(order.orderDate);
        orderDate.setHours(0, 0, 0, 0);
        return orderDate.getTime() === selectedDate.getTime();
      });
    }

    // Apply order ID filter
    if (orderIdFilter.trim()) {
      const orderId = orderIdFilter.trim().toLowerCase();
      filtered = filtered.filter((order) =>
        order._id?.toLowerCase().includes(orderId)
      );
    }

    // Apply search filter (name/email)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (order) =>
          order.customerName.toLowerCase().includes(query) ||
          order.email.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((order) =>
        filterStatus === 'confirmed' ? order.confirmed : !order.confirmed
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
        case 'date-asc':
          return new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
        case 'amount-desc':
          return b.totalPrice - a.totalPrice;
        case 'amount-asc':
          return a.totalPrice - b.totalPrice;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, orderIdFilter, filterStatus, filterDate, sortBy]);

  // Group orders by date
  const groupedOrders = useMemo(() => {
    return groupOrdersByDate(filteredAndSortedOrders);
  }, [filteredAndSortedOrders]);

  const handleConfirmOrder = (orderId: string) => {
    // In real app, this would call an API
    console.log('Confirming order:', orderId);
    alert('Order confirmed! (This is a mock - no actual update occurred)');
  };

  const handleDeleteOrder = (orderId: string) => {
      if (confirm('Are you sure you want to delete this order?')) {
        // In real app, this would call an API
        console.log('Deleting order:', orderId);
        alert('Order deleted! (This is a mock - no actual deletion occurred)');
    }
  };

  const handleExportCSV = () => {
    // Create CSV content
    const headers = ['Order ID', 'Customer Name', 'Email', 'Address', 'Color', 'Quantity', 'Total Price', 'Date', 'Status'];
    const rows = filteredAndSortedOrders.map((order) => [
      order._id || '',
      order.customerName,
      order.email,
      order.address,
      order.selectedColor,
      order.quantity.toString(),
      order.totalPrice.toFixed(2),
      new Date(order.orderDate).toLocaleString(),
      order.confirmed ? 'Confirmed' : 'Pending',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const totalOrders = filteredAndSortedOrders.length;
  const totalRevenue = filteredAndSortedOrders
    .filter((o) => o.confirmed)
    .reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
          <p className="text-sm sm:text-base text-gray-600">View and manage all customer orders</p>
        </div>
        <button
          onClick={handleExportCSV}
          className="px-4 py-2 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white rounded-lg text-sm sm:text-base font-semibold hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl active:scale-95 w-full sm:w-auto"
        >
          Export to CSV
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm font-medium text-gray-600 mb-1">Total Orders</p>
          <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
          <p className="text-2xl font-bold text-gray-900">{totalRevenue.toFixed(0)} tk</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm font-medium text-gray-600 mb-1">Pending Orders</p>
          <p className="text-2xl font-bold text-yellow-600">
            {filteredAndSortedOrders.filter((o) => !o.confirmed).length}
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Date Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Date
            </label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
            />
            <button
              onClick={() => setFilterDate(getTodayDate())}
              className="mt-2 text-xs text-gray-600 hover:text-gray-900 underline"
            >
              Show Today
            </button>
          </div>

          {/* Order ID Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Order ID
            </label>
            <input
              type="text"
              value={orderIdFilter}
              onChange={(e) => setOrderIdFilter(e.target.value)}
              placeholder="Enter order ID..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
            />
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search by Name or Email
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search orders..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-neutral-950 placeholder:text-neutral-400"
            />
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="date-desc">Date (Newest First)</option>
              <option value="date-asc">Date (Oldest First)</option>
              <option value="amount-desc">Amount (High to Low)</option>
              <option value="amount-asc">Amount (Low to High)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders List Grouped by Date */}
      <div className="space-y-6">
        {groupedOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-gray-600 text-lg">No orders found matching your criteria.</p>
          </div>
        ) : (
          groupedOrders.map((group) => (
            <div key={group.date} className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Date Header */}
              <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                  {group.date}
                  <span className="ml-2 text-xs sm:text-sm font-normal text-gray-600">
                    ({group.orders.length} {group.orders.length === 1 ? 'order' : 'orders'})
                  </span>
                </h2>
              </div>

              {/* Orders for this date */}
              <div className="divide-y divide-gray-200">
                {group.orders.map((order) => (
                  <div key={order._id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      {/* Order Info */}
                      <div className="lg:col-span-8 space-y-2">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900">{order.customerName}</h3>
                              <span className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-0.5 rounded w-fit">
                                ID: {order._id}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 break-all">{order.email}</p>
                          </div>
                          <div className="self-start sm:self-auto">
                            {order.confirmed ? (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Confirmed
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                Pending
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 break-words">{order.address}</p>
                        <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600">
                          <span>
                            <strong>Color:</strong> {order.selectedColor}
                          </span>
                          <span>
                            <strong>Quantity:</strong> {order.quantity}
                          </span>
                          <span>
                            <strong>Time:</strong>{' '}
                            {new Date(order.orderDate).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>

                      {/* Order Total and Actions */}
                      <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start sm:items-end lg:items-end justify-between lg:justify-between gap-4 border-t lg:border-t-0 pt-4 lg:pt-0">
                        <div className="text-left sm:text-right w-full sm:w-auto">
                          <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Amount</p>
                          <p className="text-xl sm:text-2xl font-bold text-gray-900">
                            {order.totalPrice.toFixed(0)} tk
                          </p>
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                          {!order.confirmed && (
                            <button
                              onClick={() => handleConfirmOrder(order._id || '')}
                              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-green-600 hover:via-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg active:scale-95"
                            >
                              Confirm
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteOrder(order._id || '')}
                            className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-gradient-to-r from-red-500 via-red-600 to-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-red-600 hover:via-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg active:scale-95"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

