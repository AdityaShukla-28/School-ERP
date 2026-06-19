// Mock schools data
// Source of truth: blueprint.md → Section 3.1 (School Entity)

export const mockSchools = [
  {
    id: 'sch-001',
    name: 'Delhi Public School',
    address: '14, Mathura Road, Sector 12',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '011-26789012',
    email: 'info@delhipublic.edu',
    logo: null,
    status: 'active',
    adminId: 'usr-002',
    adminName: 'Priya Sharma',
    studentCount: 320,
    teacherCount: 24,
    createdAt: '2025-03-15',
    updatedAt: '2025-06-01',
  },
  {
    id: 'sch-002',
    name: 'St. Mary Convent School',
    address: '45, Civil Lines',
    city: 'Jaipur',
    state: 'Rajasthan',
    phone: '0141-2567890',
    email: 'admin@stmaryconvent.edu',
    logo: null,
    status: 'active',
    adminId: 'usr-005',
    adminName: 'Sister Agnes',
    studentCount: 580,
    teacherCount: 38,
    createdAt: '2025-04-01',
    updatedAt: '2025-05-20',
  },
  {
    id: 'sch-003',
    name: 'Greenfield International',
    address: '78, MG Road, Koramangala',
    city: 'Bangalore',
    state: 'Karnataka',
    phone: '080-45678901',
    email: 'office@greenfield.edu',
    logo: null,
    status: 'active',
    adminId: 'usr-006',
    adminName: 'Karthik Nair',
    studentCount: 210,
    teacherCount: 16,
    createdAt: '2025-05-10',
    updatedAt: '2025-06-05',
  },
  {
    id: 'sch-004',
    name: 'Sunrise Academy',
    address: '23, Tilak Nagar',
    city: 'Pune',
    state: 'Maharashtra',
    phone: '020-34567890',
    email: 'info@sunriseacademy.edu',
    logo: null,
    status: 'inactive',
    adminId: 'usr-007',
    adminName: 'Meera Patil',
    studentCount: 0,
    teacherCount: 0,
    createdAt: '2025-06-01',
    updatedAt: '2025-06-01',
  },
];

export const getSchoolById = (id) => mockSchools.find((s) => s.id === id) || null;

export const getActiveSchools = () => mockSchools.filter((s) => s.status === 'active');

export const platformStats = {
  totalSchools: mockSchools.length,
  activeSchools: mockSchools.filter((s) => s.status === 'active').length,
  totalStudents: mockSchools.reduce((sum, s) => sum + s.studentCount, 0),
  totalTeachers: mockSchools.reduce((sum, s) => sum + s.teacherCount, 0),
};

export const addSchool = (school) => {
  const newSchool = {
    ...school,
    studentCount: school.studentCount || 0,
    teacherCount: school.teacherCount || 0,
    createdAt: school.createdAt || new Date().toISOString().split('T')[0],
    updatedAt: school.updatedAt || new Date().toISOString().split('T')[0],
  };
  mockSchools.push(newSchool);
  
  platformStats.totalSchools = mockSchools.length;
  platformStats.activeSchools = mockSchools.filter((s) => s.status === 'active').length;
  platformStats.totalStudents = mockSchools.reduce((sum, s) => sum + s.studentCount, 0);
  platformStats.totalTeachers = mockSchools.reduce((sum, s) => sum + s.teacherCount, 0);
  
  return newSchool;
};

export const updateSchool = (id, updatedFields) => {
  const index = mockSchools.findIndex((s) => s.id === id);
  if (index !== -1) {
    mockSchools[index] = {
      ...mockSchools[index],
      ...updatedFields,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    
    platformStats.totalSchools = mockSchools.length;
    platformStats.activeSchools = mockSchools.filter((s) => s.status === 'active').length;
    platformStats.totalStudents = mockSchools.reduce((sum, s) => sum + s.studentCount, 0);
    platformStats.totalTeachers = mockSchools.reduce((sum, s) => sum + s.teacherCount, 0);
    
    return mockSchools[index];
  }
  return null;
};
