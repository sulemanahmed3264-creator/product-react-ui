import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, adminOnly = false }) {
  const { isLoggedIn, isAdmin } = useAuth()
  const location = useLocation()

  // 1) Login nahi: login page par bhejo, aur batao ke kahan jana tha
  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // 2) Login hai, lekin admin chahiye aur user admin nahi
  if (adminOnly && !isAdmin) {
    return (
      <div className="form-box">
        <h1>Ijazat nahi hai</h1>
        <p className="status error">
          Ye page sirf admin ke liye hai (403 Forbidden).
        </p>
      </div>
    )
  }

  // 3) Sab theek
  return children
}

export default ProtectedRoute