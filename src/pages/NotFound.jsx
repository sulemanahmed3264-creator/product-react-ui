import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div>
      <h1>404 - Page nahi mila</h1>
      <Link to="/">Home par wapas jayein</Link>
    </div>
  )
}

export default NotFound