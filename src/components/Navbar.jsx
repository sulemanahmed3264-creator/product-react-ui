import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">Product Store</span>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products/new">Naya Product</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  )
}

export default Navbar