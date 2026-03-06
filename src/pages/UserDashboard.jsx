import { useNavigate } from 'react-router-dom'

function UserDashboard() {
  const navigate  = useNavigate()
  const username  = sessionStorage.getItem('username') || 'User'
  const initial   = username.charAt(0).toUpperCase()

  const handleLogout = () => { sessionStorage.clear(); navigate('/login') }

  return (
    <div className="page-wrapper">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="card" style={{ maxWidth: 500 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          {/* Avatar */}
          <div style={{
            width: 72, height: 72,
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 800, color: '#fff',
            margin: '0 auto 16px',
            boxShadow: '0 8px 32px rgba(124,58,237,0.4)'
          }}>
            {initial}
          </div>
          <span className="badge badge-user" style={{ marginBottom: 16 }}>👤 User</span>
          <h1 style={{ marginBottom: 4 }}>Welcome back,</h1>
          <h1 style={{ background: 'linear-gradient(135deg,#7c3aed,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {username}!
          </h1>
        </div>

        <div className="divider" />

        {/* Info Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28 }}>
          <div className="stat-card">
            <div style={{ fontSize: 24, marginBottom: 6 }}>🔐</div>
            <div className="stat-label">Access Level</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>Standard</div>
          </div>
          <div className="stat-card">
            <div style={{ fontSize: 24, marginBottom: 6 }}>✅</div>
            <div className="stat-label">Status</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#6ee7b7', marginTop: 4 }}>Active</div>
          </div>
        </div>

        <button className="btn-danger" style={{ width: '100%' }} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default UserDashboard
