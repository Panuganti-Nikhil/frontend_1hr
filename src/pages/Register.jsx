import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_BASE_URL from '../api'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', role: 'USER', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(''); setError(''); setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setMessage('Account created! Redirecting to login...')
        setTimeout(() => navigate('/login'), 1500)
      } else {
        setError('Registration failed. Please try again.')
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

        <h1>Create Account</h1>
        <p className="subtitle">Join the platform and get access based on your role.</p>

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
            <label>Email Address</label>
            <input
              type="email" name="email"
              placeholder="you@example.com"
              value={form.email} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="USER">👤  User</option>
              <option value="ADMIN">🛡️  Admin</option>
            </select>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password" name="password"
              placeholder="Create a strong password"
              value={form.password} onChange={handleChange} required
            />
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? <><span className="spinner" />Creating Account...</> : 'Create Account →'}
          </button>
        </form>

        {message && <div className="msg-success">✅ {message}</div>}
        {error   && <div className="msg-error">⚠️ {error}</div>}

        <div className="footer-link">
          Already have an account? <a onClick={() => navigate('/login')} style={{cursor:'pointer'}}>Sign in</a>
        </div>
      </div>
    </div>
  )
}

export default Register
