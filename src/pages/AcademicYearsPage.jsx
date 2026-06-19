import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getAcademicYearsBySchool, addAcademicYear, activateAcademicYear } from '../mocks/academicYears'
import PageContainer from '../components/PageContainer'
import Badge from '../components/Badge'
import './AcademicYearsPage.css'

function AcademicYearsPage() {
  const { currentUser } = useAuth()
  const schoolId = currentUser?.schoolId

  // React State for years list
  const [years, setYears] = useState(() => getAcademicYearsBySchool(schoolId))

  // Form Fields
  const [name, setName] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [formError, setFormError] = useState('')

  const handleActivate = (id) => {
    activateAcademicYear(id, schoolId)
    // Refresh list
    setYears(getAcademicYearsBySchool(schoolId))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')

    if (!name || !startDate || !endDate) {
      setFormError('Please fill in all academic year details.')
      return
    }

    // Check if name is unique
    const nameExists = years.some((y) => y.name.toLowerCase() === name.toLowerCase())
    if (nameExists) {
      setFormError('An academic year with this name already exists.')
      return
    }

    addAcademicYear({
      schoolId,
      name,
      startDate,
      endDate,
      status: 'upcoming',
    })

    // Reset Form
    setName('')
    setStartDate('')
    setEndDate('')
    
    // Refresh list
    setYears(getAcademicYearsBySchool(schoolId))
  }

  return (
    <PageContainer
      title="Academic Calendar Settings"
      eyebrow="School Admin"
      description="Manage your school's active, historical, and upcoming academic sessions. Only one academic year can be active at a time."
    >
      <div className="years-layout">
        {/* Left Column: Academic years list */}
        <div className="years-section">
          {years.map((year) => (
            <div key={year.id} className="year-card">
              <div className="year-info">
                <h3>
                  {year.name}
                  <Badge
                    type={
                      year.status === 'active'
                        ? 'success'
                        : year.status === 'completed'
                        ? 'info'
                        : 'warning'
                    }
                  >
                    {year.status}
                  </Badge>
                </h3>
                <p className="year-dates">
                  Duration: {year.startDate} to {year.endDate}
                </p>
              </div>

              {year.status !== 'active' && (
                <button
                  type="button"
                  onClick={() => handleActivate(year.id)}
                  className="button"
                  style={{ padding: '6px 12px', fontSize: 'var(--font-size-xs)' }}
                >
                  Activate Year
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Right Column: Add new academic year */}
        <div>
          <div className="card" style={{ padding: 'var(--space-lg)', position: 'sticky', top: 'calc(var(--header-height) + var(--space-md))' }}>
            <h2 style={{ fontSize: 'var(--font-size-md)', borderBottom: '1px solid var(--color-border-light)', paddingBottom: 'var(--space-xs)', marginBottom: 'var(--space-sm)' }}>
              Create Academic Year
            </h2>

            {formError && (
              <div className="login-error" style={{ marginBottom: 'var(--space-sm)', padding: '6px 10px', fontSize: '12px' }}>
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="yearName">Year Name</label>
                <input
                  id="yearName"
                  type="text"
                  className="input-field"
                  placeholder="e.g. 2026-27"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="yearStart">Start Date</label>
                <input
                  id="yearStart"
                  type="date"
                  className="input-field"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="yearEnd">End Date</label>
                <input
                  id="yearEnd"
                  type="date"
                  className="input-field"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="button submit-btn" style={{ marginTop: 'var(--space-xs)' }}>
                Add Session
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

export default AcademicYearsPage
