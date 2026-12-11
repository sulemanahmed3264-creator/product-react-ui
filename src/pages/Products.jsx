import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { API_URL } from '../api/config'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [onlyInStock, setOnlyInStock] = useState(false)

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`Server ne error diya: ${response.status}`)
        }

        const json = await response.json()
        if (!ignore) setProducts(json.data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadProducts()

    return () => {
      ignore = true
    }
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesStock = onlyInStock ? product.stock > 0 : true
    return matchesSearch && matchesStock
  })

  if (loading) return <p className="status">Loading...</p>
  if (error) return <p className="status error">Error: {error}</p>

  return (
    <div>
      <h1>Products</h1>

      <input
        type="text"
        placeholder="Product dhoondein..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <label className="filter">
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(e) => setOnlyInStock(e.target.checked)}
        />
        Sirf stock wale
      </label>

      <p>
        {filteredProducts.length} / {products.length} products
      </p>

      {filteredProducts.length > 0 ? (
        <div className="grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              id={product._id}
              name={product.name}
              price={product.price}
              image={`https://placehold.co/200x150?text=${encodeURIComponent(product.name)}`}
              inStock={product.stock > 0}
            />
          ))}
        </div>
      ) : (
        <p className="empty">Koi product nahi mila.</p>
      )}
    </div>
  )
}

export default Products