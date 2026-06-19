// Mock academic years
// Source of truth: blueprint.md → Section 3.3
// Rule: Only one academic year can be 'active' per school at any time.

export const mockAcademicYears = [
  {
    id: 'ay-001',
    schoolId: 'sch-001',
    name: '2025-26',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    status: 'active',
  },
  {
    id: 'ay-002',
    schoolId: 'sch-001',
    name: '2024-25',
    startDate: '2024-04-01',
    endDate: '2025-03-31',
    status: 'completed',
  },
];

export const getActiveAcademicYear = (schoolId) =>
  mockAcademicYears.find((ay) => ay.schoolId === schoolId && ay.status === 'active') || null;

export const getAcademicYearsBySchool = (schoolId) =>
  mockAcademicYears.filter((ay) => ay.schoolId === schoolId);

export const addAcademicYear = (year) => {
  const newYear = {
    ...year,
    id: year.id || `ay-${String(mockAcademicYears.length + 1).padStart(3, '0')}`,
  };
  mockAcademicYears.push(newYear);
  return newYear;
};

export const activateAcademicYear = (id, schoolId) => {
  mockAcademicYears.forEach((ay) => {
    if (ay.schoolId === schoolId) {
      if (ay.id === id) {
        ay.status = 'active';
      } else if (ay.status === 'active') {
        ay.status = 'completed'; // Deactivate previous active year
      }
    }
  });
  return mockAcademicYears.find((ay) => ay.id === id) || null;
};
