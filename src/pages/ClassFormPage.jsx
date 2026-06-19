import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getClassById, addClass, updateClass } from '../mocks/classes'
import { getActiveAcademicYear } from '../mocks/academicYears'
import PageContainer from '../components/PageContainer'

function ClassFormPage() {
  const { classId } = useParams()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const schoolId = currentUser?.schoolId
  const isEditMode = !!classId

  // Look up initial data if editing
  const initialClass = isEditMode ? getClassById(classId) : null

  // Fields
  const [name, setName] = useState(initialClass?.name || '')
  const [displayOrder, setDisplayOrder] = useState(initialClass?.displayOrder || '')
  const [error, setError] = useState('')

  const isClassNotFound = isEditMode && !initialClass

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!name || !displayOrder) {
      setError('Please fill in all class details.')
      return
    }

    if (isEditMode) {
      const updated = updateClass(classId, {
        name,
        displayOrder: Number(displayOrder),
      })
      if (updated) {
        navigate('/dashboard/classes')
      } else {
        setError('Failed to update class details.')
      }
    } else {
      // Find the active academic year for this school
      const activeSession = getActiveAcademicYear(schoolId)
      if (!activeSession) {
        setError('No active academic session found. Please activate an academic year first.')
        return
      }

      addClass({
        schoolId,
        name,
        displayOrder: Number(displayOrder),
        academicYearId: activeSession.id,
      })
      navigate('/dashboard/classes')
    }
  }

  return (
    <PageContainer
      title={isEditMode ? 'Edit Class Details' : 'Create Class'}
      eyebrow="School Admin"
      description={
        isEditMode
          ? `Modify configuration details for ${name || 'the selected class'}.`
          : 'Define a new class level for your school. Newly created classes will be linked to the active academic session.'
      }
    >
      <div className="card" style={{ padding: 'var(--space-lg)', maxWidth: '600px', margin: '0 auto' }}>
        {isClassNotFound ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
            <div className="login-error" style={{ marginBottom: 'var(--space-md)' }}>
              The requested class record could not be found.
            </div>
            <Link to="/dashboard/classes" className="button secondary">
              Back to Classes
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
                <label htmlFor="className">Class Name</label>
                <input
                  id="className"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Class 9, KG, Nursery"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="classOrder">Display Order (Sorting index)</label>
                <input
                  id="classOrder"
                  type="number"
                  className="input-field"
                  placeholder="e.g. 9"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  required
                />
                <span className="helper-text">
                  Controls the relative display rank (lowest numbers appear first).
                </span>
              </div>

              <div className="form-actions">
                <Link to="/dashboard/classes" className="button secondary">
                  Cancel
                </Link>
                <button type="submit" className="button">
                  {isEditMode ? 'Save Changes' : 'Create Class'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </PageContainer>
  )
}

export default ClassFormPage
