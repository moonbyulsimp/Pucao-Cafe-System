const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8080/api').replace(/\/+$/, '')

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try {
      const data = await res.json()
      if (data?.error) message = data.error
    } catch {
      // ignore non-json errors
    }
    throw new Error(message)
  }
  if (res.status === 204) return null
  return res.json()
}

export const api = {
  // Auth & Users
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  getStaffAccounts: () => request('/users/staff'),
  createStaffAccount: (payload) => request('/users/staff', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (id, payload) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  getNotifications: (userId) => request(`/notifications/${userId}`),
  markNotificationRead: (id) => request(`/notifications/${id}/read`, { method: 'PATCH' }),
  markAllNotificationsRead: (userId) => request(`/notifications/user/${userId}/read-all`, { method: 'PATCH' }),

  // Menu
  getCategories: () => request('/menu/categories'),
  createCategory: (payload) => request('/menu/categories', { method: 'POST', body: JSON.stringify(payload) }),
  getProducts: () => request('/menu/products'),
  createProduct: (payload) => request('/menu/products', { method: 'POST', body: JSON.stringify(payload) }),
  updateProduct: (id, payload) => request(`/menu/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  toggleProductAvailability: (id, isAvailable) =>
    request(`/menu/products/${id}/availability`, { method: 'PATCH', body: JSON.stringify({ isAvailable }) }),
  archiveProduct: (id) => request(`/menu/products/${id}`, { method: 'DELETE' }),

  // Orders & Zones
  getOrders: (email) => request(email ? `/orders?email=${encodeURIComponent(email)}` : '/orders'),
  getOrdersPage: ({ page = 0, size = 10, status, type, search } = {}) => {
    const params = new URLSearchParams({ page: String(page), size: String(size) })
    if (status && status !== 'All') params.set('status', status)
    if (type && !type.startsWith('All')) params.set('type', type)
    if (search && search.trim()) params.set('search', search.trim())
    return request(`/orders/paged?${params}`)
  },
  createOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  updateOrderStatus: (id, status, cancellationReason) =>
    request(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, cancellationReason }) }),
  getZones: () => request('/delivery-zones'),
  createZone: (payload) => request('/delivery-zones', { method: 'POST', body: JSON.stringify(payload) }),
  updateZone: (id, payload) => request(`/delivery-zones/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),

  // Payments
  getPayments: (email) => request(email ? `/payments?email=${encodeURIComponent(email)}` : '/payments'),
  submitPayment: (payload) => request('/payments', { method: 'POST', body: JSON.stringify(payload) }),
  verifyPayment: (id, status) => request(`/payments/${id}/verify`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  refundPayment: (id) => request(`/payments/${id}/refund`, { method: 'PATCH' }),
}
