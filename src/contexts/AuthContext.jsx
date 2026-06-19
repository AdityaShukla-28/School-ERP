/* eslint-disable react-refresh/only-export-components */
import { createContext, useReducer, useCallback } from 'react';
import { mockUsers } from '../mocks/users';

// Default dashboards per role (from architecture.md)
export const DEFAULT_DASHBOARDS = {
  platform_owner: '/platform/dashboard',
  school_admin: '/school/dashboard',
  teacher: '/teacher/dashboard',
  parent: '/parent/dashboard',
};

// Auth state shape
const initialState = {
  currentUser: null,
  isAuthenticated: false,
};

// Action types
const AUTH_ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  SWITCH_ROLE: 'SWITCH_ROLE',
};

// Reducer
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN:
      return {
        currentUser: action.payload,
        isAuthenticated: true,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        currentUser: null,
        isAuthenticated: false,
      };
    case AUTH_ACTIONS.SWITCH_ROLE:
      return {
        currentUser: action.payload,
        isAuthenticated: true,
      };
    default:
      return state;
  }
}

// Create context
export const AuthContext = createContext(null);

// Provider component
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = useCallback((identifier, password, type) => {
    const user = Object.values(mockUsers).find(
      (u) =>
        (u.email === identifier || u.phone === identifier) &&
        u.password === password
    );
    if (user) {
      const isParentRole = user.role === 'parent';
      const isStaffTab = type === 'staff';
      
      if (isStaffTab && isParentRole) {
        return { success: false, message: 'Parent credentials cannot be used for staff login.' };
      }
      if (!isStaffTab && !isParentRole) {
        return { success: false, message: 'Staff credentials cannot be used for parent login.' };
      }

      dispatch({ type: AUTH_ACTIONS.LOGIN, payload: user });
      return { success: true };
    }
    return { success: false, message: 'Invalid email/phone or password' };
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  }, []);

  const switchRole = useCallback((role) => {
    const user = mockUsers[role];
    if (user) {
      dispatch({ type: AUTH_ACTIONS.SWITCH_ROLE, payload: user });
    }
  }, []);

  const value = {
    currentUser: state.currentUser,
    isAuthenticated: state.isAuthenticated,
    login,
    logout,
    switchRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
