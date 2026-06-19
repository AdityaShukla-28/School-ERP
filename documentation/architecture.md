# School ERP — Architecture

## 1. Folder Structure

```
school-erp/
├── documentation/               # Project documentation (this folder)
│   ├── project-overview.md
│   ├── blueprint.md             # Single source of truth
│   ├── implementation-plan.md
│   ├── progress.md
│   ├── architecture.md          # This file
│   ├── decisions-log.md
│   └── future-features.md
│
├── public/                      # Static assets served as-is
│   └── favicon.svg
│
├── src/
│   ├── assets/                  # Static assets processed by Vite (images, SVGs)
│   │
│   ├── styles/                  # Global style system
│   │   ├── tokens.css           # Design tokens (colors, spacing, typography, shadows)
│   │   ├── reset.css            # CSS reset (normalize browser defaults)
│   │   └── globals.css          # Global utility classes and base element styles
│   │
│   ├── components/              # Shared, reusable components
│   │   ├── ui/                  # Design system primitives
│   │   │   ├── Button.jsx       # Button component + variants
│   │   │   ├── Button.css
│   │   │   ├── Input.jsx        # Text input, select, textarea
│   │   │   ├── Input.css
│   │   │   ├── Card.jsx         # Card container
│   │   │   ├── Card.css
│   │   │   ├── Badge.jsx        # Status badges
│   │   │   ├── Badge.css
│   │   │   ├── Table.jsx        # Data table
│   │   │   ├── Table.css
│   │   │   ├── Modal.jsx        # Modal dialog
│   │   │   ├── Modal.css
│   │   │   ├── StatCard.jsx     # Dashboard stat card
│   │   │   ├── StatCard.css
│   │   │   └── index.js         # Barrel export
│   │   │
│   │   ├── layout/              # Layout shells
│   │   │   ├── Sidebar.jsx      # Role-aware sidebar navigation
│   │   │   ├── Sidebar.css
│   │   │   ├── Header.jsx       # Top header bar
│   │   │   ├── Header.css
│   │   │   ├── PageContainer.jsx # Page content wrapper
│   │   │   ├── PageContainer.css
│   │   │   ├── DashboardShell.jsx # Main layout (sidebar + header + content)
│   │   │   ├── DashboardShell.css
│   │   │   └── index.js         # Barrel export
│   │   │
│   │   └── common/              # Domain-agnostic shared components
│   │       ├── RoleSwitcher.jsx  # Dev toolbar for role switching
│   │       ├── RoleSwitcher.css
│   │       ├── EmptyState.jsx    # Empty state placeholder
│   │       ├── EmptyState.css
│   │       └── index.js         # Barrel export
│   │
│   ├── features/                # Feature modules (co-located by domain)
│   │   ├── auth/                # Authentication pages
│   │   │   ├── LoginPage.jsx
│   │   │   └── LoginPage.css
│   │   ├── platform/            # Platform Owner pages
│   │   │   └── PlatformDashboard.jsx
│   │   ├── school/              # School Admin pages
│   │   │   └── SchoolDashboard.jsx
│   │   ├── teacher/             # Teacher pages
│   │   │   └── TeacherDashboard.jsx
│   │   └── parent/              # Parent pages
│   │       └── ParentDashboard.jsx
│   │
│   ├── mocks/                   # Mock data for prototype
│   │   ├── users.js
│   │   ├── schools.js
│   │   ├── academicYears.js
│   │   ├── classes.js
│   │   ├── sections.js
│   │   ├── subjects.js
│   │   ├── students.js
│   │   ├── teachers.js
│   │   ├── parents.js
│   │   └── attendance.js
│   │
│   ├── contexts/                # React Contexts
│   │   └── AuthContext.jsx      # Authentication state + role switching
│   │
│   ├── hooks/                   # Custom React hooks
│   │   └── useAuth.js           # Convenience hook for AuthContext
│   │
│   ├── routes/                  # Routing configuration
│   │   ├── index.jsx            # Main route tree
│   │   ├── ProtectedRoute.jsx   # Redirects unauthenticated users to login
│   │   └── RoleRoute.jsx        # Restricts access by role
│   │
│   ├── utils/                   # Pure utility functions
│   │   └── helpers.js           # formatDate, getInitials, etc.
│   │
│   ├── App.jsx                  # Root component (RouterProvider)
│   ├── App.css                  # App-level styles (minimal)
│   ├── index.css                # CSS imports orchestrator
│   └── main.jsx                 # Entry point (React.createRoot + providers)
│
├── index.html                   # HTML shell (fonts, meta tags)
├── vite.config.js               # Vite configuration
├── package.json
└── .gitignore
```

## 2. Routing Architecture

### Strategy

- **React Router v7** with `createBrowserRouter` and nested routes
- **Layout routes** for shared UI shells (sidebar + header)
- **Route guards** for authentication and role-based access

### Route Tree

```
/                               → Redirect to /login or /dashboard based on auth
/login                          → LoginPage (public)
/verify-otp                     → OTP page (public)
/forgot-password                → ForgotPassword (public)
/reset-password                 → ResetPassword (public)

/platform                      → DashboardShell (layout route, Platform Owner only)
  /platform/dashboard           → PlatformDashboard
  /platform/schools             → SchoolsList
  /platform/schools/new         → CreateSchool
  /platform/schools/:id         → SchoolDetail
  /platform/schools/:id/edit    → EditSchool
  /platform/settings            → PlatformSettings

/school                         → DashboardShell (layout route, School Admin only)
  /school/dashboard             → SchoolDashboard
  /school/academic-years        → AcademicYearManager
  /school/classes               → ClassList
  /school/classes/new           → CreateClass
  /school/classes/:id/sections  → SectionList
  /school/subjects              → SubjectList
  /school/students              → StudentList
  /school/students/new          → AddStudent
  /school/students/archived     → ArchivedStudents
  /school/students/:id          → StudentDetail
  /school/students/:id/edit     → EditStudent
  /school/teachers              → TeacherList
  /school/teachers/new          → AddTeacher
  /school/teachers/:id          → TeacherDetail
  /school/teacher-assignments   → TeacherAssignments
  /school/attendance            → AttendanceOverview
  /school/attendance/reports    → AttendanceReports
  /school/parents               → ParentList
  /school/parents/:id           → ParentDetail
  /school/promotions            → PromotionManager
  /school/settings              → SchoolSettings

/teacher                        → DashboardShell (layout route, Teacher only)
  /teacher/dashboard            → TeacherDashboard
  /teacher/classes              → MyClasses
  /teacher/classes/:classId/sections/:sectionId/students → ClassStudents
  /teacher/attendance/mark      → MarkAttendance
  /teacher/attendance/history   → AttendanceHistory
  /teacher/profile              → TeacherProfile

/parent                         → DashboardShell (layout route, Parent only)
  /parent/dashboard             → ParentDashboard
  /parent/children/:id          → ChildProfile
  /parent/children/:id/attendance → ChildAttendance
  /parent/profile               → ParentProfile

/*                              → 404 Page
```

### Route Guards

```
ProtectedRoute
  └── Checks: Is user authenticated?
  └── If no: Redirect to /login
  └── If yes: Render children

RoleRoute({ allowedRoles: ['school_admin'] })
  └── Checks: Does user.role match allowedRoles?
  └── If no: Redirect to user's default dashboard
  └── If yes: Render children
```

### Default Dashboard per Role

```javascript
const DEFAULT_DASHBOARDS = {
  platform_owner: '/platform/dashboard',
  school_admin: '/school/dashboard',
  teacher: '/teacher/dashboard',
  parent: '/parent/dashboard',
};
```

## 3. State Management

### Phase 1 (Prototype) — React Context

```
AuthContext
  ├── currentUser: { id, name, email, role, schoolId, avatarUrl }
  ├── isAuthenticated: boolean
  ├── login(credentials): void          // Set mock user by role
  ├── logout(): void                    // Clear user
  └── switchRole(role): void            // Dev-only role switching
```

**Why Context, not Redux/Zustand?**
- Prototype uses static mock data — no async operations
- State is simple (current user + current school context)
- Adding a state library introduces unnecessary complexity at this stage

### Phase 2 (Production) — TBD

When the backend is added, we'll need:
- **Server state management**: React Query / TanStack Query (for API caching)
- **Client state**: Zustand (lightweight) or Redux Toolkit (if state grows complex)
- **Form state**: React Hook Form (for complex multi-step forms)

## 4. Component Organization

### Component Categories

| Category | Path | Purpose | Examples |
|---|---|---|---|
| **UI Primitives** | `components/ui/` | Design system atoms. No business logic. | Button, Input, Card, Modal |
| **Layout** | `components/layout/` | Structural shells. Manage page layout. | Sidebar, Header, DashboardShell |
| **Common** | `components/common/` | Reusable but not primitive. May compose UI primitives. | RoleSwitcher, EmptyState, SearchBar |
| **Feature** | `features/{domain}/` | Page-level components. Contain business logic. | StudentList, MarkAttendance |

### Component Rules

1. **UI primitives** never import from `features/` or `mocks/`
2. **Layout components** may import UI primitives but not feature components
3. **Feature components** may import anything from `components/` and `mocks/`
4. **No circular dependencies** — dependency flow is always: features → components → ui
5. **Each component gets its own CSS file** — no shared stylesheets per folder
6. **Barrel exports** (`index.js`) for each component folder — clean import paths

### Component API Conventions

```jsx
// Props use descriptive names, not abbreviations
<Button variant="primary" size="md" disabled={false}>Click Me</Button>

// Variants are string enums, not booleans
<Badge variant="success">Active</Badge>   // ✅
<Badge success>Active</Badge>              // ❌

// Composition over configuration
<Card>
  <Card.Header>Title</Card.Header>
  <Card.Body>Content</Card.Body>
</Card>
```

## 5. Styling Architecture

### Approach: Vanilla CSS + Custom Properties

```
tokens.css    → Design tokens (single source of truth for all values)
reset.css     → Browser normalization
globals.css   → Base element styles + utility classes
*.css         → Component-scoped styles (one per component)
```

### Design Token Categories

```css
/* Colors */
--color-primary, --color-primary-hover, --color-primary-light
--color-bg-primary, --color-bg-secondary, --color-bg-elevated
--color-text-primary, --color-text-secondary, --color-text-muted
--color-success, --color-warning, --color-error, --color-info
--color-border, --color-border-light

/* Spacing */
--space-xs (4px), --space-sm (8px), --space-md (16px), --space-lg (24px), --space-xl (32px)

/* Typography */
--font-family, --font-size-sm, --font-size-md, --font-size-lg
--font-weight-normal, --font-weight-medium, --font-weight-bold
--line-height-tight, --line-height-normal, --line-height-relaxed

/* Shadows */
--shadow-sm, --shadow-md, --shadow-lg

/* Radii */
--radius-sm, --radius-md, --radius-lg, --radius-full

/* Transitions */
--transition-fast, --transition-normal
```

### Naming Convention

```css
/* Component: .component-name */
.sidebar { }
.sidebar-nav { }
.sidebar-nav-item { }
.sidebar-nav-item--active { }    /* Modifier */
.sidebar-nav-item__icon { }      /* Element (rare, prefer flat) */
```

## 6. Future Backend Architecture (Phase 2 — Not Implemented Yet)

> This section documents the planned backend architecture for reference. No backend code exists yet.

### Planned Stack

```
API:        Node.js + Express (or NestJS)
Database:   PostgreSQL
ORM:        Prisma
Auth:       JWT (access + refresh tokens) + OTP via Twilio/MSG91
File Store: AWS S3 or Cloudinary (for logos, documents)
Hosting:    TBD (likely Vercel for frontend, Railway/Render for backend)
```

### Multi-Tenancy Strategy

**Shared database, schema-level isolation** using `schoolId` as a foreign key on every table.

```
Every query MUST include a WHERE schoolId = ? clause.
This is enforced at the ORM/middleware level, not left to individual queries.
```

### API Architecture

```
REST API with versioning:
  /api/v1/auth/login
  /api/v1/auth/verify-otp
  /api/v1/schools
  /api/v1/schools/:schoolId/students
  /api/v1/schools/:schoolId/teachers
  /api/v1/schools/:schoolId/attendance
  ...

Platform Owner routes:
  /api/v1/platform/schools
  /api/v1/platform/stats
```

---

*Last Updated: 2026-06-10*
