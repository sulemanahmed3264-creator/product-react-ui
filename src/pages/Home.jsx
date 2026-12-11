
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Product Store mein khush amdeed</h1>
      <p>Behtareen products, munasib qeematon par.</p>
      <button className="btn" onClick={() => navigate('/products')}>
        Products dekhein
      </button>
    </div>
  )
}
export default Home