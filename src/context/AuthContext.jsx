import { createContext, useContext, useState } from 'react'
import { AUTH_URL } from '../api/config'

const AuthContext = createContext(null)

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

// Page refresh par localStorage se purana login wapas uthao
// Token ke andar exp (seconds) hota hai. Expire hua ya kharab hai to true
function isExpired(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(base64))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

// Page refresh par localStorage se purana login wapas uthao
function readStored() {
  try {
    const token = localStorage.getItem(TOKEN_KEY)
    const user = JSON.parse(localStorage.getItem(USER_KEY))

    if (!token || !user || isExpired(token)) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      return { token: null, user: null }
    }

    return { token, user }
  } catch {
    return { token: null, user: null }
  }
}

// Backend ko POST bhejne ka helper
async function post(path, body) {
  let res
  try {
    res = await fetch(`${AUTH_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new Error('Server se connection nahi ho raha')
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Kuch ghalat ho gaya')
  return data
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readStored)

  const login = async (email, password) => {
    const data = await post('/login', { email, password })
    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(USER_KEY, JSON.stringify(data.data))
    setAuth({ token: data.token, user: data.data })
  }

  const register = async (name, email, password) => {
    await post('/register', { name, email, password })
    await login(email, password) // register ke baad seedha login
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setAuth({ token: null, user: null })
  }

  const value = {
    user: auth.user,
    token: auth.token,
    isLoggedIn: Boolean(auth.token),
    isAdmin: auth.user?.role === 'admin',
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}