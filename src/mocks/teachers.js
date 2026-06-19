// Mock teachers
// Source of truth: blueprint.md → Section 3.9, 3.10

export const mockTeachers = [
  { id: 'tch-001', userId: 'usr-003', schoolId: 'sch-001', name: 'Ravi Verma', email: 'ravi@delhipublic.edu', phone: '9876543212', employeeId: 'EMP001', qualification: 'M.Sc. Mathematics', joinDate: '2020-06-15', status: 'active' },
  { id: 'tch-002', userId: 'usr-008', schoolId: 'sch-001', name: 'Sunita Devi', email: 'sunita@delhipublic.edu', phone: '9876543214', employeeId: 'EMP002', qualification: 'M.A. English', joinDate: '2019-04-01', status: 'active' },
  { id: 'tch-003', userId: 'usr-009', schoolId: 'sch-001', name: 'Amit Saxena', email: 'amit@delhipublic.edu', phone: '9876543215', employeeId: 'EMP003', qualification: 'M.Sc. Physics', joinDate: '2021-07-01', status: 'active' },
  { id: 'tch-004', userId: 'usr-010', schoolId: 'sch-001', name: 'Neha Kapoor', email: 'neha@delhipublic.edu', phone: '9876543216', employeeId: 'EMP004', qualification: 'B.Ed, M.A. Hindi', joinDate: '2018-04-01', status: 'active' },
];

// Teacher assignments (which teacher teaches what where)
export const mockTeacherAssignments = [
  { id: 'ta-001', teacherId: 'tch-001', classId: 'cls-007', sectionId: 'sec-005', subjectId: 'sub-001', academicYearId: 'ay-001', schoolId: 'sch-001' },
  { id: 'ta-002', teacherId: 'tch-001', classId: 'cls-008', sectionId: 'sec-006', subjectId: 'sub-001', academicYearId: 'ay-001', schoolId: 'sch-001' },
  { id: 'ta-003', teacherId: 'tch-002', classId: 'cls-007', sectionId: 'sec-005', subjectId: 'sub-002', academicYearId: 'ay-001', schoolId: 'sch-001' },
  { id: 'ta-004', teacherId: 'tch-002', classId: 'cls-005', sectionId: 'sec-003', subjectId: 'sub-002', academicYearId: 'ay-001', schoolId: 'sch-001' },
  { id: 'ta-005', teacherId: 'tch-003', classId: 'cls-008', sectionId: 'sec-006', subjectId: 'sub-004', academicYearId: 'ay-001', schoolId: 'sch-001' },
  { id: 'ta-006', teacherId: 'tch-004', classId: 'cls-005', sectionId: 'sec-003', subjectId: 'sub-003', academicYearId: 'ay-001', schoolId: 'sch-001' },
  { id: 'ta-007', teacherId: 'tch-004', classId: 'cls-003', sectionId: 'sec-001', subjectId: 'sub-003', academicYearId: 'ay-001', schoolId: 'sch-001' },
];

export const getTeachersBySchool = (schoolId) =>
  mockTeachers.filter((t) => t.schoolId === schoolId && t.status === 'active');

export const getAssignmentsByTeacher = (teacherId) =>
  mockTeacherAssignments.filter((a) => a.teacherId === teacherId);
