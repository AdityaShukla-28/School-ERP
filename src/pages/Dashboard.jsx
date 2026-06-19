import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { DEFAULT_DASHBOARDS } from '../contexts/AuthContext'

function Dashboard() {
  const navigate = useNavigate()
  const { currentUser, logout } = useAuth()
  const dashboardPath = DEFAULT_DASHBOARDS[currentUser?.role] || '/dashboard'

  return (
    <main className="page page-dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">ERP Dashboard</p>
          <h1>Welcome back, {currentUser?.name || 'User'}</h1>
          <p className="subtitle">
            You are signed in as <strong>{currentUser?.role.replace('_', ' ')}</strong>.
          </p>
        </div>

        <div className="dashboard-actions">
          <button type="button" className="button" onClick={() => navigate(dashboardPath)}>
            Go to role dashboard
          </button>
          <button type="button" className="button secondary" onClick={() => {
            logout()
            navigate('/login', { replace: true })
          }}>
            Sign out
          </button>
        </div>
      </header>

      <section className="dashboard-grid">
        <article className="card">
          <h2>Role overview</h2>
          <p>
            Your school ERP role determines which dashboard sections and data are available.
            Use the navigation buttons to explore role-specific workflows.
          </p>
        </article>

        <article className="card">
          <h2>Quick actions</h2>
          <ul>
            <li>View student and class details</li>
            <li>Manage attendance and schedules</li>
            <li>Review school performance data</li>
          </ul>
        </article>

        <article className="card">
          <h2>Next steps</h2>
          <p>
            Expand the ERP with pages for classes, students, teachers, attendance, and admin controls.
          </p>
        </article>
      </section>
    </main>
  )
}

export default Dashboard
