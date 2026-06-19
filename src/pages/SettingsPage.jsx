import { useAuth } from '../hooks/useAuth'

function SettingsPage() {
  const { currentUser } = useAuth()

  return (
    <div className="dashboard-page">
      <header className="dashboard-hero">
        <p className="eyebrow">Settings</p>
        <h1>Account & System Settings</h1>
        <p>Configure account preferences, notification parameters, and security policies.</p>
      </header>

      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <section className="card">
          <h2>Account Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', marginTop: 'var(--space-sm)' }}>
            <p><strong>Name:</strong> {currentUser?.name}</p>
            <p><strong>Role:</strong> {currentUser?.role.replace('_', ' ')}</p>
            <p><strong>Email:</strong> {currentUser?.email || 'N/A'}</p>
            <p><strong>Phone:</strong> {currentUser?.phone}</p>
          </div>
        </section>

        <section className="card">
          <h2>Preferences</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>Enable email notifications</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>Enable daily summary reports</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>High contrast dark mode</span>
            </label>
          </div>
        </section>
      </div>
    </div>
  )
}

export default SettingsPage
