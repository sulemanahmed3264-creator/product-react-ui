import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ProductCard.css'

function ProductCard({ id, name, price, image, inStock = true }) {
  const [quantity, setQuantity] = useState(0)

  return (
    <div className="card">
      <Link to={`/products/${id}`}>
        <img src={image} alt={name} />
        <h3>{name}</h3>
      </Link>
      <p className="price">Rs. {price}</p>
      <span className={inStock ? 'badge in' : 'badge out'}>
        {inStock ? 'Stock mein hai' : 'Khatam'}
      </span>

      {inStock && (
        <div className="counter">
          <button onClick={() => setQuantity(quantity - 1)} disabled={quantity === 0}>
            -
          </button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
      )}

      {quantity > 0 && <p>Total: Rs. {price * quantity}</p>}
    </div>
  )
}

export default ProductCard