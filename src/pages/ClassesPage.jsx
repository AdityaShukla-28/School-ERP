import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getClassesBySchool } from '../mocks/classes'
import { getSectionsByClass } from '../mocks/sections'
import PageContainer from '../components/PageContainer'
import Badge from '../components/Badge'
import './ClassesPage.css'

function ClassesPage() {
  const { currentUser } = useAuth()
  const isPlatformOwner = currentUser?.role === 'platform_owner'
  const schoolId = currentUser?.schoolId

  // Fetch classes for the school
  const classes = getClassesBySchool(schoolId)

  // Actions button in page container
  const actionButton = !isPlatformOwner && (
    <Link to="/dashboard/classes/new" className="button" style={{ display: 'inline-flex', alignItems: 'center' }}>
      Add Class
    </Link>
  )

  return (
    <PageContainer
      title="Classes & Sections Manager"
      eyebrow="School Management"
      description="Define class directories, academic orders, and create nested student sections with set enrollment capacities."
      actions={actionButton}
    >
      {isPlatformOwner ? (
        <div className="card" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
          <p className="text-muted">
            Classes and sections are tenant-level attributes. Please log in as a School Admin or Teacher to manage class directories.
          </p>
        </div>
      ) : classes.length > 0 ? (
        <div className="classes-grid">
          {classes.map((klass) => {
            const sections = getSectionsByClass(klass.id)
            
            return (
              <div key={klass.id} className="class-card animate-fade-in">
                {/* Header */}
                <div className="class-card-header">
                  <div className="class-title-block">
                    <h3>{klass.name}</h3>
                    <p className="class-meta">Display Order: {klass.displayOrder}</p>
                  </div>
                  <Link to={`/dashboard/classes/${klass.id}/edit`} className="link-action" style={{ fontSize: 'var(--font-size-xs)' }}>
                    Edit Class
                  </Link>
                </div>

                {/* Body: Sections list */}
                <div className="sections-container">
                  <p className="sections-title">Sections ({sections.length})</p>
                  
                  {sections.length > 0 ? (
                    sections.map((section) => {
                      const capacityRatio = section.studentCount / section.maxCapacity
                      const isFull = section.studentCount >= section.maxCapacity
                      
                      return (
                        <div key={section.id} className="section-row">
                          <div className="section-info-block">
                            <span className="section-label">Sec {section.name}</span>
                            <span className="section-capacity text-muted">
                              ({section.studentCount}/{section.maxCapacity} students)
                            </span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            <Badge type={isFull ? 'error' : capacityRatio > 0.8 ? 'warning' : 'success'}>
                              {isFull ? 'Full' : 'Open'}
                            </Badge>
                            <Link to={`/dashboard/classes/${klass.id}/sections/${section.id}/edit`} className="link-action secondary" style={{ fontSize: '12px' }}>
                              Edit
                            </Link>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-xs text-muted" style={{ padding: 'var(--space-sm) 0', fontStyle: 'italic' }}>
                      No sections created for this class yet.
                    </p>
                  )}
                </div>

                {/* Footer action links */}
                <div className="class-card-footer">
                  <Link to={`/dashboard/classes/${klass.id}/sections/new`} className="button secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                    + Add Section
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="card" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
          <p className="text-muted" style={{ marginBottom: 'var(--space-md)' }}>
            No classes have been registered for this school yet.
          </p>
          <Link to="/dashboard/classes/new" className="button">
            Add Your First Class
          </Link>
        </div>
      )}
    </PageContainer>
  )
}

export default ClassesPage
