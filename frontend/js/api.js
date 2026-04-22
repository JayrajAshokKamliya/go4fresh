const API_URL = 'http://localhost:5000/api';

// Store token in localStorage
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
};

// Get token
export const getAuthToken = () => {
  return localStorage.getItem('token');
};

// API request helper
export const apiRequest = async (endpoint, method = 'GET', data = null) => {
  const url = `${API_URL}${endpoint}`;
  const token = getAuthToken();
  
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    method,
    headers,
  };
  
  if (data) {
    config.body = JSON.stringify(data);
  }
  
  try {
    const response = await fetch(url, config);
    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.message || 'Something went wrong');
    }
    
    return result;
  } catch (error) {
    throw error;
  }
};

// Auth APIs
export const register = (userData) => apiRequest('/auth/register', 'POST', userData);
export const login = (credentials) => apiRequest('/auth/login', 'POST', credentials);
export const getCurrentUser = () => apiRequest('/auth/me', 'GET');

// Product APIs
export const getProducts = () => apiRequest('/products', 'GET');
export const getProduct = (id) => apiRequest(`/products/${id}`, 'GET');
export const createProduct = (productData) => apiRequest('/products', 'POST', productData);
export const updateProduct = (id, productData) => apiRequest(`/products/${id}`, 'PUT', productData);
export const deleteProduct = (id) => apiRequest(`/products/${id}`, 'DELETE');

// Order APIs
export const getOrders = () => apiRequest('/orders', 'GET');
export const getOrder = (id) => apiRequest(`/orders/${id}`, 'GET');
export const createOrder = (orderData) => apiRequest('/orders', 'POST', orderData);
export const updateOrderStatus = (id, status) => apiRequest(`/orders/${id}/status`, 'PUT', { status });
export const deleteOrder = (id) => apiRequest(`/orders/${id}`, 'DELETE');

// Helper function to show notifications
export const showNotification = (message, type = 'success') => {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <span>${type === 'success' ? '✓' : '✗'}</span>
      <span>${message}</span>
    </div>
  `;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Logout
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login.html';
};
