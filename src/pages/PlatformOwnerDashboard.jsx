import { Link } from 'react-router-dom'
import { platformStats, getActiveSchools } from '../mocks/schools'
import PageContainer from '../components/PageContainer'

function PlatformOwnerDashboard() {
  const schools = getActiveSchools()

  return (
    <PageContainer
      title="Platform overview"
      eyebrow="Platform Owner"
      description="Monitor active schools, enrollment, and the health of the multi-tenant ERP platform."
    >
      <div className="dashboard-grid">
        <Link to="/dashboard/schools" className="card card-stat" style={{ textDecoration: 'none' }}>
          <h2>Total schools</h2>
          <p>{platformStats.totalSchools}</p>
        </Link>
        <Link to="/dashboard/schools" className="card card-stat" style={{ textDecoration: 'none' }}>
          <h2>Active schools</h2>
          <p>{platformStats.activeSchools}</p>
        </Link>
        <article className="card card-stat">
          <h2>Total students</h2>
          <p>{platformStats.totalStudents}</p>
        </article>
        <article className="card card-stat">
          <h2>Total teachers</h2>
          <p>{platformStats.totalTeachers}</p>
        </article>
      </div>

      <section className="card card-table">
        <h2>Active schools</h2>
        <table>
          <thead>
            <tr>
              <th>School name</th>
              <th>City</th>
              <th>Students</th>
              <th>Teachers</th>
            </tr>
          </thead>
          <tbody>
            {schools.map((school) => (
              <tr key={school.id}>
                <td>{school.name}</td>
                <td>{school.city}</td>
                <td>{school.studentCount}</td>
                <td>{school.teacherCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </PageContainer>
  )
}

export default PlatformOwnerDashboard
