# ERP Learning Guide — React Mentorship

Welcome to your structured guide for learning React while building the School ERP system! This document keeps track of each topic we cover in our mentoring sessions.

---

## 2026-06-11

### Topic 1: ERP Folder Structure

A production-ready React application uses directories organized by responsibility.

#### Folder Map:
```text
src/
├── assets/       # Static assets (images, logos, fonts)
├── components/   # Reusable UI elements (Header, Sidebar, buttons)
├── contexts/     # Application-wide state providers (AuthContext)
├── hooks/        # Custom utility hooks (useAuth)
├── mocks/        # Simulated local database files (mock users, classes, etc.)
├── pages/        # High-level route views (Login, ClassPage, Dashboards)
├── styles/       # Layout stylesheet definitions (tokens, globals, resets)
├── utils/        # Generic JavaScript utility scripts
├── App.jsx       # Root component and route definition system
├── main.jsx      # Entry point connecting React to the HTML DOM
└── index.css     # Global import stylesheet
```

#### Key Takeaways:
* **Separation of Concerns**: Each folder has one specific job. Pages handle what we see at a specific URL; components handle individual UI elements; mocks handle data.
* **Component-Based Design**: Breaking down a page layout into modular, testable units.

---

### Topic 2: Routing Setup (`react-router-dom`)

Routing is how React displays different pages based on the browser URL path without performing a full page refresh (Single Page Application model).

#### Visual Flow:
```text
               Browser URL Bar
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
     "/login"                  "/dashboard"
        │                           │
  React Router                React Router
  looks at path               looks at path
        │                           │
        ▼                           ▼
  Render <Login />            Check if user is logged in?
  component                   (via ProtectedRoute)
                                    │
                       ┌────────────┴────────────┐
                       ▼ YES                     ▼ NO
                Render <DashboardShell />   Redirect to
                layout (Sidebar + Header)    "/login"
```

#### Core Concepts:
1. **`<BrowserRouter>`**: Wraps the application to coordinate with the browser history.
2. **`<Routes>`**: Wraps all mapped routes in the application.
3. **Nested Routing**: Routes declared inside another route. For example, `classes` is nested inside `/dashboard`. The child component renders inside the parent's `<Outlet />`.
4. **Index Routes**: Marks the default child component to display when the parent route is matched exactly.
##### Route Guards: Custom wrappers (like `<ProtectedRoute />`) that conditionally allow navigation based on authentication states.

---

### Topic 3: The Layout System (`DashboardShell.jsx`)

The layout shell defines the structure of our application pages once a user logs in. It houses components that remain visible across all pages (Sidebar and Header) and establishes a slot for dynamic pages.

#### Visual Layout Grid:
```text
┌───────────────────────────────────────────────────────────────────┐
│                      app-shell-container                          │
│ ┌──────────────────┐ ┌──────────────────────────────────────────┐ │
│ │                  │ │                 Header                   │ │
│ │                  │ ├──────────────────────────────────────────┤ │
│ │                  │ │                                          │ │
│ │    Sidebar       │ │             app-content-area             │ │
│ │                  │ │            ┌──────────────────┐          │ │
│ │                  │ │            │                  │          │ │
│ │                  │ │            │   <Outlet />     │          │ │
│ │                  │ │            │ (Dynamic Pages)  │          │ │
│ │                  │ │            │                  │          │ │
│ │                  │ │            └──────────────────┘          │ │
│ └──────────────────┘ └──────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────┘
```

#### Core Concepts:
1. **Layout Shell**: A wrapper component that structures the grid boundary of the application interface.
2. **Dynamic Outlet (`<Outlet />`)**: Provided by `react-router-dom` to render nested child components matching the current route path.
3. **Shared State Passing (Props)**: Passing values (`isOpen`) and callbacks (`onClose`) down to child components to synchronize layout behaviors (like opening the sidebar drawer from the header trigger).

---

### Topic 4: Role-Based Sidebar Navigation (`Sidebar.jsx`)

The sidebar component displays navigation menus customized to the logged-in user's role and handles sliding drawer behaviors on mobile viewports.

#### Visual Menu Generation Flow:
```text
               useAuth() (Get Current User Role)
                             │
            ┌────────────────┼────────────────┐
            ▼                ▼                ▼
     platform_owner     school_admin       teacher
            │                │                │
     Load menu group  Load menu group   Load menu group
     "PLATFORM"       "MANAGEMENT"      "MANAGEMENT"
            │                │                │
         Schools      Classes, Students,    My Classes,
                          Attendance        Attendance
            └────────────────┬────────────────┘
                             ▼
                   Loop & render NavLinks
```

#### Core Concepts:
1. **Dynamic Navigation Mapping**: Configuring navigation link configurations in a structured JavaScript dictionary, then mapping them dynamically based on user context.
2. **List Rendering (`Array.prototype.map`)**: Standard React pattern to convert data arrays into arrays of JSX components, requiring unique `key` props for DOM tracking.
3. **Active State Detection (`<NavLink>`)**: Component from `react-router-dom` that yields access to an `isActive` boolean parameter, which we use to conditionally apply styling classes.
4. **Conditional CSS Modifiers**: Concatenating class strings dynamically (e.g. `isOpen ? 'open' : ''`) to apply sliding CSS transition rules.

