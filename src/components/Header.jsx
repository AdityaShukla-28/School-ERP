import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Bell, LogOut, Settings, Menu, Shield, Calendar, BookOpen } from 'lucide-react'

function Header({ onToggleSidebar }) {
  const { currentUser, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  
  const profileMenuRef = useRef(null)
  const notificationsRef = useRef(null)

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false)
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const roleLabel = currentUser?.role?.replace('_', ' ')
  const userInitials = currentUser?.name
    ? currentUser.name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
    : 'U'

  // Dynamic titles based on route and role
  const getPageTitle = (pathname, role) => {
    if (pathname === '/dashboard') return 'Dashboard Overview'
    if (pathname === '/dashboard/classes') {
      return role === 'teacher' ? 'My Assigned Classes' : 'Classes & Sections'
    }
    if (pathname === '/dashboard/students') {
      return role === 'parent' ? 'My Children Profiles' : 'Student Registry'
    }
    if (pathname === '/dashboard/attendance') {
      return 'Daily Attendance Log'
    }
    if (pathname === '/dashboard/settings') {
      return 'Account & System Settings'
    }
    return 'School ERP Dashboard'
  }

  const pageTitle = getPageTitle(location.pathname, currentUser?.role)

  const mockNotifications = [
    { id: 1, text: 'System check: tenant isolation validated.', time: '5m ago', icon: Shield, color: 'text-primary' },
    { id: 2, text: 'Academic Year 2026-27 upcoming calendar scheduled.', time: '1h ago', icon: Calendar, color: 'text-warning' },
    { id: 3, text: 'Attendance record submitted for Class 5 Section A.', time: '2h ago', icon: BookOpen, color: 'text-success' },
  ]

  const handleSignOut = () => {
    logout()
    navigate('/login', { replace: true })
  }

  // Get color variable based on role
  const getRoleBadgeClass = (role) => {
    switch(role) {
      case 'platform_owner': return 'badge-platform'
      case 'school_admin': return 'badge-admin'
      case 'teacher': return 'badge-teacher'
      case 'parent': return 'badge-parent'
      default: return ''
    }
  }

  return (
    <header className="app-header glass">
      <div className="header-left">
        <button
          type="button"
          className="sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation Sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="header-title-block">
          <p className="eyebrow">{roleLabel}</p>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="header-right">
        {/* Notifications Dropdown */}
        <div className="dropdown-container" ref={notificationsRef}>
          <button
            type="button"
            className={`header-icon-btn ${showNotifications ? 'active' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Toggle notifications panel"
          >
            <Bell size={18} />
            <span className="notification-badge">3</span>
          </button>

          {showNotifications && (
            <div className="dropdown-panel notifications-panel animate-fade-in-scale glass">
              <div className="dropdown-panel-header">
                <h3>System Notifications</h3>
                <span className="counter">3 new</span>
              </div>
              <div className="dropdown-panel-list">
                {mockNotifications.map((notif) => {
                  const Icon = notif.icon
                  return (
                    <div key={notif.id} className="notification-item">
                      <div className={`notification-icon-wrapper ${notif.color}`}>
                        <Icon size={16} />
                      </div>
                      <div className="notification-content">
                        <p>{notif.text}</p>
                        <span className="notif-time">{notif.time}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="dropdown-container" ref={profileMenuRef}>
          <button
            type="button"
            className="profile-trigger"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            aria-label="Open profile settings"
          >
            <div className="profile-avatar">{userInitials}</div>
            <div className="profile-trigger-info">
              <span className="profile-name">{currentUser?.name || 'User'}</span>
              <span className={`role-badge ${getRoleBadgeClass(currentUser?.role)}`}>
                {roleLabel}
              </span>
            </div>
          </button>

          {showProfileMenu && (
            <div className="dropdown-panel profile-panel animate-fade-in-scale glass">
              <div className="profile-panel-header">
                <div className="profile-avatar large">{userInitials}</div>
                <div className="profile-details">
                  <h4>{currentUser?.name}</h4>
                  <p>{currentUser?.email || currentUser?.phone || ''}</p>
                </div>
              </div>
              
              <div className="profile-panel-menu">
                <button
                  type="button"
                  className="menu-item"
                  onClick={() => {
                    setShowProfileMenu(false)
                    navigate('/dashboard/settings')
                  }}
                >
                  <Settings size={16} />
                  <span>Account Settings</span>
                </button>
                
                <div className="menu-divider"></div>
                
                <button
                  type="button"
                  className="menu-item text-error"
                  onClick={handleSignOut}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
