import { formatDisplayDate } from '../utils/dateUtils';

export default function StudentRow({
  student,
  isEditing,
  onEdit,
  onDeleteRequest,
}) {
  return (
    <tr className={isEditing ? 'student-row is-editing' : 'student-row'}>
      <td data-label="Student ID">
        <span className="id-pill">{student.studentId}</span>
      </td>
      <td data-label="Name">
        <div className="student-name-cell">
          <span className="student-name">{student.fullName}</span>
          <span className="student-meta">
            {student.gender} • DOB: {formatDisplayDate(student.dateOfBirth)} •
            Added: {formatDisplayDate(student.createdAt)}
          </span>
          {student.address && (
            <span className="student-address" title={student.address}>
              {student.address}
            </span>
          )}
        </div>
      </td>
      <td data-label="Email">
        <span className="student-email">{student.email}</span>
      </td>
      <td data-label="Phone">
        <span className="student-phone">{student.phone}</span>
      </td>
      <td data-label="Department">
        <span className="dept-text">{student.department}</span>
      </td>
      <td data-label="Year">
        <span className="year-badge">{student.year}</span>
      </td>
      <td data-label="Actions" className="actions-cell">
        <div className="row-actions">
          <button
            type="button"
            className="btn-action btn-action--edit"
            onClick={() => onEdit(student)}
            aria-label={`Edit ${student.fullName}`}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-action btn-action--delete"
            onClick={() => onDeleteRequest(student)}
            aria-label={`Delete ${student.fullName}`}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}
