# School ERP — Future Features

> Features in this document are **intentionally postponed**. They are not forgotten — they are deferred.
> Each feature includes rationale for postponement and potential implementation notes.
> This file serves as the product backlog for Phase 2+.

---

## Priority: High (Phase 2 — After Backend)

### F001 — Fee Management

**Description**: Track student fees — fee structure per class, payment recording, due dates, receipts, outstanding balance reports.
**Why Postponed**: Requires payment gateway integration, financial data models, and potentially regulatory compliance. Too complex for MVP.
**Dependencies**: Student Management, Academic Year
**Notes**:
- Fee structure varies by class (higher classes pay more)
- Need installment support (quarterly, monthly)
- Receipt generation (PDF)
- Integration with Razorpay/Paytm for online payments
- Late fee calculation rules

### F002 — Exam & Grade Management

**Description**: Create exams, define grading schemes, enter marks, generate report cards.
**Why Postponed**: Grading systems vary wildly between schools (marks vs grades vs GPA). Requires deep customization that doesn't belong in an MVP.
**Dependencies**: Student Management, Subject Management, Class/Section
**Notes**:
- Multiple exam types (unit test, mid-term, final)
- Custom grading schemes (A/B/C/D, percentage, CGPA)
- Subject-wise marks entry
- Auto-calculate totals, ranks, percentages
- Report card PDF generation
- Co-scholastic assessment (sports, arts, behavior)

### F003 — Notifications System

**Description**: In-app and push notifications for attendance alerts, fee reminders, announcements.
**Why Postponed**: Requires push notification infrastructure (FCM), SMS gateway, and notification preference management.
**Dependencies**: All modules (each module generates notifications)
**Notes**:
- Channels: In-app, SMS, WhatsApp, Push
- Types: Attendance alert (auto when child absent), Fee reminder, Announcement, System alerts
- Preference management (parents can choose channels)
- Admin can send bulk announcements

### F004 — Student Login

**Description**: Allow students to log in and view their own attendance, grades, and schedule.
**Why Postponed**: Small K-12 schools rarely need student portals. Parents handle all interactions. Student login doubles the auth surface without proportional MVP value.
**Dependencies**: Authentication, Student Management
**Notes**:
- Age-appropriate UI
- Limited permissions (read-only on own data)
- Separate from parent portal
- Consider: students below Class 6 probably don't need login

---

## Priority: Medium (Phase 3)

### F005 — Timetable & Schedule Management

**Description**: Create class timetables, assign periods to teachers, handle substitutions.
**Why Postponed**: Timetable generation is algorithmically complex (constraint satisfaction). Substitution management is a product on its own.
**Dependencies**: Teacher Management, Subject Management, Class/Section
**Notes**:
- Weekly timetable grid per section
- Automatic conflict detection (teacher double-booked)
- Substitution management (when teacher is absent)
- Period-wise attendance (depends on timetable)
- Bell schedule configuration

### F006 — Parent Messaging / Communication

**Description**: School-to-parent messaging system — announcements, individual messages, group messages by class/section.
**Why Postponed**: Messaging systems require real-time infrastructure (WebSockets), message storage, and moderation tools.
**Dependencies**: Parent Management, Class/Section
**Notes**:
- Admin/Teacher → Parent (one-way or two-way?)
- Group messages (all parents of Class 5A)
- Broadcast announcements
- Read receipts
- File/image attachments
- Consider: WhatsApp Business API integration instead of building in-app

### F007 — Document Management

**Description**: Upload and manage school documents — transfer certificates, report cards, ID cards.
**Why Postponed**: File upload/storage requires cloud storage (S3), content type validation, and virus scanning.
**Dependencies**: Student Management
**Notes**:
- Student documents (birth certificate, transfer certificate, Aadhaar)
- Generated documents (ID card, report card, bonafide certificate)
- Template management for document generation
- Bulk download/print

### F008 — Staff Management (Non-Teaching)

**Description**: Manage non-teaching staff — office staff, accountants, security, maintenance.
**Why Postponed**: Non-teaching staff have different workflows than teachers. Adding this to MVP would dilute focus.
**Dependencies**: Authentication, Role system
**Notes**:
- Separate role: 'staff'
- Attendance tracking for staff
- Basic HR info (join date, salary, designation)
- Custom permissions per staff member

---

## Priority: Low (Phase 4+)

### F009 — Analytics & Reports Dashboard

**Description**: Advanced analytics — enrollment trends, attendance patterns, teacher performance, comparative reports.
**Why Postponed**: Requires data warehouse or aggregation pipelines. MVP reports are simple filter-and-list views.
**Dependencies**: All modules (needs historical data)
**Notes**:
- Enrollment trends (month over month, year over year)
- Attendance patterns (by day of week, seasonal trends)
- Class-wise performance comparisons
- Teacher workload analysis
- Export to Excel/PDF

### F010 — AI-Powered Features

**Description**: AI suggestions for class assignments, attendance anomaly detection, automated report generation.
**Why Postponed**: Requires ML infrastructure, training data, and significant R&D investment. Premature optimization.
**Dependencies**: Historical data from all modules
**Notes**:
- Attendance anomaly detection (pattern recognition for chronic absenteeism)
- Smart class assignment (balance sections by gender, performance)
- Chatbot for parent queries
- Auto-generated progress summaries

### F011 — Mobile Native App

**Description**: Dedicated mobile apps for parents and teachers (React Native or Flutter).
**Why Postponed**: The responsive web app covers mobile use cases for MVP. Native apps are a distribution/maintenance cost.
**Dependencies**: Backend APIs (must be complete and stable)
**Notes**:
- Parent app: attendance, fees, notifications (primary use case)
- Teacher app: mark attendance, view schedule
- Push notifications (needs FCM/APNS)
- Offline attendance marking (sync when online)

### F012 — Multi-Language Support (i18n)

**Description**: Support for regional languages — Hindi, Tamil, Telugu, Marathi, etc.
**Why Postponed**: i18n requires significant string extraction and translation effort. English-first is fine for initial market.
**Dependencies**: All UI components
**Notes**:
- Framework: react-intl or react-i18next
- RTL support not needed for Indian languages
- Date/number formatting per locale
- Teacher and parent interfaces are highest priority for translation

### F013 — Admission Management

**Description**: Online admission form, application tracking, admission workflow, waiting lists.
**Why Postponed**: Admission is seasonal (once a year) and each school has vastly different processes.
**Dependencies**: Student Management, Class/Section
**Notes**:
- Public-facing admission form (no login needed)
- Application status tracking
- Document upload during application
- Merit list / lottery-based selection
- Waiting list management
- Bulk admission confirmation

### F014 — Library Management

**Description**: Track books, issue/return, student borrowing history, fine calculation.
**Why Postponed**: Niche feature — not all small schools have formal libraries.
**Dependencies**: Student Management
**Notes**:
- Book catalog (ISBN, title, author, copies)
- Issue/return workflow
- Overdue tracking and fines
- Student borrowing history
- Barcode/QR integration

### F015 — Transport Management

**Description**: School bus routes, student-bus assignment, driver management, GPS tracking.
**Why Postponed**: Requires GPS hardware integration and real-time tracking infrastructure.
**Dependencies**: Student Management
**Notes**:
- Route management (stops, timings)
- Student-route assignment
- Driver/vehicle management
- GPS tracking (live map)
- Parent notification on bus arrival

---

## Feature Prioritization Matrix

| Feature | Business Value | Complexity | Priority |
|---|---|---|---|
| Fee Management | 🔴 High | 🟡 Medium | Phase 2 |
| Exam & Grades | 🔴 High | 🔴 High | Phase 2 |
| Notifications | 🔴 High | 🟡 Medium | Phase 2 |
| Student Login | 🟡 Medium | 🟢 Low | Phase 2 |
| Timetable | 🟡 Medium | 🔴 High | Phase 3 |
| Messaging | 🟡 Medium | 🟡 Medium | Phase 3 |
| Documents | 🟡 Medium | 🟡 Medium | Phase 3 |
| Staff Mgmt | 🟢 Low | 🟢 Low | Phase 3 |
| Analytics | 🟡 Medium | 🟡 Medium | Phase 4 |
| AI Features | 🟡 Medium | 🔴 High | Phase 4+ |
| Mobile App | 🔴 High | 🔴 High | Phase 4 |
| Multi-Language | 🟡 Medium | 🟡 Medium | Phase 4 |
| Admissions | 🟢 Low | 🟡 Medium | Phase 4 |
| Library | 🟢 Low | 🟢 Low | Phase 4+ |
| Transport | 🟢 Low | 🔴 High | Phase 4+ |

---

*Last Updated: 2026-06-10*
