import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_BASE_URL from '../api'

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (res.ok) {
        sessionStorage.setItem('username', data.username)
        sessionStorage.setItem('role', data.role)
        navigate(data.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/user')
      } else {
        setError(data.error || 'Invalid credentials. Please try again.')
      }
    } catch {
      setError('Cannot reach server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrapper">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="card">
        <div className="brand">
          <div className="brand-icon">🔐</div>
          <span className="brand-name">1HR Project</span>
        </div>

        <h1>Welcome Back</h1>
        <p className="subtitle">Sign in to access your personalized dashboard.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text" name="username"
              placeholder="Enter your username"
              value={form.username} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password" name="password"
              placeholder="Enter your password"
              value={form.password} onChange={handleChange} required
            />
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? <><span className="spinner" />Signing In...</> : 'Sign In →'}
          </button>
        </form>

        {error && <div className="msg-error">⚠️ {error}</div>}

        <div className="footer-link">
          Don't have an account? <a onClick={() => navigate('/register')} style={{cursor:'pointer'}}>Create one</a>
        </div>
      </div>
    </div>
  )
}

export default Login
