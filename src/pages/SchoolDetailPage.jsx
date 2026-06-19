import { useParams, Link } from 'react-router-dom'
import { getSchoolById } from '../mocks/schools'
import { allUsers } from '../mocks/users'
import PageContainer from '../components/PageContainer'
import Badge from '../components/Badge'
import './SchoolDetailPage.css'

function SchoolDetailPage() {
  const { id } = useParams()
  const school = getSchoolById(id)

  if (!school) {
    return (
      <PageContainer
        title="School Profile Error"
        eyebrow="Registry"
        description="The requested school profile could not be found."
      >
        <div className="card" style={{ padding: 'var(--space-lg)', textAlign: 'center' }}>
          <p className="text-muted" style={{ marginBottom: 'var(--space-md)' }}>
            The school ID does not exist or may have been deleted.
          </p>
          <Link to="/dashboard/schools" className="button">
            Back to Registry
          </Link>
        </div>
      </PageContainer>
    )
  }

  // Find administrative user details
  const adminUser = allUsers.find((u) => u.id === school.adminId)

  // Edit action button for top header
  const editAction = (
    <Link to={`/dashboard/schools/${school.id}/edit`} className="button" style={{ display: 'inline-flex', alignItems: 'center' }}>
      Edit School
    </Link>
  )

  return (
    <PageContainer
      title={school.name}
      eyebrow="School Profile"
      description={`Onboarded on ${school.createdAt || 'N/A'}`}
      actions={editAction}
    >
      <div className="detail-grid">
        {/* Left Column: Profile sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          {/* Section 1: Location & Details */}
          <div className="detail-section">
            <h3>Contact & Location details</h3>
            <ul className="metadata-list">
              <li className="metadata-item">
                <span className="metadata-label">Phone Contact</span>
                <span className="metadata-value">{school.phone}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Email Address</span>
                <span className="metadata-value">{school.email}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Street Address</span>
                <span className="metadata-value">{school.address}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">City</span>
                <span className="metadata-value">{school.city}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">State / Region</span>
                <span className="metadata-value">{school.state}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Platform Status</span>
                <span className="metadata-value">
                  <Badge type={school.status === 'active' ? 'success' : 'error'}>
                    {school.status}
                  </Badge>
                </span>
              </li>
            </ul>
          </div>

          {/* Section 2: Administrator info */}
          <div className="detail-section">
            <h3>Primary Administrator Profile</h3>
            <ul className="metadata-list">
              <li className="metadata-item">
                <span className="metadata-label">Admin Name</span>
                <span className="metadata-value">{school.adminName}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Email (Login ID)</span>
                <span className="metadata-value">{adminUser?.email || 'N/A'}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Phone Number</span>
                <span className="metadata-value">{adminUser?.phone || 'N/A'}</span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Temporary Password</span>
                <span className="metadata-value"><code>password123</code></span>
              </li>
              <li className="metadata-item">
                <span className="metadata-label">Account Status</span>
                <span className="metadata-value">
                  <Badge type={adminUser?.status === 'active' ? 'success' : 'error'}>
                    {adminUser?.status || 'active'}
                  </Badge>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Platform metrics */}
        <div className="side-stats-panel">
          <div className="detail-section">
            <h3>School Metrics</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'var(--space-xs)' }}>
              <div className="card-stat" style={{ padding: 'var(--space-md)' }}>
                <h2 style={{ fontSize: '10px' }}>Enrolled Students</h2>
                <p style={{ fontSize: 'var(--font-size-2xl)' }}>{school.studentCount}</p>
              </div>
              <div className="card-stat" style={{ padding: 'var(--space-md)' }}>
                <h2 style={{ fontSize: '10px' }}>Active Teachers</h2>
                <p style={{ fontSize: 'var(--font-size-2xl)' }}>{school.teacherCount}</p>
              </div>
              <div className="card-stat" style={{ padding: 'var(--space-md)' }}>
                <h2 style={{ fontSize: '10px' }}>Tenant ID</h2>
                <p style={{ fontSize: 'var(--font-size-md)', fontFamily: 'var(--mono)', marginTop: 'var(--space-2xs)' }}>
                  {school.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

export default SchoolDetailPage
