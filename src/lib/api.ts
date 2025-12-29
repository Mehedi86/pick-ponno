// API utility functions for interacting with the backend

import { Product, Order } from '@/types';

const API_BASE = '/api';

// Product API functions
export async function getProduct(id?: string): Promise<Product> {
  const url = id ? `${API_BASE}/products?id=${id}` : `${API_BASE}/products`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  const data = await response.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function getAllProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
}

export async function createProduct(product: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const response = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create product');
  }
  return response.json();
}

export async function updateProduct(product: Product): Promise<Product> {
  const response = await fetch(`${API_BASE}/products`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update product');
  }
  return response.json();
}

export async function deleteProduct(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/products?id=${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to delete product');
  }
}

// Order API functions
export async function getOrders(filters?: {
  orderId?: string;
  date?: string;
  status?: 'all' | 'pending' | 'confirmed';
  search?: string;
}): Promise<Order[]> {
  const params = new URLSearchParams();
  if (filters?.orderId) params.append('orderId', filters.orderId);
  if (filters?.date && filters.date.trim()) params.append('date', filters.date);
  if (filters?.status && filters.status !== 'all') params.append('status', filters.status);
  if (filters?.search) params.append('search', filters.search);

  const url = `${API_BASE}/orders${params.toString() ? `?${params.toString()}` : ''}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch orders');
  }
  return response.json();
}

export async function getOrder(id: string): Promise<Order> {
  const response = await fetch(`${API_BASE}/orders/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch order');
  }
  return response.json();
}

export async function createOrder(order: Omit<Order, '_id' | 'createdAt' | 'updatedAt' | 'confirmed'>): Promise<Order> {
  const response = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...order,
      orderDate: order.orderDate || new Date(),
      confirmed: false,
    }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create order');
  }
  return response.json();
}

export async function updateOrder(order: Order): Promise<Order> {
  const response = await fetch(`${API_BASE}/orders`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update order');
  }
  return response.json();
}

export async function confirmOrder(id: string): Promise<Order> {
  console.log('Confirming order with ID:', id);
  const response = await fetch(`${API_BASE}/orders/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ confirmed: true }),
  });
  
  if (!response.ok) {
    let errorMessage = 'Failed to confirm order';
    try {
      const error = await response.json();
      console.error('Failed to confirm order:', error, 'Status:', response.status);
      errorMessage = error.error || error.message || `Server error (${response.status})`;
    } catch (e) {
      // If response is not JSON, get text
      const text = await response.text();
      console.error('Failed to confirm order (non-JSON):', text, 'Status:', response.status);
      errorMessage = text || `Server error (${response.status})`;
    }
    throw new Error(errorMessage);
  }
  
  const result = await response.json();
  console.log('Order confirmed successfully:', result);
  return result;
}

export async function deleteOrder(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/orders/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to delete order');
  }
}

