// Mock attendance data and helper functions for the MVP Attendance module

// In‑memory store – will be lost on page refresh (acceptable for mock environment)
export const attendanceRecords = [];

/**
 * Find a single attendance record matching the supplied key.
 * Returns the record object or null if none exists.
 */
export const getAttendance = ({ academicYearId, date, classId, sectionId }) => {
  return (
    attendanceRecords.find(
      (rec) =>
        rec.academicYearId === academicYearId &&
        rec.date === date &&
        rec.classId === classId &&
        rec.sectionId === sectionId
    ) || null
  );
};

/**
 * Insert a new record or replace an existing one with the same key.
 * Returns the stored record.
 */
export const addOrUpdateAttendance = (record) => {
  const existing = getAttendance({
    academicYearId: record.academicYearId,
    date: record.date,
    classId: record.classId,
    sectionId: record.sectionId,
  });

  if (existing) {
    const index = attendanceRecords.findIndex((r) => r.id === existing.id);
    attendanceRecords[index] = { ...record, updatedAt: new Date().toISOString() };
    return attendanceRecords[index];
  }

  const newRec = {
    ...record,
    id: record.id || `att-${String(attendanceRecords.length + 1).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  attendanceRecords.push(newRec);
  return newRec;
};

/**
 * Retrieve all attendance entries for a given student (optionally within a date range).
 * Returns an array sorted by date descending.
 */
export const getAttendanceByStudent = (studentId, { startDate, endDate } = {}) => {
  return attendanceRecords
    .filter((rec) =>
      rec.records?.some((r) => r.studentId === studentId) &&
      (!startDate || rec.date >= startDate) &&
      (!endDate || rec.date <= endDate)
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((rec) => {
      const stuRec = rec.records?.find((r) => r.studentId === studentId);
      return {
        date: rec.date,
        status: stuRec ? stuRec.status : 'unknown',
        remarks: stuRec ? stuRec.remarks : '',
      };
    });
};

/** Simple enum for status options – used by the UI */
export const ATTENDANCE_STATUSES = ['present', 'absent', 'late', 'excused'];
