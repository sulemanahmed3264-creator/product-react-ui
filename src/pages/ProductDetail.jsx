import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { API_URL } from '../api/config'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadProduct() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`${API_URL}/${id}`)
        if (!response.ok) {
          throw new Error('Product nahi mila')
        }

        const json = await response.json()
        if (!ignore) setProduct(json.data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadProduct()

    return () => {
      ignore = true
    }
  }, [id])

  if (loading) return <p className="status">Loading...</p>

  if (error || !product) {
    return (
      <div>
        <p className="status error">Error: {error || 'Product nahi mila'}</p>
        <Link to="/products">Products par wapas jayein</Link>
      </div>
    )
  }

  return (
    <div className="detail">
      <button className="btn" onClick={() => navigate(-1)}>
        &larr; Wapas
      </button>

      <h1>{product.name}</h1>
      <img
        src={`https://placehold.co/400x250?text=${encodeURIComponent(product.name)}`}
        alt={product.name}
      />
      <p>Category: {product.categoryId?.name || product.category}</p>
      {product.sku && <p>SKU: {product.sku}</p>}
      <p className="price">Rs. {product.price}</p>
      <p>{product.stock > 0 ? `Stock mein hai (${product.stock})` : 'Khatam'}</p>
    </div>
  )
}

export default ProductDetail