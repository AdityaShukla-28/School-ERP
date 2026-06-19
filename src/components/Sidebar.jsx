import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  LayoutDashboard,
  School,
  Users,
  GraduationCap,
  CalendarCheck,
  Settings,
  X,
  BookOpen,
  Calendar
} from 'lucide-react'

const navGroupsByRole = {
  platform_owner: [
    {
      group: 'MAIN',
      items: [
        { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      group: 'PLATFORM',
      items: [
        { label: 'Schools', to: '/dashboard/schools', icon: School }
      ]
    },
    {
      group: 'SETTINGS',
      items: [
        { label: 'Platform Settings', to: '/dashboard/settings', icon: Settings }
      ]
    }
  ],
  school_admin: [
    {
      group: 'MAIN',
      items: [
        { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      group: 'MANAGEMENT',
      items: [
        { label: 'Academic Years', to: '/dashboard/academic-years', icon: Calendar },
        { label: 'Classes & Sections', to: '/dashboard/classes', icon: BookOpen },
        { label: 'Subjects', to: '/dashboard/subjects', icon: BookOpen },
        { label: 'Student Registry', to: '/dashboard/students', icon: GraduationCap },
        { label: 'Attendance Logs', to: '/dashboard/attendance', icon: CalendarCheck }
      ]
    },
    {
      group: 'SETTINGS',
      items: [
        { label: 'School Settings', to: '/dashboard/settings', icon: Settings }
      ]
    }
  ],
  teacher: [
    {
      group: 'MAIN',
      items: [
        { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      group: 'MANAGEMENT',
      items: [
        { label: 'My Classes', to: '/dashboard/classes', icon: BookOpen },
        { label: 'Attendance Log', to: '/dashboard/attendance', icon: CalendarCheck }
      ]
    },
    {
      group: 'SETTINGS',
      items: [
        { label: 'My Profile', to: '/dashboard/settings', icon: Settings }
      ]
    }
  ],
  parent: [
    {
      group: 'MAIN',
      items: [
        { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      group: 'MANAGEMENT',
      items: [
        { label: 'My Children', to: '/dashboard/students', icon: Users },
        { label: 'Attendance Reports', to: '/dashboard/attendance', icon: CalendarCheck }
      ]
    },
    {
      group: 'SETTINGS',
      items: [
        { label: 'My Profile', to: '/dashboard/settings', icon: Settings }
      ]
    }
  ]
}

function Sidebar({ isOpen, onClose }) {
  const { currentUser } = useAuth()
  const groups = navGroupsByRole[currentUser?.role] || navGroupsByRole.platform_owner

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="brand-logo-small">
              <School size={20} />
            </div>
            <h2>School ERP</h2>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close Sidebar Menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-scrollable-content">
          {groups.map((groupObj) => (
            <div key={groupObj.group} className="sidebar-group">
              <h3 className="sidebar-group-title">{groupObj.group}</h3>
              <nav className="sidebar-nav">
                {groupObj.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `sidebar-link ${isActive ? 'active' : ''}`
                      }
                      onClick={onClose}
                    >
                      <Icon size={18} className="link-icon" />
                      <span>{item.label}</span>
                    </NavLink>
                  )
                })}
              </nav>
            </div>
          ))}
        </div>
      </aside>
    </>
  )
}

export default Sidebar
