// Mock classes
// Source of truth: blueprint.md → Section 3.4

export const mockClasses = [
  { id: 'cls-001', schoolId: 'sch-001', name: 'Nursery', displayOrder: 1, academicYearId: 'ay-001' },
  { id: 'cls-002', schoolId: 'sch-001', name: 'KG', displayOrder: 2, academicYearId: 'ay-001' },
  { id: 'cls-003', schoolId: 'sch-001', name: 'Class 1', displayOrder: 3, academicYearId: 'ay-001' },
  { id: 'cls-004', schoolId: 'sch-001', name: 'Class 2', displayOrder: 4, academicYearId: 'ay-001' },
  { id: 'cls-005', schoolId: 'sch-001', name: 'Class 3', displayOrder: 5, academicYearId: 'ay-001' },
  { id: 'cls-006', schoolId: 'sch-001', name: 'Class 4', displayOrder: 6, academicYearId: 'ay-001' },
  { id: 'cls-007', schoolId: 'sch-001', name: 'Class 5', displayOrder: 7, academicYearId: 'ay-001' },
  { id: 'cls-008', schoolId: 'sch-001', name: 'Class 6', displayOrder: 8, academicYearId: 'ay-001' },
  { id: 'cls-009', schoolId: 'sch-001', name: 'Class 7', displayOrder: 9, academicYearId: 'ay-001' },
  { id: 'cls-010', schoolId: 'sch-001', name: 'Class 8', displayOrder: 10, academicYearId: 'ay-001' },
];

export const getClassesBySchool = (schoolId) =>
  mockClasses.filter((c) => c.schoolId === schoolId).sort((a, b) => a.displayOrder - b.displayOrder);

export const getClassById = (id) =>
  mockClasses.find((c) => c.id === id) || null;

export const addClass = (klass) => {
  const newClass = {
    ...klass,
    id: klass.id || `cls-${String(mockClasses.length + 1).padStart(3, '0')}`,
    displayOrder: Number(klass.displayOrder) || mockClasses.length + 1,
  };
  mockClasses.push(newClass);
  return newClass;
};

export const updateClass = (id, updatedFields) => {
  const index = mockClasses.findIndex((c) => c.id === id);
  if (index !== -1) {
    mockClasses[index] = {
      ...mockClasses[index],
      ...updatedFields,
      displayOrder: Number(updatedFields.displayOrder) || mockClasses[index].displayOrder,
    };
    return mockClasses[index];
  }
  return null;
};
