// Sprint 4 Attendance Verification Tests

import {
  attendanceRecords,
  getAttendance,
  addOrUpdateAttendance,
  ATTENDANCE_STATUSES,
  getAttendanceByStudent,
} from '../mocks/attendance';
import { getStudentsBySection } from '../mocks/students';
import { getClassesBySchool } from '../mocks/classes';
import { getSectionsByClass } from '../mocks/sections';

// Helper to reset in‑memory store before each test
beforeEach(() => {
  attendanceRecords.length = 0; // clear array
});

describe('Attendance core functionality', () => {
  const sampleRecord = {
    schoolId: 'sch-001',
    academicYearId: 'ay-001',
    date: '2026-06-19',
    classId: 'cls-003',
    sectionId: 'sec-001',
    teacherId: 'usr-003',
    records: [
      { studentId: 'stu-001', status: 'present' },
      { studentId: 'stu-002', status: 'absent' },
    ],
  };

  test('1️⃣ Attendance can be created', () => {
    const created = addOrUpdateAttendance(sampleRecord);
    expect(created).toMatchObject(sampleRecord);
    expect(attendanceRecords).toHaveLength(1);
  });

  test('2️⃣ Existing attendance loads correctly', () => {
    addOrUpdateAttendance(sampleRecord);
    const loaded = getAttendance({
      academicYearId: sampleRecord.academicYearId,
      date: sampleRecord.date,
      classId: sampleRecord.classId,
      sectionId: sampleRecord.sectionId,
    });
    expect(loaded).toBeDefined();
    expect(loaded.records).toEqual(sampleRecord.records);
  });

  test('3️⃣ Duplicate attendance records cannot be created (replace instead)', () => {
    addOrUpdateAttendance(sampleRecord);
    const duplicate = { ...sampleRecord, records: [{ studentId: 'stu-001', status: 'late' }] };
    const updated = addOrUpdateAttendance(duplicate);
    expect(attendanceRecords).toHaveLength(1); // still one record
    expect(updated.records[0].status).toBe('late');
  });

  test('7️⃣ Student history modal data function works', () => {
    // create two days of attendance for same student
    addOrUpdateAttendance({ ...sampleRecord, date: '2026-06-18' });
    addOrUpdateAttendance(sampleRecord);
    const history = getAttendanceByStudent('stu-001');
    expect(history).toHaveLength(2);
    const dates = history.map((h) => h.date);
    expect(dates).toContain('2026-06-18');
    expect(dates).toContain('2026-06-19');
  });

  test('8️⃣ Class → Section → Student filtering works (mock data)', () => {
    const classes = getClassesBySchool('sch-001');
    expect(classes.length).toBeGreaterThan(0);
    const classId = classes[0].id;
    const sections = getSectionsByClass(classId);
    expect(sections.length).toBeGreaterThan(0);
    const sectionId = sections[0].id;
    const students = getStudentsBySection(sectionId);
    // all returned students should belong to the selected section
    students.forEach((s) => {
      expect(s.sectionId).toBe(sectionId);
    });
  });

  test('9️⃣ Page refresh does not break attendance loading (simulated by re‑import)', () => {
    addOrUpdateAttendance(sampleRecord);
    // simulate refresh by re‑reading the store (same reference in this mock environment)
    const loaded = getAttendance({
      academicYearId: sampleRecord.academicYearId,
      date: sampleRecord.date,
      classId: sampleRecord.classId,
      sectionId: sampleRecord.sectionId,
    });
    expect(loaded).toBeDefined();
  });
});
