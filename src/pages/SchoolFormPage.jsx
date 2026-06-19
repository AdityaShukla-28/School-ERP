import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getSchoolById, addSchool, updateSchool, mockSchools } from '../mocks/schools'
import { addUser } from '../mocks/users'
import PageContainer from '../components/PageContainer'
import './SchoolFormPage.css'

function SchoolFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditMode = !!id

  const initialSchool = isEditMode ? getSchoolById(id) : null

  // School fields
  const [name, setName] = useState(initialSchool?.name || '')
  const [address, setAddress] = useState(initialSchool?.address || '')
  const [city, setCity] = useState(initialSchool?.city || '')
  const [state, setState] = useState(initialSchool?.state || '')
  const [phone, setPhone] = useState(initialSchool?.phone || '')
  const [email, setEmail] = useState(initialSchool?.email || '')
  const [status, setStatus] = useState(initialSchool?.status || 'active')

  // School Admin fields (only for Create mode)
  const [adminName, setAdminName] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPhone, setAdminPhone] = useState('')

  const [error, setError] = useState('')
  const isSchoolNotFound = isEditMode && !initialSchool

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Basic Validation
    if (!name || !address || !city || !state || !phone || !email) {
      setError('Please fill in all school information fields.')
      return
    }

    if (!isEditMode && (!adminName || !adminEmail || !adminPhone)) {
      setError('Please fill in all administrator account fields.')
      return
    }

    if (isEditMode) {
      // 1. Update existing school
      const updated = updateSchool(id, {
        name,
        address,
        city,
        state,
        phone,
        email,
        status,
      })
      if (updated) {
        navigate('/dashboard/schools')
      } else {
        setError('Failed to update the school record.')
      }
    } else {
      // 2. Onboard new school
      // Generate clean IDs
      const schoolId = `sch-${String(mockSchools.length + 1).padStart(3, '0')}`
      const adminUserId = `usr-${String(Math.floor(Math.random() * 1000) + 100).padStart(3, '0')}`

      // Create admin user account
      const newAdmin = addUser({
        id: adminUserId,
        name: adminName,
        email: adminEmail,
        phone: adminPhone,
        role: 'school_admin',
        schoolId: schoolId,
        password: 'password123',
        status: 'active',
      })

      // Onboard school record linked to admin
      addSchool({
        id: schoolId,
        name,
        address,
        city,
        state,
        phone,
        email,
        status,
        adminId: newAdmin.id,
        adminName: newAdmin.name,
      })

      navigate('/dashboard/schools')
    }
  }

  return (
    <PageContainer
      title={isEditMode ? 'Edit School Details' : 'Onboard New School'}
      eyebrow="Platform Owner"
      description={
        isEditMode
          ? `Modify configurations for ${name || 'the selected school'}.`
          : 'Register a new school tenant on the SaaS platform and create its primary administrator account.'
      }
    >
      <div className="card" style={{ padding: 'var(--space-lg)' }}>
        {isSchoolNotFound ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
            <div className="login-error" style={{ marginBottom: 'var(--space-md)' }}>
              The requested school profile could not be found.
            </div>
            <Link to="/dashboard/schools" className="button secondary">
              Back to Registry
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
          {/* Section 1: School Profile */}
          <div className="form-section">
            <h3>School Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="schoolName">School Name</label>
                <input
                  id="schoolName"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Oakridge High School"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="schoolEmail">Official Email</label>
                <input
                  id="schoolEmail"
                  type="email"
                  className="input-field"
                  placeholder="e.g. contact@oakridge.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="schoolPhone">Official Phone</label>
                <input
                  id="schoolPhone"
                  type="tel"
                  className="input-field"
                  placeholder="e.g. 011-45678901"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="schoolStatus">Platform Status</label>
                <select
                  id="schoolStatus"
                  className="input-field"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={{ padding: '10px 14px' }}
                >
                  <option value="active">Active (Full access)</option>
                  <option value="inactive">Inactive (Access suspended)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="schoolAddress">Street Address</label>
              <input
                id="schoolAddress"
                type="text"
                className="input-field"
                placeholder="e.g. 12, Park Street, Lane 4"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="schoolCity">City</label>
                <input
                  id="schoolCity"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Bangalore"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="schoolState">State</label>
                <input
                  id="schoolState"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Karnataka"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: School Admin (Only for Onboarding Mode) */}
          {!isEditMode && (
            <div className="form-section">
              <h3>Primary School Administrator</h3>
              <p className="text-xs text-muted" style={{ marginTop: '-4px', marginBottom: 'var(--space-2xs)' }}>
                This will create a new user account with role <code>school_admin</code>. They can sign in immediately using their email/phone and temporary password <code>password123</code>.
              </p>
              
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="adminName">Administrator Name</label>
                  <input
                    id="adminName"
                    type="text"
                    className="input-field"
                    placeholder="e.g. Robert Smith"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adminEmail">Admin Email (Login ID)</label>
                  <input
                    id="adminEmail"
                    type="email"
                    className="input-field"
                    placeholder="e.g. admin@oakridge.edu"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adminPhone">Admin Contact Phone</label>
                  <input
                    id="adminPhone"
                    type="tel"
                    className="input-field"
                    placeholder="e.g. 9876543230"
                    value={adminPhone}
                    onChange={(e) => setAdminPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            <Link to="/dashboard/schools" className="button secondary">
              Cancel
            </Link>
            <button type="submit" className="button">
              {isEditMode ? 'Save Changes' : 'Onboard School'}
            </button>
          </div>
        </form>
          </>
        )}
      </div>
    </PageContainer>
  )
}

export default SchoolFormPage
