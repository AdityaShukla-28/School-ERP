import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getSubjectsBySchool } from '../mocks/subjects'
import PageContainer from '../components/PageContainer'

function SubjectsPage() {
  const { currentUser } = useAuth()
  const isPlatformOwner = currentUser?.role === 'platform_owner'
  const schoolId = currentUser?.schoolId

  // Fetch subjects for this school
  const subjects = getSubjectsBySchool(schoolId)

  // CTA Action Button
  const actionButton = !isPlatformOwner && (
    <Link to="/dashboard/subjects/new" className="button" style={{ display: 'inline-flex', alignItems: 'center' }}>
      Add Subject
    </Link>
  )

  return (
    <PageContainer
      title="Subjects Directory"
      eyebrow="Curriculum Management"
      description="Manage the list of subjects taught at your school. Subjects are defined at the school level and assigned to classes via teacher matrices."
      actions={actionButton}
    >
      {isPlatformOwner ? (
        <div className="card" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
          <p className="text-muted">
            Subjects are school-scoped curriculum attributes. Please log in as a School Admin or Teacher to manage subjects.
          </p>
        </div>
      ) : subjects.length > 0 ? (
        <div className="card card-table">
          <table>
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Subject Code</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => (
                <tr key={subject.id}>
                  <td style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                    {subject.name}
                  </td>
                  <td style={{ fontFamily: 'var(--mono)', fontSize: 'var(--font-size-sm)' }}>
                    {subject.code}
                  </td>
                  <td>
                    <Link to={`/dashboard/subjects/${subject.id}/edit`} className="link-action">
                      Edit Subject
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
          <p className="text-muted" style={{ marginBottom: 'var(--space-md)' }}>
            No subjects have been registered for your school yet.
          </p>
          <Link to="/dashboard/subjects/new" className="button">
            Add Your First Subject
          </Link>
        </div>
      )}
    </PageContainer>
  )
}

export default SubjectsPage
