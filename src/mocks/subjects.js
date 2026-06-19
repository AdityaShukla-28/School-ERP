// Mock subjects
// Source of truth: blueprint.md → Section 3.6
// Decision D009: Subjects defined at school level, not per class.

export const mockSubjects = [
  { id: 'sub-001', schoolId: 'sch-001', name: 'Mathematics', code: 'MATH' },
  { id: 'sub-002', schoolId: 'sch-001', name: 'English', code: 'ENG' },
  { id: 'sub-003', schoolId: 'sch-001', name: 'Hindi', code: 'HIN' },
  { id: 'sub-004', schoolId: 'sch-001', name: 'Science', code: 'SCI' },
  { id: 'sub-005', schoolId: 'sch-001', name: 'Social Studies', code: 'SST' },
  { id: 'sub-006', schoolId: 'sch-001', name: 'Computer Science', code: 'CS' },
  { id: 'sub-007', schoolId: 'sch-001', name: 'Physical Education', code: 'PE' },
  { id: 'sub-008', schoolId: 'sch-001', name: 'Art & Craft', code: 'ART' },
];

export const getSubjectsBySchool = (schoolId) =>
  mockSubjects.filter((s) => s.schoolId === schoolId);

export const getSubjectById = (id) =>
  mockSubjects.find((s) => s.id === id) || null;

export const addSubject = (subject) => {
  const newSubject = {
    ...subject,
    id: subject.id || `sub-${String(mockSubjects.length + 1).padStart(3, '0')}`,
  };
  mockSubjects.push(newSubject);
  return newSubject;
};

export const updateSubject = (id, updatedFields) => {
  const index = mockSubjects.findIndex((s) => s.id === id);
  if (index !== -1) {
    mockSubjects[index] = {
      ...mockSubjects[index],
      ...updatedFields,
    };
    return mockSubjects[index];
  }
  return null;
};
