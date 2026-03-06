import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="page-wrapper">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="card hero-card">
        <div className="hero-icon">🔐</div>

        <h1>
          Secure <span>Role-Based</span><br />Auth System
        </h1>
        <p className="subtitle">
          A modern full-stack application with JWT-powered authentication,
          role-based dashboards, and real-time access control.
        </p>

        <div className="hero-btns">
          <button className="btn-primary" onClick={() => navigate('/register')}>
            Get Started
          </button>
          <button className="btn-secondary" onClick={() => navigate('/login')}>
            Sign In
          </button>
        </div>

        <div className="feature-pills">
          <div className="pill"><span className="pill-dot" />Role-Based Access</div>
          <div className="pill"><span className="pill-dot" />Spring Boot API</div>
          <div className="pill"><span className="pill-dot" />MySQL / PostgreSQL</div>
        </div>
      </div>
    </div>
  )
}

export default Home
