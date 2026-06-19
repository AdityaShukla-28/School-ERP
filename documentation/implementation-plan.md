# School ERP — Implementation Plan

## Development Phases

```
Phase 1: Frontend Prototype          ← WE ARE HERE
Phase 2: Backend + Database
Phase 3: Production Hardening
Phase 4: Extended Features
```

> **Current Focus**: Phase 1 — Build a complete frontend-only clickable prototype with mock data. No backend, no APIs, no database. The goal is to validate user flows, screens, and navigation before investing in backend development.

---

## Phase 1: Frontend Prototype

### Sprint 0 — Foundation

**Goal**: Set up project structure, design system, core components, routing, and layout shells. After this sprint, we should have a working app shell with role-based navigation and placeholder dashboards.

**Status**: 🔵 Not Started

| # | Task | Category | Estimated Effort |
|---|---|---|---|
| 0.1 | Install dependencies (react-router-dom, lucide-react) | Setup | 5 min |
| 0.2 | Clean up Vite boilerplate | Setup | 5 min |
| 0.3 | Create folder structure | Setup | 10 min |
| 0.4 | Update index.html (fonts, meta tags) | Setup | 5 min |
| 0.5 | Create design tokens (colors, spacing, typography, shadows) | Design System | 30 min |
| 0.6 | Create CSS reset | Design System | 10 min |
| 0.7 | Create global utility styles | Design System | 20 min |
| 0.8 | Create all mock data files (10 files) | Mock Data | 45 min |
| 0.9 | Build UI primitives (Button, Input, Card, Badge, Table, Modal, StatCard) | Components | 90 min |
| 0.10 | Build Sidebar component (role-aware navigation) | Layout | 45 min |
| 0.11 | Build Header component | Layout | 30 min |
| 0.12 | Build PageContainer component | Layout | 15 min |
| 0.13 | Build DashboardShell (sidebar + header + content) | Layout | 30 min |
| 0.14 | Create AuthContext with mock role switching | Auth | 30 min |
| 0.15 | Create useAuth hook | Auth | 10 min |
| 0.16 | Set up route definitions | Routing | 20 min |
| 0.17 | Create ProtectedRoute guard | Routing | 15 min |
| 0.18 | Create RoleRoute guard | Routing | 15 min |
| 0.19 | Build RoleSwitcher dev toolbar | Dev Tools | 20 min |
| 0.20 | Create 4 dashboard placeholders | Pages | 30 min |
| 0.21 | Wire up App.jsx and main.jsx | Wiring | 15 min |
| 0.22 | Verify dev server runs correctly | Verification | 10 min |

**Sprint 0 Total**: ~8 hours estimated

---

### Sprint 1 — Authentication + Platform Owner

**Goal**: Login flows and the Platform Owner's complete experience.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 1.1 | Login page (email/password mode) | 45 min |
| 1.2 | Login page (mobile/OTP mode for parents) | 30 min |
| 1.3 | OTP verification page | 30 min |
| 1.4 | Forgot password page | 20 min |
| 1.5 | Reset password page | 20 min |
| 1.6 | Platform Owner Dashboard (stats, school table, activity) | 60 min |
| 1.7 | Schools List (table with search, filters, status badges) | 45 min |
| 1.8 | Create School form | 45 min |
| 1.9 | School Detail page | 30 min |
| 1.10 | Edit School form | 20 min |
| 1.11 | Platform Settings page | 20 min |

**Sprint 1 Total**: ~6 hours estimated

---

### Sprint 2 — School Admin Core

**Goal**: Academic year management, class/section/subject CRUD.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 2.1 | School Admin Dashboard (enrollment stats, attendance chart, activity) | 60 min |
| 2.2 | Academic Year Manager (list, create, activate) | 45 min |
| 2.3 | Class List page | 30 min |
| 2.4 | Create/Edit Class form | 20 min |
| 2.5 | Section List (nested under class) | 30 min |
| 2.6 | Create/Edit Section form | 20 min |
| 2.7 | Subject List page | 30 min |
| 2.8 | Create/Edit Subject form | 20 min |

**Sprint 2 Total**: ~4.5 hours estimated

---

### Sprint 3 — Students & Parents

**Goal**: Complete student lifecycle and parent management.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 3.1 | Student List (filters, search, pagination) | 60 min |
| 3.2 | Add Student multi-step form (3 steps) | 90 min |
| 3.3 | Student Detail page | 45 min |
| 3.4 | Edit Student form | 30 min |
| 3.5 | Archived Students view | 30 min |
| 3.6 | Parent List | 30 min |
| 3.7 | Parent Detail page | 30 min |

**Sprint 3 Total**: ~5.5 hours estimated

---

### Sprint 4 — Teachers & Assignments

**Goal**: Teacher management and assignment matrix.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 4.1 | Teacher List | 30 min |
| 4.2 | Add/Edit Teacher form | 45 min |
| 4.3 | Teacher Detail page | 30 min |
| 4.4 | Teacher Assignment matrix (class × section × subject) | 60 min |

**Sprint 4 Total**: ~3 hours estimated

---

### Sprint 5 — Attendance

**Goal**: Attendance marking and reporting for admin and teacher views.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 5.1 | Admin: Attendance Overview dashboard | 45 min |
| 5.2 | Admin: Attendance Reports (date range, class/section filters) | 45 min |
| 5.3 | Teacher: Mark Attendance (interactive student checklist) | 60 min |
| 5.4 | Teacher: Attendance History | 30 min |

**Sprint 5 Total**: ~3 hours estimated

---

### Sprint 6 — Teacher & Parent Portals

**Goal**: Complete the teacher and parent user experiences.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 6.1 | Teacher Dashboard | 30 min |
| 6.2 | Teacher: My Classes list | 30 min |
| 6.3 | Teacher: Class Students view | 30 min |
| 6.4 | Parent Dashboard (with child switcher) | 45 min |
| 6.5 | Parent: Child Profile | 30 min |
| 6.6 | Parent: Attendance Calendar view | 45 min |

**Sprint 6 Total**: ~3.5 hours estimated

---

### Sprint 7 — Polish & Promotion

**Goal**: Final polish, promotion workflow, responsive design, edge cases.

**Status**: ⚪ Planned

| # | Task | Estimated Effort |
|---|---|---|
| 7.1 | Promotion Manager (propose → review → confirm) | 90 min |
| 7.2 | Empty states for all listing pages | 30 min |
| 7.3 | Loading skeleton states | 30 min |
| 7.4 | Responsive design pass (tablet + mobile) | 60 min |
| 7.5 | Visual polish (animations, transitions, hover effects) | 45 min |
| 7.6 | Error page (404) | 15 min |
| 7.7 | End-to-end flow testing | 30 min |

**Sprint 7 Total**: ~5 hours estimated

---

## Summary

| Sprint | Focus | Est. Hours | Status |
|---|---|---|---|
| Sprint 0 | Foundation | ~8h | 🔵 Not Started |
| Sprint 1 | Auth + Platform Owner | ~6h | ⚪ Planned |
| Sprint 2 | School Admin Core | ~4.5h | ⚪ Planned |
| Sprint 3 | Students & Parents | ~5.5h | ⚪ Planned |
| Sprint 4 | Teachers & Assignments | ~3h | ⚪ Planned |
| Sprint 5 | Attendance | ~3h | ⚪ Planned |
| Sprint 6 | Teacher & Parent Portals | ~3.5h | ⚪ Planned |
| Sprint 7 | Polish & Promotion | ~5h | ⚪ Planned |
| **Total** | | **~38.5h** | |

---

## Dependencies Between Sprints

```mermaid
graph LR
    S0[Sprint 0: Foundation] --> S1[Sprint 1: Auth + Platform]
    S0 --> S2[Sprint 2: Admin Core]
    S1 --> S2
    S2 --> S3[Sprint 3: Students]
    S2 --> S4[Sprint 4: Teachers]
    S3 --> S5[Sprint 5: Attendance]
    S4 --> S5
    S5 --> S6[Sprint 6: Portals]
    S6 --> S7[Sprint 7: Polish]
```

---

*Last Updated: 2026-06-10*
