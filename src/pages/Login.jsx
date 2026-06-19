import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { mockUsers } from '../mocks/users'
import { Mail, Phone, Lock, AlertCircle, School, ChevronDown, ChevronUp, Terminal } from 'lucide-react'

function Login() {
  const navigate = useNavigate()
  const { login, switchRole, isAuthenticated, logout, currentUser } = useAuth()

  const [activeTab, setActiveTab] = useState('staff') // 'staff' | 'parent'
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showDevPanel, setShowDevPanel] = useState(false)
  const [showDemoCredentials, setShowDemoCredentials] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const identifier = activeTab === 'staff' ? email : phone
    if (!identifier || !password) {
      setError('Please fill in all fields')
      return
    }

    const res = login(identifier, password, activeTab)
    if (res?.success) {
      navigate('/dashboard', { replace: true })
    } else {
      setError(res?.message || 'Authentication failed')
    }
  }

  const handleDevSwitch = (role) => {
    switchRole(role)
    navigate('/dashboard', { replace: true })
  }

  return (
    <main className="page page-login animate-fade-in">
      <div className="login-container">
        <div className="login-brand">
          <div className="brand-logo">
            <School size={32} />
          </div>
          <h1>School ERP</h1>
          <p className="subtitle">All-in-one management portal for smart schools</p>
        </div>

        <section className="panel panel-login glass">
          {isAuthenticated && currentUser ? (
            <div className="login-status">
              <div className="success-badge">
                <span className="dot"></span> Active Session
              </div>
              <p>
                Signed in as <strong>{currentUser.name}</strong>
              </p>
              <p className="text-muted text-xs">Role: {currentUser.role.replace('_', ' ')}</p>
              
              <div className="flex gap-sm justify-center mt-md">
                <button
                  type="button"
                  className="button"
                  onClick={() => navigate('/dashboard')}
                >
                  Go to Dashboard
                </button>
                <button type="button" className="button secondary" onClick={logout}>
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="login-tabs">
                <button
                  type="button"
                  className={`tab-btn ${activeTab === 'staff' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab('staff')
                    setError('')
                    setPassword('')
                  }}
                >
                  Staff Login
                </button>
                <button
                  type="button"
                  className={`tab-btn ${activeTab === 'parent' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab('parent')
                    setError('')
                    setPassword('')
                  }}
                >
                  Parent Login
                </button>
              </div>

              {error && (
                <div className="login-error flex items-center gap-xs">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="login-form">
                {activeTab === 'staff' ? (
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <div className="input-icon-wrapper">
                      <Mail size={18} className="input-icon" />
                      <input
                        id="email"
                        type="email"
                        placeholder="admin@demo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div className="form-group">
                    <label htmlFor="phone">Mobile Number</label>
                    <div className="input-icon-wrapper">
                      <Phone size={18} className="input-icon" />
                      <input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-icon-wrapper">
                    <Lock size={18} className="input-icon" />
                    <input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="button submit-btn">
                  Sign In
                </button>
              </form>

              {/* Collapsible Demo Credentials Panel */}
              <div className="demo-credentials-container">
                <button
                  type="button"
                  className="demo-credentials-toggle flex items-center justify-between"
                  onClick={() => setShowDemoCredentials(!showDemoCredentials)}
                >
                  <span className="flex items-center gap-xs text-xs font-semibold">
                    Demo Credentials
                  </span>
                  {showDemoCredentials ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {showDemoCredentials && (
                  <div className="demo-credentials-content animate-fade-in">
                    <div className="credential-group">
                      <strong>Staff Roles:</strong>
                      <ul>
                        <li>Platform Owner: <code>owner@demo.com</code></li>
                        <li>School Admin: <code>admin@demo.com</code></li>
                        <li>Teacher: <code>teacher@demo.com</code></li>
                      </ul>
                    </div>
                    <div className="credential-group">
                      <strong>Parent Role:</strong>
                      <ul>
                        <li>Mobile: <code>9876543210</code></li>
                      </ul>
                    </div>
                    <div className="credential-group">
                      <strong>Password:</strong> <code>password123</code> (all users)
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </section>

        {/* Collapsible Developer Shortcut Panel */}
        <section className="dev-panel-container">
          <button
            type="button"
            className="dev-panel-toggle flex items-center justify-between"
            onClick={() => setShowDevPanel(!showDevPanel)}
          >
            <span className="flex items-center gap-xs text-xs">
              <Terminal size={14} />
              Developer Tools
            </span>
            {showDevPanel ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          
          {showDevPanel && (
            <div className="dev-panel-content animate-fade-in glass">
              <p className="text-xs text-muted mb-sm">
                Click a button below to simulate immediate session bypass:
              </p>
              <div className="dev-role-grid">
                {Object.entries(mockUsers).map(([role, user]) => (
                  <button
                    key={role}
                    type="button"
                    className="dev-role-btn"
                    onClick={() => handleDevSwitch(role)}
                  >
                    {user.role.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Login
