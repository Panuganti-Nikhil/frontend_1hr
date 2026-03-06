import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_BASE_URL from '../api'

function AdminDashboard() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchUsers = async () => {
    setError(''); setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/users`)
      if (res.ok) {
        const data = await res.json()
        setUsers(data)
        setLoaded(true)
      } else {
        setError('Failed to fetch users.')
      }
    } catch {
      setError('Cannot reach server.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => { sessionStorage.clear(); navigate('/login') }

  const adminCount = users.filter(u => u.role === 'ADMIN').length
  const userCount  = users.filter(u => u.role === 'USER').length

  return (
    <div className="page-wrapper" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="card card-wide">
        {/* Header */}
        <div className="dash-header">
          <div className="dash-title">
            <div className="brand" style={{ marginBottom: '8px' }}>
              <div className="brand-icon" style={{ width: 36, height: 36, fontSize: 16 }}>🛡️</div>
              <span className="brand-name">Admin Panel</span>
            </div>
            <h1>Admin Dashboard</h1>
            <p>Manage users and monitor your platform</p>
          </div>
          <div className="dash-actions">
            <button className="btn-secondary" onClick={fetchUsers} disabled={loading}>
              {loading ? <><span className="spinner" />Loading...</> : '👥 View All Users'}
            </button>
            <button className="btn-danger" onClick={handleLogout}>Sign Out</button>
          </div>
        </div>

        {/* Stats — only show after loading */}
        {loaded && (
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-value">{users.length}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{adminCount}</div>
              <div className="stat-label">Admins</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{userCount}</div>
              <div className="stat-label">Regular Users</div>
            </div>
          </div>
        )}

        {error && <div className="msg-error">⚠️ {error}</div>}

        {/* Users Table */}
        {loaded && (
          <div className="table-wrapper">
            <div className="table-header-bar">
              <span>All Registered Users</span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{users.length} records</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 32 }}>No users found</td></tr>
                ) : (
                  users.map(u => (
                    <tr key={u.id}>
                      <td>#{u.id}</td>
                      <td style={{ fontWeight: 600 }}>{u.username}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>
                          {u.role === 'ADMIN' ? '🛡️' : '👤'} {u.role}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Empty state before load */}
        {!loaded && !loading && (
          <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>👥</div>
            <p style={{ fontSize: 15, fontWeight: 500 }}>Click "View All Users" to load the user list</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
