// AttendancePage.jsx – Single page for attendance entry, view, edit, and history (MVP)

import { useAuth } from '../hooks/useAuth';
import { getStudentsBySection } from '../mocks/students';
import { getClassesBySchool } from '../mocks/classes';
import { getSectionsByClass } from '../mocks/sections';
import { getActiveAcademicYear } from '../mocks/academicYears';
import {
  getAttendance,
  addOrUpdateAttendance,
  ATTENDANCE_STATUSES,
  getAttendanceByStudent,
} from '../mocks/attendance';

import './AttendancePage.css'; // optional styling

function AttendancePage() {
  const { currentUser } = useAuth();
  const schoolId = currentUser?.schoolId;
  const userRole = currentUser?.role; // 'teacher' | 'school_admin' | others

  // ---------- UI state ----------
  const [academicYearId, setAcademicYearId] = React.useState('');
  const [selectedDate, setSelectedDate] = React.useState(() => new Date().toISOString().split('T')[0]);
  const [classId, setClassId] = React.useState('');
  const [sectionId, setSectionId] = React.useState('');
  const [students, setStudents] = React.useState([]);
  const [attendanceMap, setAttendanceMap] = React.useState({}); // studentId => status
  const [existingRecordId, setExistingRecordId] = React.useState(null);
  const [showHistoryFor, setShowHistoryFor] = React.useState(null); // studentId

  // ---------- Load dropdown options ----------
  const classes = React.useMemo(() => getClassesBySchool(schoolId), [schoolId]);
  const sections = React.useMemo(() => (classId ? getSectionsByClass(classId) : []), [classId]);

  // Load active academic year on mount
  React.useEffect(() => {
    const ay = getActiveAcademicYear(schoolId);
    if (ay) setAcademicYearId(ay.id);
  }, [schoolId]);

  // Load students when section changes
  React.useEffect(() => {
    if (sectionId) {
      const secs = getStudentsBySection(sectionId);
      setStudents(secs);
      // Initialise attendance map with "present" default
      const initMap = {};
      secs.forEach((s) => (initMap[s.id] = 'present'));
      setAttendanceMap(initMap);
    } else {
      setStudents([]);
      setAttendanceMap({});
    }
  }, [sectionId]);

  // Load existing attendance record when key changes
  React.useEffect(() => {
    if (academicYearId && selectedDate && classId && sectionId) {
      const rec = getAttendance({ academicYearId, date: selectedDate, classId, sectionId });
      if (rec) {
        setExistingRecordId(rec.id);
        // Populate map from stored records
        const map = {};
        rec.records.forEach((r) => (map[r.studentId] = r.status));
        setAttendanceMap((prev) => ({ ...prev, ...map }));
      } else {
        setExistingRecordId(null);
      }
    }
  }, [academicYearId, selectedDate, classId, sectionId]);

  // ---------- Handlers ----------
  const handleStatusChange = (studentId, status) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSave = () => {
    const records = students.map((s) => ({
      studentId: s.id,
      status: attendanceMap[s.id] || 'present',
    }));
    const payload = {
      id: existingRecordId,
      schoolId,
      academicYearId,
      date: selectedDate,
      classId,
      sectionId,
      teacherId: currentUser.id,
      records,
    };
    addOrUpdateAttendance(payload);
    alert('Attendance saved');
  };

  const canEdit = userRole === 'teacher' || userRole === 'school_admin';

  // ---------- Render ----------
  return (
    <div className="dashboard-page">
      <header className="dashboard-hero">
        <p className="eyebrow">Attendance</p>
        <h1>Daily Attendance</h1>
        <p>Record or edit attendance for a class/section.</p>
      </header>

      <section className="card attendance-filters">
        <h2>Filters</h2>
        <div className="grid">
          <label>
            Academic Year
            <select value={academicYearId} onChange={(e) => setAcademicYearId(e.target.value)} disabled={!canEdit}>
              {/* Assuming only one active year for simplicity */}
              <option value="">Select year</option>
              {academicYearId && <option value={academicYearId}>Current Year</option>}
            </select>
          </label>
          <label>
            Date
            <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} max={new Date().toISOString().split('T')[0]} disabled={!canEdit} />
          </label>
          <label>
            Class
            <select value={classId} onChange={(e) => { setClassId(e.target.value); setSectionId(''); }} disabled={!canEdit}>
              <option value="">Select class</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Section
            <select value={sectionId} onChange={(e) => setSectionId(e.target.value)} disabled={!canEdit}>
              <option value="">Select section</option>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {students.length > 0 && (
        <section className="card attendance-table">
          <h2>Student Attendance</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>History</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.firstName} {s.lastName}</td>
                  <td>
                    {ATTENDANCE_STATUSES.map((st) => (
                      <label key={st} style={{ marginRight: '8px' }}>
                        <input
                          type="radio"
                          name={`status-${s.id}`}
                          value={st}
                          checked={attendanceMap[s.id] === st}
                          onChange={() => handleStatusChange(s.id, st)}
                          disabled={!canEdit}
                        />
                        {st}
                      </label>
                    ))}
                  </td>
                  <td>
                    <button onClick={() => setShowHistoryFor(s.id)} className="btn btn-sm">
                      History
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {canEdit && (
            <button onClick={handleSave} className="btn btn-primary mt-2">
              {existingRecordId ? 'Update Attendance' : 'Save Attendance'}
            </button>
          )}
        </section>
      )}

      {/* History Modal */}
      {showHistoryFor && (
        <dialog open className="modal">
          <h3>Attendance History</h3>
          <ul>
            {getAttendanceByStudent(showHistoryFor).map((h) => (
              <li key={h.date}>
                {h.date}: {h.status}
                {h.remarks && ` – ${h.remarks}`}
              </li>
            ))}
          </ul>
          <button onClick={() => setShowHistoryFor(null)} className="btn btn-secondary">
            Close
          </button>
        </dialog>
      )}
    </div>
  );
}

export default AttendancePage;
