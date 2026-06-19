import { useAuth } from '../hooks/useAuth'
import PlatformOwnerDashboard from './PlatformOwnerDashboard'
import SchoolAdminDashboard from './SchoolAdminDashboard'
import TeacherDashboard from './TeacherDashboard'
import ParentDashboard from './ParentDashboard'

const dashboardComponents = {
  platform_owner: PlatformOwnerDashboard,
  school_admin: SchoolAdminDashboard,
  teacher: TeacherDashboard,
  parent: ParentDashboard,
}

function RoleDashboard() {
  const { currentUser } = useAuth()
  const DashboardComponent = dashboardComponents[currentUser?.role] || PlatformOwnerDashboard
  return <DashboardComponent />
}

export default RoleDashboard
