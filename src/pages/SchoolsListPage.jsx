import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { mockSchools } from '../mocks/schools'
import PageContainer from '../components/PageContainer'
import Badge from '../components/Badge'
import './SchoolsListPage.css'

function SchoolsListPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Filter school data
  const filteredSchools = mockSchools.filter((school) => {
    const matchesSearch =
      school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      school.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      school.state.toLowerCase().includes(searchQuery.toLowerCase())
      
    const matchesStatus =
      statusFilter === 'all' || school.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // CTA button to add a new school
  const actionButton = (
    <Link to="/dashboard/schools/new" className="button" style={{ display: 'inline-flex', alignItems: 'center' }}>
      Add School
    </Link>
  )

  return (
    <PageContainer
      title="Schools Registry"
      eyebrow="Platform Owner"
      description="Manage the onboarding, configuration, and statuses of all academic institutions on the platform."
      actions={actionButton}
    >
      <div className="card" style={{ padding: 'var(--space-md)' }}>
        {/* Search & Filter Controls */}
        <div className="filter-search-bar">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search by school name, city, or state..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search schools"
            />
          </div>
          
          <div className="filter-select-wrapper">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by school status"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="card-table">
          <table>
            <thead>
              <tr>
                <th>School Name</th>
                <th>Location</th>
                <th>Students</th>
                <th>Teachers</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchools.length > 0 ? (
                filteredSchools.map((school) => (
                  <tr key={school.id}>
                    <td style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                      {school.name}
                    </td>
                    <td>{`${school.city}, ${school.state}`}</td>
                    <td>{school.studentCount}</td>
                    <td>{school.teacherCount}</td>
                    <td>
                      <Badge type={school.status === 'active' ? 'success' : 'error'}>
                        {school.status}
                      </Badge>
                    </td>
                    <td>
                      <div className="action-links-cell">
                        <Link to={`/dashboard/schools/${school.id}`} className="link-action">
                          View Details
                        </Link>
                        <Link to={`/dashboard/schools/${school.id}/edit`} className="link-action secondary">
                          Edit
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: 'var(--space-xl)', color: 'var(--color-text-muted)' }}>
                    No schools match your search parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageContainer>
  )
}

export default SchoolsListPage
