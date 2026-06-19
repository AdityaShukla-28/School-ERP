import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getClassById } from '../mocks/classes'
import { getSectionById, addSection, updateSection } from '../mocks/sections'
import PageContainer from '../components/PageContainer'

function SectionFormPage() {
  const { classId, sectionId } = useParams()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const schoolId = currentUser?.schoolId
  const isEditMode = !!sectionId

  const targetClass = getClassById(classId)
  const initialSection = isEditMode ? getSectionById(sectionId) : null

  // Fields
  const [name, setName] = useState(initialSection?.name || '')
  const [maxCapacity, setMaxCapacity] = useState(initialSection?.maxCapacity || '40')
  const [error, setError] = useState('')

  const isClassNotFound = !targetClass
  const isSectionNotFound = isEditMode && !initialSection

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!name || !maxCapacity) {
      setError('Please fill in all section details.')
      return
    }

    if (isEditMode) {
      const updated = updateSection(sectionId, {
        name,
        maxCapacity: Number(maxCapacity),
      })
      if (updated) {
        navigate('/dashboard/classes')
      } else {
        setError('Failed to update section details.')
      }
    } else {
      addSection({
        classId,
        schoolId,
        name,
        maxCapacity: Number(maxCapacity),
        studentCount: 0,
        academicYearId: targetClass.academicYearId,
      })
      navigate('/dashboard/classes')
    }
  }

  return (
    <PageContainer
      title={isEditMode ? `Edit Section ${name}` : 'Create Section'}
      eyebrow={`Class: ${targetClass?.name || 'Unknown'}`}
      description={
        isEditMode
          ? `Modify settings for Section ${name} of ${targetClass?.name || 'the class'}.`
          : `Add a new section to ${targetClass?.name || 'the selected class'} for the current academic session.`
      }
    >
      <div className="card" style={{ padding: 'var(--space-lg)', maxWidth: '600px', margin: '0 auto' }}>
        {isClassNotFound || isSectionNotFound ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
            <div className="login-error" style={{ marginBottom: 'var(--space-md)' }}>
              The requested class or section record could not be found.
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
                <label htmlFor="sectionName">Section Identifier (Label)</label>
                <input
                  id="sectionName"
                  type="text"
                  className="input-field"
                  placeholder="e.g. A, B, C, Delta"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={10}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="maxCapacity">Maximum Enrollment Capacity</label>
                <input
                  id="maxCapacity"
                  type="number"
                  className="input-field"
                  placeholder="e.g. 40"
                  value={maxCapacity}
                  onChange={(e) => setMaxCapacity(e.target.value)}
                  required
                />
                <span className="helper-text">
                  Sets the threshold for triggering a warning or locking enrollment once capacity is reached.
                </span>
              </div>

              <div className="form-actions">
                <Link to="/dashboard/classes" className="button secondary">
                  Cancel
                </Link>
                <button type="submit" className="button">
                  {isEditMode ? 'Save Changes' : 'Create Section'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </PageContainer>
  )
}

export default SectionFormPage
