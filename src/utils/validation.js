export const DEPARTMENTS = [
  'Artificial Intelligence & Data Science',
  'Computer Science Engineering',
  'Information Technology',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Other',
];

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export const INITIAL_FORM_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  department: '',
  year: '',
  studentId: '',
  dateOfBirth: '',
  gender: '',
  address: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Validates all student registration form fields.
 * Returns an object mapping field names to inline error strings.
 */
export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 3) {
    errors.fullName = 'Full name must be at least 3 characters.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedPhone = values.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d+$/.test(trimmedPhone) || trimmedPhone.length !== 10) {
    errors.phone = 'Phone number must contain 10 digits.';
  } else if (!INDIAN_MOBILE_REGEX.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid Indian mobile number starting with 6, 7, 8, or 9.';
  }

  if (!values.department) {
    errors.department = 'Please select a department.';
  }

  if (!values.year) {
    errors.year = 'Please select a year.';
  }

  const trimmedStudentId = values.studentId.trim();
  if (!trimmedStudentId) {
    errors.studentId = 'Student ID is required.';
  } else {
    const normalizedId = trimmedStudentId.toLowerCase();
    const isDuplicate = existingStudents.some(
      (student) =>
        student.id !== editingId &&
        student.studentId.trim().toLowerCase() === normalizedId
    );
    if (isDuplicate) {
      errors.studentId = 'Student ID already exists.';
    }
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const dob = new Date(values.dateOfBirth);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = 'Please enter a valid date of birth.';
    } else if (dob > today) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.';
    }
  }

  if (!values.gender) {
    errors.gender = 'Please select a gender.';
  }

  return errors;
}
