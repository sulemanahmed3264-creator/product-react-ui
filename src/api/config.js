export const API_BASE =
  import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

export const API_URL = import.meta.env.VITE_API_URL || `${API_BASE}/products`

export const AUTH_URL = `${API_BASE}/auth`