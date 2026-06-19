// Mock sections
// Source of truth: blueprint.md → Section 3.5

export const mockSections = [
  { id: 'sec-001', classId: 'cls-003', schoolId: 'sch-001', name: 'A', maxCapacity: 40, academicYearId: 'ay-001', studentCount: 35 },
  { id: 'sec-002', classId: 'cls-003', schoolId: 'sch-001', name: 'B', maxCapacity: 40, academicYearId: 'ay-001', studentCount: 32 },
  { id: 'sec-003', classId: 'cls-005', schoolId: 'sch-001', name: 'A', maxCapacity: 40, academicYearId: 'ay-001', studentCount: 38 },
  { id: 'sec-004', classId: 'cls-005', schoolId: 'sch-001', name: 'B', maxCapacity: 40, academicYearId: 'ay-001', studentCount: 30 },
  { id: 'sec-005', classId: 'cls-007', schoolId: 'sch-001', name: 'A', maxCapacity: 35, academicYearId: 'ay-001', studentCount: 33 },
  { id: 'sec-006', classId: 'cls-008', schoolId: 'sch-001', name: 'A', maxCapacity: 35, academicYearId: 'ay-001', studentCount: 28 },
  { id: 'sec-007', classId: 'cls-008', schoolId: 'sch-001', name: 'B', maxCapacity: 35, academicYearId: 'ay-001', studentCount: 26 },
  { id: 'sec-008', classId: 'cls-010', schoolId: 'sch-001', name: 'A', maxCapacity: 35, academicYearId: 'ay-001', studentCount: 31 },
  { id: 'sec-009', classId: 'cls-001', schoolId: 'sch-001', name: 'A', maxCapacity: 40, academicYearId: 'ay-001', studentCount: 30 },
];

export const getSectionsByClass = (classId) =>
  mockSections.filter((s) => s.classId === classId);

export const getSectionById = (id) =>
  mockSections.find((s) => s.id === id) || null;

export const addSection = (section) => {
  const newSection = {
    ...section,
    id: section.id || `sec-${String(mockSections.length + 1).padStart(3, '0')}`,
    maxCapacity: Number(section.maxCapacity) || 40,
    studentCount: Number(section.studentCount) || 0,
  };
  mockSections.push(newSection);
  return newSection;
};

export const updateSection = (id, updatedFields) => {
  const index = mockSections.findIndex((s) => s.id === id);
  if (index !== -1) {
    mockSections[index] = {
      ...mockSections[index],
      ...updatedFields,
      maxCapacity: Number(updatedFields.maxCapacity) || mockSections[index].maxCapacity,
      studentCount: Number(updatedFields.studentCount) || mockSections[index].studentCount,
    };
    return mockSections[index];
  }
  return null;
};
