// Mock users for all 4 roles
// Source of truth: blueprint.md → Section 3.2 (User Entity)

export const mockUsers = {
  platform_owner: {
    id: 'usr-001',
    name: 'Rajesh Kumar',
    email: 'owner@demo.com',
    phone: '9876543209',
    role: 'platform_owner',
    password: 'password123',
    schoolId: null,
    status: 'active',
    avatarUrl: null,
    createdAt: '2025-01-01',
  },
  school_admin: {
    id: 'usr-002',
    name: 'Priya Sharma',
    email: 'admin@demo.com',
    phone: '9876543211',
    role: 'school_admin',
    password: 'password123',
    schoolId: 'sch-001',
    status: 'active',
    avatarUrl: null,
    createdAt: '2025-03-15',
  },
  teacher: {
    id: 'usr-003',
    name: 'Ravi Verma',
    email: 'teacher@demo.com',
    phone: '9876543212',
    role: 'teacher',
    password: 'password123',
    schoolId: 'sch-001',
    status: 'active',
    avatarUrl: null,
    createdAt: '2025-04-01',
  },
  parent: {
    id: 'usr-004',
    name: 'Anita Gupta',
    email: null,
    phone: '9876543210',
    role: 'parent',
    password: 'password123',
    schoolId: 'sch-001',
    status: 'active',
    avatarUrl: null,
    createdAt: '2025-06-01',
  },
};

// Helper to get user by role
export const getUserByRole = (role) => mockUsers[role] || null;

// All users as array
export const allUsers = Object.values(mockUsers);

export const addUser = (user) => {
  const newUser = {
    ...user,
    id: user.id || `usr-${String(Object.keys(mockUsers).length + 1).padStart(3, '0')}`,
    createdAt: user.createdAt || new Date().toISOString().split('T')[0],
  };
  mockUsers[newUser.id] = newUser;
  allUsers.push(newUser);
  return newUser;
};
