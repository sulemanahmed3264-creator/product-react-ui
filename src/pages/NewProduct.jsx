import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../api/config'
import { useAuth } from '../context/AuthContext'

function NewProduct() {
  const navigate = useNavigate()
  const { token, logout } = useAuth()

  const [form, setForm] = useState({
    name: '',
    price: '',
    category: 'other',
    stock: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    if (form.name.trim().length < 2) {
      setError('Naam kam az kam 2 hurf ka hona chahiye')
      return
    }
    if (Number(form.price) <= 0) {
      setError('Price 0 se zyada honi chahiye')
      return
    }
    if (form.stock === '' || Number(form.stock) < 0) {
      setError('Stock 0 ya us se zyada honi chahiye')
      return
    }

    try {
      setSubmitting(true)

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.name.trim(),
          price: Number(form.price),
          category: form.category,
          stock: Number(form.stock),
        }),
      })

      const json = await response.json()

      // 401: token nahi, ghalat ya expire. Logout karo aur login par bhejo
      if (response.status === 401) {
        logout()
        navigate('/login', { replace: true })
        return
      }

      if (!response.ok) {
        throw new Error(json.message || `Server error: ${response.status}`)
      }

      navigate('/products')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-box">
      <h1>Naya Product</h1>

      {error && <p className="status error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Naam</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} />

        <label htmlFor="price">Price (Rs.)</label>
        <input id="price" name="price" type="number" value={form.price} onChange={handleChange} />

        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={form.category} onChange={handleChange}>
          <option value="other">Other</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="food">Food</option>
        </select>

        <label htmlFor="stock">Stock</label>
        <input id="stock" name="stock" type="number" value={form.stock} onChange={handleChange} />

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? 'Save ho raha hai...' : 'Save karein'}
        </button>
      </form>
    </div>
  )
}

export default NewProduct