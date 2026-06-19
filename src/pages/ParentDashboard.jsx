import { useAuth } from '../hooks/useAuth'
import { mockParents } from '../mocks/parents'
import { getStudentsBySchool } from '../mocks/students'
import { getClassesBySchool } from '../mocks/classes'
import { mockSections } from '../mocks/sections'

function ParentDashboard() {
  const { currentUser } = useAuth()
  const parent = mockParents.find((p) => p.userId === currentUser?.id)
  const students = getStudentsBySchool(currentUser?.schoolId).filter((student) =>
    parent?.studentIds?.includes(student.id),
  )
  const classMap = Object.fromEntries(getClassesBySchool(currentUser?.schoolId).map((klass) => [klass.id, klass]))
  const sectionMap = Object.fromEntries(mockSections.map((section) => [section.id, section]))

  return (
    <div className="dashboard-page">
      <header className="dashboard-hero">
        <p className="eyebrow">Parent</p>
        <h1>{parent?.name || 'Parent dashboard'}</h1>
        <p>See your child’s current class, section, and attendance summary at a glance.</p>
      </header>

      <div className="dashboard-grid">
        <article className="card card-stat">
          <h2>Children</h2>
          <p>{students.length}</p>
        </article>
        <article className="card card-stat">
          <h2>School</h2>
          <p>{currentUser?.schoolId}</p>
        </article>
        <article className="card card-stat">
          <h2>Contact</h2>
          <p>{currentUser?.phone}</p>
        </article>
      </div>

      <section className="card card-table">
        <h2>Child profiles</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Class</th>
              <th>Section</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{`${student.firstName} ${student.lastName}`}</td>
                <td>{classMap[student.classId]?.name || student.classId}</td>
                <td>{sectionMap[student.sectionId]?.name || student.sectionId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default ParentDashboard
