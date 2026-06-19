import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getSubjectById, addSubject, updateSubject } from '../mocks/subjects'
import PageContainer from '../components/PageContainer'

function SubjectFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const schoolId = currentUser?.schoolId
  const isEditMode = !!id

  const initialSubject = isEditMode ? getSubjectById(id) : null

  // Fields
  const [name, setName] = useState(initialSubject?.name || '')
  const [code, setCode] = useState(initialSubject?.code || '')
  const [error, setError] = useState('')

  const isSubjectNotFound = isEditMode && !initialSubject

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!name || !code) {
      setError('Please fill in all subject details.')
      return
    }

    // Convert code to uppercase for consistency
    const subjectCode = code.toUpperCase()

    if (isEditMode) {
      const updated = updateSubject(id, {
        name,
        code: subjectCode,
      })
      if (updated) {
        navigate('/dashboard/subjects')
      } else {
        setError('Failed to update subject details.')
      }
    } else {
      addSubject({
        schoolId,
        name,
        code: subjectCode,
      })
      navigate('/dashboard/subjects')
    }
  }

  return (
    <PageContainer
      title={isEditMode ? 'Edit Subject' : 'Add New Subject'}
      eyebrow="School Admin"
      description={
        isEditMode
          ? `Modify settings for subject: ${name || 'the selected subject'}.`
          : 'Introduce a new subject to your school curriculum registry.'
      }
    >
      <div className="card" style={{ padding: 'var(--space-lg)', maxWidth: '600px', margin: '0 auto' }}>
        {isSubjectNotFound ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
            <div className="login-error" style={{ marginBottom: 'var(--space-md)' }}>
              The requested subject record could not be found.
            </div>
            <Link to="/dashboard/subjects" className="button secondary">
              Back to Subjects
            </Link>
          </div>
        ) : (
          <>
            {error && (
              <div className="login-error" style={{ marginBottom: 'var(--space-md)' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="subjectName">Subject Name</label>
                <input
                  id="subjectName"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Mathematics, Science, Social Studies"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subjectCode">Subject Code (Short label)</label>
                <input
                  id="subjectCode"
                  type="text"
                  className="input-field"
                  placeholder="e.g. MATH, SCI, SST"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  maxLength={15}
                  required
                />
                <span className="helper-text">
                  Short abbreviation used in tables, rosters, and schedules.
                </span>
              </div>

              <div className="form-actions">
                <Link to="/dashboard/subjects" className="button secondary">
                  Cancel
                </Link>
                <button type="submit" className="button">
                  {isEditMode ? 'Save Changes' : 'Create Subject'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </PageContainer>
  )
}

export default SubjectFormPage
