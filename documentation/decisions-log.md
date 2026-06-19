# School ERP — Decisions Log

> Every important architectural, product, or technical decision is logged here.
> This file must be updated whenever a new decision is made.
> Decisions are numbered for easy reference in code comments and PRs.

---

## D001 — Multi-School SaaS Architecture

**Date**: 2026-06-10
**Decision**: Use a multi-tenant SaaS architecture where one deployment serves all schools.
**Reason**: Allows future scalability, single codebase maintenance, and real-world product design. A single-school app would limit commercial viability.
**Impact**: Every entity must include a `schoolId` field. All queries must be school-scoped. Data isolation is enforced at the application level.

---

## D002 — Shared Database with School-Level Isolation

**Date**: 2026-06-10
**Decision**: Use a single database with `schoolId` as a foreign key on all tenant-scoped tables (not separate databases or schemas per school).
**Reason**: Simpler to manage, deploy, and migrate. At the target scale (100s of schools, not 10,000s), this approach performs well. Separate databases add operational complexity without proportional benefit.
**Impact**: ORM middleware must enforce `schoolId` filtering. Platform Owner queries aggregate across all schools.

---

## D003 — No Student Login in MVP

**Date**: 2026-06-10
**Decision**: Students do not have login accounts in the MVP.
**Reason**: In small K-12 schools, students rarely need portal access. Parents are the primary non-staff users. Adding student login doubles the auth surface with minimal MVP value.
**Impact**: No student-facing pages or features. Can be added in Phase 4 if needed.

---

## D004 — Parent Login via Mobile OTP

**Date**: 2026-06-10
**Decision**: Parents authenticate using their mobile number + one-time password (OTP). No traditional password.
**Reason**: Target parent demographic (small Indian schools) is more comfortable with OTP than managing passwords. Eliminates password reset support burden. Every parent has a phone number.
**Impact**: Auth system needs OTP generation/verification (Twilio/MSG91 in production, mocked in prototype). Parent accounts are keyed by phone number.

---

## D005 — Auto-Create Parent on Student Enrollment

**Date**: 2026-06-10
**Decision**: When a school admin enrolls a student and provides parent details, the system automatically creates a parent user account.
**Reason**: Parents should not need to self-register. The school already has their contact details during enrollment. This removes an entire onboarding step and support burden.
**Impact**: Student enrollment form must collect parent info (name, phone, relation). System must check for existing parent by phone number before creating duplicates.

---

## D006 — Many-to-Many Parent-Student Relationship

**Date**: 2026-06-10
**Decision**: A parent can be linked to multiple students (siblings), and a student can have multiple parent contacts.
**Reason**: Families with 2-3 children in the same school are common. A one-to-one model would require duplicate parent accounts and duplicate OTP logins.
**Impact**: Parent portal needs a child-switcher UI. Student enrollment must check for existing parents by phone. Backend needs a junction table.

---

## D007 — Students Archived, Never Deleted

**Date**: 2026-06-10
**Decision**: Students are soft-deleted (status set to `archived`), never hard-deleted from the database.
**Reason**: Preserves historical data integrity. Schools may need to reference past students for records, certificates, or audits. Regulatory compliance in education requires record retention.
**Impact**: All student queries must filter by `status = 'active'` by default. Admin needs an "Archived Students" view. Archived students can be restored.

---

## D008 — One Active Academic Year Per School

**Date**: 2026-06-10
**Decision**: Only one academic year can be `active` at a time per school.
**Reason**: Eliminates a massive class of bugs around overlapping years — which year's attendance is being marked? Which year's classes are shown? A single active year provides unambiguous context for all operations.
**Impact**: Activation of a new year must deactivate the previous one. Year-end promotion workflow is the transition mechanism.

---

## D009 — Subjects Defined at School Level (Not Per Class)

**Date**: 2026-06-10
**Decision**: Subjects (Math, English, Science, etc.) are defined once at the school level and reused across all classes.
**Reason**: Simpler data model. Consistent naming. Avoids having "Mathematics" in Class 5 and "Maths" in Class 8 as different entities. Assignment to specific classes is handled via TeacherAssignment.
**Impact**: Subject CRUD is a simple school-level list. Assignment to classes/sections is handled through teacher assignments.

---

## D010 — Attendance Marked Per Day (Not Per Period)

**Date**: 2026-06-10
**Decision**: Attendance is recorded once per student per day (present/absent/late), not per class period.
**Reason**: Per-period attendance requires a timetable system (which is out of MVP scope) and significantly increases data volume and UI complexity. Most small schools track daily attendance.
**Impact**: Attendance UI shows a simple student list with present/absent/late toggle. No timetable dependency. Can be extended to per-period in a future phase.

---

## D011 — React (Vite) for Frontend

**Date**: 2026-06-10
**Decision**: Use React 19 with Vite as the frontend framework.
**Reason**: React has the largest ecosystem, best hiring pool, and mature tooling. Vite provides fast HMR and modern build tooling. Project was already initialized with this stack.
**Impact**: All frontend code is React JSX. No SSR needed for this SPA.

---

## D012 — Vanilla CSS with Design Tokens

**Date**: 2026-06-10
**Decision**: Use vanilla CSS with CSS Custom Properties (design tokens) instead of Tailwind, CSS Modules, or CSS-in-JS.
**Reason**: Maximum control over styling. No build-time dependencies or utility class bloat. CSS Custom Properties provide theming support without a framework. Keeps the prototype lightweight.
**Impact**: Every component has a co-located `.css` file. All colors, spacing, and typography reference tokens from `tokens.css`.

---

## D013 — React Context for Prototype State

**Date**: 2026-06-10
**Decision**: Use React Context + useReducer for state management in the prototype. No external state library.
**Reason**: Prototype uses static mock data with no async operations. State is limited to auth context and UI state. Adding Zustand/Redux at this stage adds complexity without benefit.
**Impact**: Will need to migrate to a proper state management solution (likely Zustand + React Query) when backend is added in Phase 2.

---

## D014 — Feature-Based Folder Structure

**Date**: 2026-06-10
**Decision**: Organize code by feature domain (`features/auth/`, `features/school/`, `features/teacher/`, etc.) rather than by file type (`pages/`, `components/`, `services/`).
**Reason**: Feature-based organization scales better. Related files live together. Easier to find code, easier to onboard new developers, easier to extract features into separate packages later.
**Impact**: Page components live in `features/{domain}/`. Shared components live in `components/`. No global `pages/` or `containers/` folder.

---

## D015 — Dark Theme Default

**Date**: 2026-06-10
**Decision**: The application uses a dark theme by default with a modern, premium aesthetic.
**Reason**: Dark themes reduce eye strain during extended use (school admins work long hours). Modern SaaS products increasingly default to dark. Aligns with the "premium feel" design goal.
**Impact**: All design tokens are dark-first. Color palette built around dark navy/slate backgrounds with vibrant accent colors.

---

*Last Updated: 2026-06-10*
*Next Decision Number: D016*
