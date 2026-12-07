import { useEffect, useMemo, useRef, useState } from 'react';
import DashboardStats from './components/DashboardStats';
import DeleteModal from './components/DeleteModal';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import Toast from './components/Toast';
import { isRecentlyAdded } from './utils/dateUtils';
import { loadStudents, saveStudents } from './utils/storage';
import './App.css';

function generateInternalId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `stu_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [students, setStudents] = useState(() => loadStudents());
  const [searchQuery, setSearchQuery] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const formColumnRef = useRef(null);

  // Persist changes to localStorage whenever the students list changes
  useEffect(() => {
    saveStudents(students);
  }, [students]);

  // Auto-dismiss toast notifications after 3.5 seconds
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  const handleAddStudent = (studentData) => {
    const newStudent = {
      id: generateInternalId(),
      ...studentData,
      createdAt: new Date().toISOString(),
    };

    setStudents((prev) => [newStudent, ...prev]);
    showToast('Student registered successfully!');
  };

  const handleStartEdit = (student) => {
    setEditingStudent(student);
    formColumnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleUpdateStudent = (id, updatedData) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, ...updatedData, updatedAt: new Date().toISOString() }
          : student
      )
    );
    setEditingStudent(null);
    showToast('Student updated successfully!');
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const handleConfirmDelete = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
    setStudentToDelete(null);
    showToast('Student deleted successfully!');
  };

  const departmentCount = useMemo(() => {
    return new Set(
      students.map((student) => student.department).filter(Boolean)
    ).size;
  }, [students]);

  const recentlyAddedCount = useMemo(() => {
    return students.filter((student) => isRecentlyAdded(student.createdAt)).length;
  }, [students]);

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return students;

    return students.filter((student) => {
      return (
        student.fullName.toLowerCase().includes(query) ||
        student.studentId.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query) ||
        student.phone.toLowerCase().includes(query)
      );
    });
  }, [students, searchQuery]);

  return (
    <div className="app-shell">
      <Header />

      <main className="main-container">
        <DashboardStats
          totalStudents={students.length}
          departmentCount={departmentCount}
          recentlyAddedCount={recentlyAddedCount}
        />

        <div className="dashboard-workspace">
          <div className="workspace-form" ref={formColumnRef}>
            <StudentForm
              key={editingStudent?.id ?? 'new'}
              students={students}
              editingStudent={editingStudent}
              onAddStudent={handleAddStudent}
              onUpdateStudent={handleUpdateStudent}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div className="workspace-list">
            <StudentList
              students={filteredStudents}
              totalCount={students.length}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              editingStudentId={editingStudent?.id ?? null}
              onEdit={handleStartEdit}
              onDeleteRequest={setStudentToDelete}
            />
          </div>
        </div>
      </main>

      <DeleteModal
        student={studentToDelete}
        onCancel={() => setStudentToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
