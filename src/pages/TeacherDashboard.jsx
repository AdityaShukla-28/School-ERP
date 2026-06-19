import { useAuth } from '../hooks/useAuth'
import { mockTeachers, getAssignmentsByTeacher } from '../mocks/teachers'
import { getClassesBySchool } from '../mocks/classes'
import { mockSubjects } from '../mocks/subjects'

function TeacherDashboard() {
  const { currentUser } = useAuth()
  const teacher = mockTeachers.find((t) => t.userId === currentUser?.id)
  const assignments = teacher ? getAssignmentsByTeacher(teacher.id) : []
  const classMap = Object.fromEntries(getClassesBySchool(teacher?.schoolId).map((klass) => [klass.id, klass]))
  const subjectMap = Object.fromEntries(mockSubjects.map((subject) => [subject.id, subject]))

  return (
    <div className="dashboard-page">
      <header className="dashboard-hero">
        <p className="eyebrow">Teacher</p>
        <h1>{teacher?.name || 'Teacher dashboard'}</h1>
        <p>View your teaching load and the classes you are assigned to for the current academic year.</p>
      </header>

      <div className="dashboard-grid">
        <article className="card card-stat">
          <h2>Assigned classes</h2>
          <p>{new Set(assignments.map((item) => item.classId)).size}</p>
        </article>
        <article className="card card-stat">
          <h2>Subjects</h2>
          <p>{new Set(assignments.map((item) => item.subjectId)).size}</p>
        </article>
        <article className="card card-stat">
          <h2>Sections</h2>
          <p>{new Set(assignments.map((item) => item.sectionId)).size}</p>
        </article>
      </div>

      <section className="card card-table">
        <h2>My assignments</h2>
        <table>
          <thead>
            <tr>
              <th>Class</th>
              <th>Section</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment) => (
              <tr key={assignment.id}>
                <td>{classMap[assignment.classId]?.name || assignment.classId}</td>
                <td>{assignment.sectionId}</td>
                <td>{subjectMap[assignment.subjectId]?.name || assignment.subjectId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default TeacherDashboard
