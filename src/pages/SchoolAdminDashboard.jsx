import { useAuth } from '../hooks/useAuth'
import { getSchoolById } from '../mocks/schools'
import { getClassesBySchool } from '../mocks/classes'
import { getStudentsBySchool } from '../mocks/students'
import { getTeachersBySchool } from '../mocks/teachers'

function SchoolAdminDashboard() {
  const { currentUser } = useAuth()
  const school = getSchoolById(currentUser?.schoolId)
  const classes = getClassesBySchool(school?.id)
  const students = getStudentsBySchool(school?.id)
  const teachers = getTeachersBySchool(school?.id)

  return (
    <div className="dashboard-page">
      <header className="dashboard-hero">
        <p className="eyebrow">School Admin</p>
        <h1>{school?.name || 'School dashboard'}</h1>
        <p>Manage school operations, view enrollment numbers, and keep tabs on your active classes.</p>
      </header>

      <div className="dashboard-grid">
        <article className="card card-stat">
          <h2>Classes</h2>
          <p>{classes.length}</p>
        </article>
        <article className="card card-stat">
          <h2>Students</h2>
          <p>{students.length}</p>
        </article>
        <article className="card card-stat">
          <h2>Teachers</h2>
          <p>{teachers.length}</p>
        </article>
        <article className="card card-stat">
          <h2>School status</h2>
          <p>{school?.status}</p>
        </article>
      </div>

      <section className="card card-table">
        <h2>Active classes</h2>
        <table>
          <thead>
            <tr>
              <th>Class name</th>
              <th>Academic year</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((klass) => (
              <tr key={klass.id}>
                <td>{klass.name}</td>
                <td>{klass.academicYearId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default SchoolAdminDashboard
