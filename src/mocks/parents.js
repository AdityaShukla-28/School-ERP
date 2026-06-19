// Mock parents
// Source of truth: blueprint.md → Section 3.8
// Rule: Parents auto-created on student enrollment. Many-to-many with students.

export const mockParents = [
  { id: 'par-001', userId: 'usr-004', schoolId: 'sch-001', name: 'Anita Gupta', phone: '9876543210', email: 'anita@gmail.com', relation: 'mother', studentIds: ['stu-001', 'stu-007'] },
  { id: 'par-002', userId: 'usr-011', schoolId: 'sch-001', name: 'Suresh Gupta', phone: '9876543220', email: null, relation: 'father', studentIds: ['stu-002'] },
  { id: 'par-003', userId: 'usr-012', schoolId: 'sch-001', name: 'Harpreet Singh', phone: '9876543221', email: 'harpreet@gmail.com', relation: 'father', studentIds: ['stu-003'] },
  { id: 'par-004', userId: 'usr-013', schoolId: 'sch-001', name: 'Deepika Verma', phone: '9876543222', email: null, relation: 'mother', studentIds: ['stu-004'] },
  { id: 'par-005', userId: 'usr-014', schoolId: 'sch-001', name: 'Ramesh Patel', phone: '9876543223', email: 'ramesh.patel@gmail.com', relation: 'father', studentIds: ['stu-005'] },
  { id: 'par-006', userId: 'usr-015', schoolId: 'sch-001', name: 'Lakshmi Reddy', phone: '9876543224', email: null, relation: 'mother', studentIds: ['stu-006'] },
  { id: 'par-007', userId: 'usr-016', schoolId: 'sch-001', name: 'Gopinath Nair', phone: '9876543225', email: 'gopi.nair@gmail.com', relation: 'father', studentIds: ['stu-008'] },
  { id: 'par-008', userId: 'usr-017', schoolId: 'sch-001', name: 'Sanjay Joshi', phone: '9876543226', email: null, relation: 'father', studentIds: ['stu-009'] },
];

export const getParentsBySchool = (schoolId) =>
  mockParents.filter((p) => p.schoolId === schoolId);

export const getParentsByStudent = (studentId) =>
  mockParents.filter((p) => p.studentIds.includes(studentId));
