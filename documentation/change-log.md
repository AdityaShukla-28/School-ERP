# Change Log

## 2026-06-10 04:13:25

Date: 2026-06-10
Time: 04:13:25
Sprint: Sprint 1
Files Changed:
- src/App.jsx
- src/main.jsx
- src/App.css
- src/pages/Login.jsx
- src/pages/Dashboard.jsx
- src/components/ProtectedRoute.jsx
- src/pages/DashboardShell.jsx
- src/pages/RoleDashboard.jsx
- src/pages/PlatformOwnerDashboard.jsx
- src/pages/SchoolAdminDashboard.jsx
- src/pages/TeacherDashboard.jsx
- src/pages/ParentDashboard.jsx
Summary: Added role-based authentication and dashboard scaffolding for the School ERP app, including role-specific dashboard pages and routing.
Reason: Establish a learning-focused React application shell with mocked ERP workflows and multi-role navigation.

## 2026-06-10 04:20:15

Date: 2026-06-10
Time: 04:20:15
Sprint: Sprint 1
Files Changed:
- src/App.jsx
- src/pages/DashboardShell.jsx
- src/components/Sidebar.jsx
- src/pages/DashboardHome.jsx
- src/pages/ClassesPage.jsx
- src/pages/StudentsPage.jsx
- src/pages/AttendancePage.jsx
- src/App.css
Summary: Added nested dashboard routing, role-aware sidebar navigation, and placeholder pages for classes, students, and attendance.
Reason: Turn the ERP shell into a navigable multi-page dashboard and support more realistic role workflows.

## 2026-06-10 04:24:19

Date: 2026-06-10
Time: 04:24:19
Sprint: Sprint 1
Files Changed:
- src/index.css
- src/App.css
- index.html
Summary: Updated the app theme to a higher-contrast dark mode and improved surface colors for cards, sidebar links, and buttons.
Reason: Make the ERP UI visible and readable with a clearer theme.

## 2026-06-11 02:40:00

Date: 2026-06-11
Time: 02:40:00
Sprint: Sprint 0.5

Summary:
Completed the final UI/UX review and polish. Limited the dashboard content width to 1120px, reduced the vertical height of the dashboard hero banner, moved the login page demo credentials to a collapsible section hidden by default, renamed the developer panel to "Developer Tools", fixed the Platform Owner "Schools" link in the sidebar navigation, and standardized design tokens (border-radius, shadows, hover transitions) across buttons and card layouts.

Files Changed:
- src/styles/tokens.css
- src/App.css
- src/pages/Login.jsx
- src/components/Sidebar.jsx
- documentation/progress.md
- documentation/handoff.md

Reason:
Improve visual presentation, SaaS information density, responsive alignment, and overall layout quality before kicking off Sprint 1 features.
