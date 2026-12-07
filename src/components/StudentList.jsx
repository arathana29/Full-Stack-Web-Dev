import SearchBar from './SearchBar';
import StudentRow from './StudentRow';

export default function StudentList({
  students,
  totalCount,
  searchQuery,
  onSearchChange,
  editingStudentId,
  onEdit,
  onDeleteRequest,
}) {
  const hasStudents = totalCount > 0;
  const hasMatches = students.length > 0;

  return (
    <section className="card list-card" aria-labelledby="student-list-heading">
      <div className="card-header list-header">
        <div>
          <h2 id="student-list-heading" className="card-title">
            Registered Students
          </h2>
          <p className="card-subtitle">
            Total Students: <strong>{totalCount}</strong>
            {hasStudents && searchQuery.trim() !== '' && (
              <span>
                {' '}
                • Showing {students.length} {students.length === 1 ? 'match' : 'matches'}
              </span>
            )}
          </p>
        </div>
      </div>

      <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />

      {!hasStudents ? (
        <div className="empty-state" role="status">
          <div className="empty-icon" aria-hidden="true">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </div>
          <p className="empty-title">No students registered yet.</p>
          <p className="empty-description">
            Add your first student using the registration form.
          </p>
        </div>
      ) : !hasMatches ? (
        <div className="empty-state" role="status">
          <div className="empty-icon" aria-hidden="true">
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <p className="empty-title">No students found</p>
          <p className="empty-description">
            No records match &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onSearchChange('')}
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th scope="col">Student ID</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Department</th>
                <th scope="col">Year</th>
                <th scope="col" className="th-actions">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  isEditing={student.id === editingStudentId}
                  onEdit={onEdit}
                  onDeleteRequest={onDeleteRequest}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
