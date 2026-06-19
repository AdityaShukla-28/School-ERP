# School ERP — Project Overview

## Vision

Build a **clean, modern, and affordable School ERP SaaS platform** that small schools (100–1000 students) can adopt without IT expertise. The platform prioritizes simplicity over feature bloat — doing 20% of what enterprise ERPs do, but doing it 10x better.

## Goals

| Goal | Description |
|---|---|
| **Simplicity** | A school admin with zero tech background should be productive within 30 minutes |
| **Multi-tenant** | One deployment serves hundreds of schools, each fully isolated |
| **Mobile-first parents** | Parents interact via mobile — OTP login, no passwords, no app download needed |
| **Data integrity** | Students are never deleted, attendance records are immutable, academic history is preserved |
| **Scalable architecture** | Start as a monolith, design for eventual service extraction |

## Target Users

### Primary Users

| Role | Who They Are | Key Need |
|---|---|---|
| **Platform Owner** | Us — the SaaS operator | Onboard schools, monitor platform health |
| **School Admin** | Typically the school principal or office coordinator | Manage school operations: enrollment, classes, teachers, attendance |
| **Teacher** | Class teachers and subject teachers | Mark attendance, view their assigned students |
| **Parent** | Parents/guardians of enrolled students | Check child's attendance, view basic academic info |

### User Characteristics

- **School Admins**: Moderate tech literacy. Use desktop browsers. Need bulk operations.
- **Teachers**: Variable tech literacy. Use tablets or phones. Need fast, simple workflows.
- **Parents**: Low-to-moderate tech literacy. Mobile-only. Need zero learning curve.

## MVP Scope

### In Scope (Phase 1 — Frontend Prototype)

| Module | Features |
|---|---|
| **Authentication** | Email/password login (Admin, Teacher, Platform Owner), Mobile/OTP login (Parent), Role-based access |
| **School Management** | Platform Owner creates/manages schools, assigns school admin |
| **Academic Year** | Create, activate, close academic years. One active year at a time |
| **Class Management** | Create/edit classes (KG, Class 1–12) |
| **Section Management** | Create/edit sections (A, B, C) under classes with capacity |
| **Subject Management** | School-level subject list, assigned to classes |
| **Student Management** | Enroll, edit, archive students. Multi-step enrollment with auto parent creation |
| **Teacher Management** | Add teachers, assign to class-section-subject combinations |
| **Attendance** | Daily attendance per section. Mark present/absent/late. Reports and history |
| **Parent Portal** | View child's attendance, basic profile. Child switcher for multi-child parents |
| **Promotion** | Year-end bulk promotion workflow with admin approval |

### Explicitly Out of Scope (MVP)

- Student self-login
- Fee management
- Exam/grade management
- Timetable scheduling
- Notifications/messaging
- File uploads (report cards, documents)
- Mobile native app
- API integrations (government portals, payment gateways)

## Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend** | React 19 + Vite | Fast development, modern tooling, large ecosystem |
| **Routing** | React Router v7 | Nested layouts, role-based route guards |
| **Styling** | Vanilla CSS + Custom Properties | Full control, no build dependencies, easy theming |
| **Icons** | Lucide React | Lightweight, tree-shakeable, consistent design |
| **State (Prototype)** | React Context + useReducer | Sufficient for mock data, zero setup |
| **State (Production)** | TBD (likely Zustand or Redux Toolkit) | Will decide in Phase 2 |
| **Backend (Future)** | TBD (likely Node.js + Express or NestJS) | Will decide in Phase 2 |
| **Database (Future)** | TBD (likely PostgreSQL) | Will decide in Phase 2 |
| **Auth (Future)** | TBD (likely JWT + OTP service) | Will decide in Phase 2 |

## Development Roadmap

```
Phase 1: Frontend Prototype (Current)
├── Sprint 0: Foundation (structure, design system, routing, layout)
├── Sprint 1: Auth + Platform Owner
├── Sprint 2: School Admin Core (classes, sections, subjects)
├── Sprint 3: Students & Parents
├── Sprint 4: Teachers & Assignments
├── Sprint 5: Attendance
├── Sprint 6: Teacher & Parent Portals
└── Sprint 7: Polish & Promotion

Phase 2: Backend + Database (Future)
├── Database schema design
├── API architecture (REST or GraphQL)
├── Authentication system (JWT + OTP)
├── Core CRUD APIs
└── Frontend-backend integration

Phase 3: Production Hardening (Future)
├── Error handling & validation
├── Performance optimization
├── Security audit
├── Deployment pipeline
└── Monitoring & logging

Phase 4: Extended Features (Future)
├── Fee management
├── Exam & grade management
├── Timetable scheduling
├── Notifications
└── Reports & analytics
```

## Success Metrics (Phase 1)

- [ ] All 4 role dashboards are functional with mock data
- [ ] Complete navigation flow — every page is reachable
- [ ] Role switcher allows instant demo of any user perspective
- [ ] UI feels premium — dark theme, smooth animations, modern typography
- [ ] No dead links or broken routes
- [ ] Responsive at 1440px, 1024px, and 375px

---

*Last Updated: 2026-06-10*
