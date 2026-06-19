import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import Login from './pages/Login'
import DashboardShell from './pages/DashboardShell'
import DashboardHome from './pages/DashboardHome'
import ClassesPage from './pages/ClassesPage'
import StudentsPage from './pages/StudentsPage'
import AttendancePage from './pages/AttendancePage'
import SettingsPage from './pages/SettingsPage'
import ProtectedRoute from './components/ProtectedRoute'

import SchoolsListPage from './pages/SchoolsListPage'
import SchoolDetailPage from './pages/SchoolDetailPage'
import SchoolFormPage from './pages/SchoolFormPage'

import AcademicYearsPage from './pages/AcademicYearsPage'
import ClassFormPage from './pages/ClassFormPage'
import SectionFormPage from './pages/SectionFormPage'
import SubjectsPage from './pages/SubjectsPage'
import SubjectFormPage from './pages/SubjectFormPage'

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardShell />}>
            <Route index element={<DashboardHome />} />
            <Route path="schools" element={<SchoolsListPage />} />
            <Route path="schools/new" element={<SchoolFormPage />} />
            <Route path="schools/:id" element={<SchoolDetailPage />} />
            <Route path="schools/:id/edit" element={<SchoolFormPage />} />
            <Route path="academic-years" element={<AcademicYearsPage />} />
            <Route path="classes" element={<ClassesPage />} />
            <Route path="classes/new" element={<ClassFormPage />} />
            <Route path="classes/:classId/edit" element={<ClassFormPage />} />
            <Route path="classes/:classId/sections/new" element={<SectionFormPage />} />
            <Route path="classes/:classId/sections/:sectionId/edit" element={<SectionFormPage />} />
            <Route path="subjects" element={<SubjectsPage />} />
            <Route path="subjects/new" element={<SubjectFormPage />} />
            <Route path="subjects/:id/edit" element={<SubjectFormPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
