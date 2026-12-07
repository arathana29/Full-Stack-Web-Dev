import { useState } from 'react';
import { getTodayInputDate } from '../utils/dateUtils';
import {
  DEPARTMENTS,
  GENDERS,
  INITIAL_FORM_VALUES,
  YEARS,
  validateStudentForm,
} from '../utils/validation';

function ErrorMessage({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error" role="alert">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span>{message}</span>
    </p>
  );
}

function buildInitialValues(editingStudent) {
  if (!editingStudent) return INITIAL_FORM_VALUES;
  return {
    fullName: editingStudent.fullName || '',
    email: editingStudent.email || '',
    phone: editingStudent.phone || '',
    department: editingStudent.department || '',
    year: editingStudent.year || '',
    studentId: editingStudent.studentId || '',
    dateOfBirth: editingStudent.dateOfBirth || '',
    gender: editingStudent.gender || '',
    address: editingStudent.address || '',
  };
}

export default function StudentForm({
  students,
  editingStudent,
  onAddStudent,
  onUpdateStudent,
  onCancelEdit,
}) {
  const [formValues, setFormValues] = useState(() =>
    buildInitialValues(editingStudent)
  );
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(editingStudent);

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Prevent non-numeric characters in phone number input
    const nextValue =
      name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateStudentForm(
      formValues,
      students,
      editingStudent?.id ?? null
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanedPayload = {
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      department: formValues.department,
      year: formValues.year,
      studentId: formValues.studentId.trim(),
      dateOfBirth: formValues.dateOfBirth,
      gender: formValues.gender,
      address: formValues.address.trim(),
    };

    if (isEditing) {
      onUpdateStudent(editingStudent.id, cleanedPayload);
    } else {
      onAddStudent(cleanedPayload);
      setFormValues(INITIAL_FORM_VALUES);
      setErrors({});
    }
  };

  const handleCancel = () => {
    setFormValues(INITIAL_FORM_VALUES);
    setErrors({});
    onCancelEdit();
  };

  const maxDob = getTodayInputDate();

  return (
    <section className="card form-card" aria-labelledby="student-form-heading">
      <div className="card-header">
        <div>
          <h2 id="student-form-heading" className="card-title">
            {isEditing ? 'Edit Student' : 'Register Student'}
          </h2>
          <p className="card-subtitle">
            {isEditing
              ? `Updating details for ${editingStudent.fullName}`
              : 'Fill in the student details below to add a record'}
          </p>
        </div>
        {isEditing && <span className="mode-badge">Edit Mode</span>}
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field form-field--full">
            <label htmlFor="fullName" className="field-label">
              Full Name <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="e.g. Arathana RK"
              value={formValues.fullName}
              onChange={handleChange}
              className={errors.fullName ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            />
            <ErrorMessage id="fullName-error" message={errors.fullName} />
          </div>

          <div className="form-field">
            <label htmlFor="studentId" className="field-label">
              Student ID / Register Number{' '}
              <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              placeholder="e.g. 2026CSE014"
              value={formValues.studentId}
              onChange={handleChange}
              className={errors.studentId ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.studentId)}
              aria-describedby={errors.studentId ? 'studentId-error' : undefined}
            />
            <ErrorMessage id="studentId-error" message={errors.studentId} />
          </div>

          <div className="form-field">
            <label htmlFor="phone" className="field-label">
              Phone Number <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={formValues.phone}
              onChange={handleChange}
              className={errors.phone ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            <ErrorMessage id="phone-error" message={errors.phone} />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="email" className="field-label">
              Email <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@example.com"
              value={formValues.email}
              onChange={handleChange}
              className={errors.email ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            <ErrorMessage id="email-error" message={errors.email} />
          </div>

          <div className="form-field">
            <label htmlFor="department" className="field-label">
              Department <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <select
              id="department"
              name="department"
              value={formValues.department}
              onChange={handleChange}
              className={errors.department ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.department)}
              aria-describedby={errors.department ? 'department-error' : undefined}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <ErrorMessage id="department-error" message={errors.department} />
          </div>

          <div className="form-field">
            <label htmlFor="year" className="field-label">
              Year <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <select
              id="year"
              name="year"
              value={formValues.year}
              onChange={handleChange}
              className={errors.year ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.year)}
              aria-describedby={errors.year ? 'year-error' : undefined}
            >
              <option value="">Select year</option>
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            <ErrorMessage id="year-error" message={errors.year} />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="dateOfBirth" className="field-label">
              Date of Birth <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              max={maxDob}
              value={formValues.dateOfBirth}
              onChange={handleChange}
              className={errors.dateOfBirth ? 'input-control input-error' : 'input-control'}
              aria-required="true"
              aria-invalid={Boolean(errors.dateOfBirth)}
              aria-describedby={errors.dateOfBirth ? 'dateOfBirth-error' : undefined}
            />
            <ErrorMessage id="dateOfBirth-error" message={errors.dateOfBirth} />
          </div>

          <div className="form-field form-field--full">
            <fieldset className="gender-fieldset">
              <legend className="field-label">
                Gender <span className="required-mark" aria-hidden="true">*</span>
              </legend>
              <div
                className="radio-group"
                role="radiogroup"
                aria-invalid={Boolean(errors.gender)}
                aria-describedby={errors.gender ? 'gender-error' : undefined}
              >
                {GENDERS.map((genderOption) => (
                  <label key={genderOption} className="radio-option">
                    <input
                      type="radio"
                      name="gender"
                      value={genderOption}
                      checked={formValues.gender === genderOption}
                      onChange={handleChange}
                    />
                    <span>{genderOption}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage id="gender-error" message={errors.gender} />
            </fieldset>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="address" className="field-label">
              Address <span className="optional-label">(Optional)</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              placeholder="Enter residential address"
              value={formValues.address}
              onChange={handleChange}
              className="input-control textarea-control"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Update Student' : 'Register Student'}
          </button>
          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
