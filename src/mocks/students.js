// Mock students
// Source of truth: blueprint.md → Section 3.7
// Rule: Students are archived, never deleted.

export const mockStudents = [
  { id: 'stu-001', schoolId: 'sch-001', firstName: 'Aarav', lastName: 'Sharma', dateOfBirth: '2015-05-12', gender: 'male', rollNumber: '101', classId: 'cls-007', sectionId: 'sec-005', academicYearId: 'ay-001', status: 'active', admissionDate: '2020-04-01', parentIds: ['par-001'], bloodGroup: 'B+', address: '23, Green Park, New Delhi' },
  { id: 'stu-002', schoolId: 'sch-001', firstName: 'Ananya', lastName: 'Gupta', dateOfBirth: '2015-08-22', gender: 'female', rollNumber: '102', classId: 'cls-007', sectionId: 'sec-005', academicYearId: 'ay-001', status: 'active', admissionDate: '2020-04-01', parentIds: ['par-002'], bloodGroup: 'A+', address: '45, Lajpat Nagar, New Delhi' },
  { id: 'stu-003', schoolId: 'sch-001', firstName: 'Vihaan', lastName: 'Singh', dateOfBirth: '2015-01-30', gender: 'male', rollNumber: '103', classId: 'cls-007', sectionId: 'sec-005', academicYearId: 'ay-001', status: 'active', admissionDate: '2021-04-01', parentIds: ['par-003'], bloodGroup: 'O+', address: '12, Rajouri Garden, New Delhi' },
  { id: 'stu-004', schoolId: 'sch-001', firstName: 'Ishita', lastName: 'Verma', dateOfBirth: '2016-11-15', gender: 'female', rollNumber: '104', classId: 'cls-005', sectionId: 'sec-003', academicYearId: 'ay-001', status: 'active', admissionDate: '2021-04-01', parentIds: ['par-004'], bloodGroup: 'AB+', address: '67, Defence Colony, New Delhi' },
  { id: 'stu-005', schoolId: 'sch-001', firstName: 'Arjun', lastName: 'Patel', dateOfBirth: '2014-03-08', gender: 'male', rollNumber: '201', classId: 'cls-008', sectionId: 'sec-006', academicYearId: 'ay-001', status: 'active', admissionDate: '2019-04-01', parentIds: ['par-005'], bloodGroup: 'B-', address: '89, Vasant Kunj, New Delhi' },
  { id: 'stu-006', schoolId: 'sch-001', firstName: 'Kavya', lastName: 'Reddy', dateOfBirth: '2016-07-20', gender: 'female', rollNumber: '105', classId: 'cls-005', sectionId: 'sec-004', academicYearId: 'ay-001', status: 'active', admissionDate: '2022-04-01', parentIds: ['par-006'], bloodGroup: 'A-', address: '34, Saket, New Delhi' },
  { id: 'stu-007', schoolId: 'sch-001', firstName: 'Rohan', lastName: 'Sharma', dateOfBirth: '2017-09-03', gender: 'male', rollNumber: '301', classId: 'cls-003', sectionId: 'sec-001', academicYearId: 'ay-001', status: 'active', admissionDate: '2023-04-01', parentIds: ['par-001'], bloodGroup: 'B+', address: '23, Green Park, New Delhi' },
  { id: 'stu-008', schoolId: 'sch-001', firstName: 'Diya', lastName: 'Nair', dateOfBirth: '2013-12-25', gender: 'female', rollNumber: '801', classId: 'cls-010', sectionId: 'sec-008', academicYearId: 'ay-001', status: 'active', admissionDate: '2019-04-01', parentIds: ['par-007'], bloodGroup: 'O-', address: '56, Dwarka, New Delhi' },
  // Archived student
  { id: 'stu-009', schoolId: 'sch-001', firstName: 'Aditya', lastName: 'Joshi', dateOfBirth: '2013-06-14', gender: 'male', rollNumber: '802', classId: 'cls-010', sectionId: 'sec-008', academicYearId: 'ay-001', status: 'archived', admissionDate: '2018-04-01', parentIds: ['par-008'], bloodGroup: 'A+', address: '78, Janakpuri, New Delhi' },
];

export const getStudentsBySchool = (schoolId) =>
  mockStudents.filter((s) => s.schoolId === schoolId && s.status === 'active');

export const getArchivedStudents = (schoolId) =>
  mockStudents.filter((s) => s.schoolId === schoolId && s.status === 'archived');

export const getStudentsBySection = (sectionId) =>
  mockStudents.filter((s) => s.sectionId === sectionId && s.status === 'active');
