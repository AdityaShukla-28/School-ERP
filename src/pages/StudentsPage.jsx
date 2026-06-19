import { useAuth } from '../hooks/useAuth'
import { getStudentsBySchool } from '../mocks/students'
import { mockParents } from '../mocks/parents'
import { getClassesBySchool } from '../mocks/classes'
import { mockSections } from '../mocks/sections'

function StudentsPage() {
  const { currentUser } = useAuth()
  const schoolStudents = getStudentsBySchool(currentUser?.schoolId)
  const parent = mockParents.find((p) => p.userId === currentUser?.id)
  const students = parent
    ? schoolStudents.filter((student) => parent.studentIds.includes(student.id))
    : schoolStudents
  const classMap = Object.fromEntries(getClassesBySchool(currentUser?.schoolId).map((klass) => [klass.id, klass]))
  const sectionMap = Object.fromEntries(mockSections.map((section) => [section.id, section]))

  return (
    <div className="dashboard-page">
      <header className="dashboard-hero">
        <p className="eyebrow">Students</p>
        <h1>{parent ? 'My children' : 'Student directory'}</h1>
        <p>View the active students attached to your school or to your parent account.</p>
      </header>

      <section className="card card-table">
        <h2>{parent ? 'Children' : 'Students'}</h2>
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

export default StudentsPage
