# School ERP — Product Blueprint

> **This is the single source of truth for the product.**
> All development decisions must align with this document.
> If this document changes, affected code must be updated.

---

## 1. System Overview

School ERP is a **multi-tenant SaaS platform** where:
- The **Platform Owner** onboards schools and assigns admins
- Each **School** operates independently with its own data
- **School Admins** manage all school operations
- **Teachers** mark attendance and view their assignments
- **Parents** view their children's attendance and basic info

### Tenant Isolation

Every entity belongs to a school. Cross-school data access is impossible at the application level. The Platform Owner has a read-only aggregate view.

```
Platform
├── School A (tenant)
│   ├── Academic Years
│   ├── Classes → Sections
│   ├── Subjects
│   ├── Students → Parents (auto-created)
│   ├── Teachers → Assignments
│   └── Attendance Records
├── School B (tenant)
│   └── ... (completely isolated)
└── School C (tenant)
    └── ...
```

---

## 2. Roles & Permissions

| Role | Access Scope | Key Capabilities |
|---|---|---|
| **Platform Owner** | All schools (read), Platform config (write) | Create/edit/deactivate schools, assign school admins, view aggregate stats |
| **School Admin** | Own school only | Full CRUD on all school entities, manage academic years, approve promotions |
| **Teacher** | Own assignments only | View assigned classes/sections, mark attendance, view student lists |
| **Parent** | Own children only | View child profile, view attendance records |

### Permission Matrix

| Resource | Platform Owner | School Admin | Teacher | Parent |
|---|---|---|---|---|
| Schools | CRUD | Read (own) | — | — |
| Academic Years | — | CRUD | Read | — |
| Classes | — | CRUD | Read (assigned) | — |
| Sections | — | CRUD | Read (assigned) | — |
| Subjects | — | CRUD | Read (assigned) | — |
| Students | — | CRUD | Read (assigned) | Read (own child) |
| Teachers | — | CRUD | Read (self) | — |
| Parents | — | Read | — | Read/Edit (self) |
| Attendance | — | Read/Reports | CRUD (assigned) | Read (own child) |
| Promotions | — | CRUD | — | — |

---

## 3. Core Entities

### 3.1 School

```
School {
  id: UUID
  name: string
  address: string
  city: string
  state: string
  phone: string
  email: string
  logo: string (URL)
  status: 'active' | 'inactive'
  adminId: UUID (ref → User)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### 3.2 User

```
User {
  id: UUID
  name: string
  email: string (nullable for parents)
  phone: string
  role: 'platform_owner' | 'school_admin' | 'teacher' | 'parent'
  schoolId: UUID (nullable for platform_owner)
  status: 'active' | 'inactive'
  avatarUrl: string
  createdAt: timestamp
}
```

### 3.3 Academic Year

```
AcademicYear {
  id: UUID
  schoolId: UUID
  name: string (e.g., "2025-26")
  startDate: date
  endDate: date
  status: 'active' | 'completed' | 'upcoming'
}
```

**Rule**: Only one academic year can be `active` per school at any time.

### 3.4 Class

```
Class {
  id: UUID
  schoolId: UUID
  name: string (e.g., "Class 5", "KG", "Nursery")
  displayOrder: number
  academicYearId: UUID
}
```

### 3.5 Section

```
Section {
  id: UUID
  classId: UUID
  schoolId: UUID
  name: string (e.g., "A", "B", "C")
  maxCapacity: number
  academicYearId: UUID
}
```

### 3.6 Subject

```
Subject {
  id: UUID
  schoolId: UUID
  name: string (e.g., "Mathematics", "English")
  code: string (e.g., "MATH", "ENG")
}
```

**Decision**: Subjects are defined at the **school level**, not per class. A subject like "Mathematics" exists once and can be assigned to multiple classes via teacher assignments.

### 3.7 Student

```
Student {
  id: UUID
  schoolId: UUID
  firstName: string
  lastName: string
  dateOfBirth: date
  gender: 'male' | 'female' | 'other'
  rollNumber: string
  classId: UUID
  sectionId: UUID
  academicYearId: UUID
  status: 'active' | 'archived' | 'transferred'
  admissionDate: date
  parentIds: UUID[] (ref → Parent, many-to-many)
  bloodGroup: string
  address: string
  createdAt: timestamp
}
```

**Rule**: Students are **archived**, never deleted. Archived students retain all historical data.

### 3.8 Parent

```
Parent {
  id: UUID
  userId: UUID (ref → User)
  schoolId: UUID
  name: string
  phone: string (used for OTP login)
  email: string (optional)
  relation: 'father' | 'mother' | 'guardian'
  studentIds: UUID[] (many-to-many with Student)
  createdAt: timestamp
}
```

**Rule**: Parent accounts are **auto-created** when a student is enrolled. The phone number becomes their login credential.

**Rule**: A parent can have **multiple children** in the same school. The parent portal includes a child switcher.

### 3.9 Teacher

```
Teacher {
  id: UUID
  userId: UUID (ref → User)
  schoolId: UUID
  name: string
  email: string
  phone: string
  employeeId: string
  qualification: string
  joinDate: date
  status: 'active' | 'inactive'
  createdAt: timestamp
}
```

### 3.10 Teacher Assignment

```
TeacherAssignment {
  id: UUID
  teacherId: UUID
  classId: UUID
  sectionId: UUID
  subjectId: UUID
  academicYearId: UUID
  schoolId: UUID
}
```

**Rule**: A teacher can teach **multiple subjects** across **multiple class-section combinations**.

### 3.11 Attendance

```
Attendance {
  id: UUID
  studentId: UUID
  classId: UUID
  sectionId: UUID
  date: date
  status: 'present' | 'absent' | 'late'
  markedBy: UUID (ref → User, typically teacher)
  schoolId: UUID
  academicYearId: UUID
  createdAt: timestamp
}
```

**Decision**: Attendance is marked **once per day per student** (not per period/subject). This keeps the MVP simple.

---

## 4. Key Workflows

### 4.1 School Onboarding

```
Platform Owner creates school
  → Fills school details (name, address, contact)
  → Creates school admin user (name, email, phone)
  → School becomes active
  → Admin receives credentials (email with temp password)
```

### 4.2 Academic Year Setup

```
School Admin creates academic year
  → Sets name (e.g., "2025-26"), start/end dates
  → Activates the year (deactivates any previous active year)
  → Creates classes for the year
  → Creates sections under each class
  → System is ready for enrollment
```

### 4.3 Student Enrollment

```
School Admin clicks "Add Student"
  → Step 1: Student personal info (name, DOB, gender, blood group, address)
  → Step 2: Parent info (name, phone, email, relation)
     → System checks if parent with same phone exists
     → If yes: links existing parent
     → If no: creates new parent account + user account
  → Step 3: Class & section assignment (select class, section, roll number)
  → Student is enrolled, parent can now log in
```

### 4.4 Daily Attendance

```
Teacher opens "Mark Attendance"
  → Selects class and section (from their assignments)
  → Selects date (defaults to today)
  → Sees list of all students in that section
  → Marks each student as Present / Absent / Late
  → Submits attendance
  → Records are immutable (can be edited same day by same teacher)
```

### 4.5 Year-End Promotion

```
School Admin opens "Promotion Manager"
  → System shows all active students grouped by class/section
  → Auto-proposes: promote each student to next class
  → Admin reviews:
     → Override: hold back (repeat same class)
     → Override: skip grade
     → Override: transfer section
     → Override: archive (student leaving)
  → Admin confirms promotions
  → New academic year is activated
  → Students are reassigned to new classes/sections
```

### 4.6 Parent Login

```
Parent opens login page
  → Enters mobile number
  → System sends OTP (mocked in prototype)
  → Parent enters OTP
  → System verifies → logs in
  → Parent sees dashboard with child selector (if multiple children)
```

---

## 5. Navigation Structure

### Platform Owner

```
📊 Dashboard
🏫 Schools
   ├── All Schools
   └── Add School
⚙️ Settings
👤 Profile / Logout
```

### School Admin

```
📊 Dashboard
📅 Academic Year
👨‍🎓 Students
   ├── All Students
   ├── Add Student
   └── Archived Students
👩‍🏫 Teachers
   ├── All Teachers
   ├── Add Teacher
   └── Teacher Assignments
🏫 Classes & Sections
📚 Subjects
📋 Attendance
   ├── Overview
   └── Reports
👨‍👩‍👧 Parents
📈 Promotions
⚙️ School Settings
```

### Teacher

```
📊 Dashboard
📚 My Classes
📋 Attendance
   ├── Mark Attendance
   └── History
👤 My Profile
```

### Parent

```
📊 Dashboard
👧 My Children
📋 Attendance
👤 My Profile
```

---

## 6. Page Inventory

### Authentication (4 pages)

| ID | Page | Route |
|---|---|---|
| A1 | Login | `/login` |
| A2 | OTP Verification | `/verify-otp` |
| A3 | Forgot Password | `/forgot-password` |
| A4 | Reset Password | `/reset-password` |

### Platform Owner (6 pages)

| ID | Page | Route |
|---|---|---|
| P1 | Dashboard | `/platform/dashboard` |
| P2 | Schools List | `/platform/schools` |
| P3 | Create School | `/platform/schools/new` |
| P4 | School Detail | `/platform/schools/:id` |
| P5 | Edit School | `/platform/schools/:id/edit` |
| P6 | Platform Settings | `/platform/settings` |

### School Admin (23 pages)

| ID | Page | Route |
|---|---|---|
| S1 | Dashboard | `/school/dashboard` |
| S2 | Academic Year Manager | `/school/academic-years` |
| S3 | Class List | `/school/classes` |
| S4 | Create/Edit Class | `/school/classes/new` |
| S5 | Section List | `/school/classes/:classId/sections` |
| S6 | Create/Edit Section | `/school/classes/:classId/sections/new` |
| S7 | Subject List | `/school/subjects` |
| S8 | Create/Edit Subject | `/school/subjects/new` |
| S9 | Student List | `/school/students` |
| S10 | Student Detail | `/school/students/:id` |
| S11 | Add Student | `/school/students/new` |
| S12 | Edit Student | `/school/students/:id/edit` |
| S13 | Teacher List | `/school/teachers` |
| S14 | Teacher Detail | `/school/teachers/:id` |
| S15 | Add/Edit Teacher | `/school/teachers/new` |
| S16 | Attendance Overview | `/school/attendance` |
| S17 | Attendance Report | `/school/attendance/reports` |
| S18 | Parent List | `/school/parents` |
| S19 | Parent Detail | `/school/parents/:id` |
| S20 | Promotion Manager | `/school/promotions` |
| S21 | Archived Students | `/school/students/archived` |
| S22 | School Settings | `/school/settings` |
| S23 | Teacher Assignments | `/school/teacher-assignments` |

### Teacher (6 pages)

| ID | Page | Route |
|---|---|---|
| T1 | Dashboard | `/teacher/dashboard` |
| T2 | My Classes | `/teacher/classes` |
| T3 | Class Students | `/teacher/classes/:classId/sections/:sectionId/students` |
| T4 | Mark Attendance | `/teacher/attendance/mark` |
| T5 | Attendance History | `/teacher/attendance/history` |
| T6 | My Profile | `/teacher/profile` |

### Parent (4 pages)

| ID | Page | Route |
|---|---|---|
| R1 | Dashboard | `/parent/dashboard` |
| R2 | Child Profile | `/parent/children/:id` |
| R3 | Attendance Report | `/parent/children/:id/attendance` |
| R4 | My Profile | `/parent/profile` |

**Total: 43 pages**

---

## 7. Open Design Questions

> These questions affect implementation. They should be answered before building the relevant sprint.

| # | Question | Recommendation | Status |
|---|---|---|---|
| Q1 | Subjects: school-level or per-class? | School-level | **Decided: School-level** |
| Q2 | Attendance: per-day or per-period? | Per-day | **Decided: Per-day** |
| Q3 | Multi-child parent UI: switcher or combined view? | Switcher dropdown | Pending |
| Q4 | Include basic timetable in MVP? | No — mock static data | Pending |
| Q5 | Include notifications panel in MVP? | Yes — mock data only | Pending |

---

*Last Updated: 2026-06-10*
*Version: 1.0*
*Source: School_ERP_Blueprint_v1.pdf + architectural review session*
