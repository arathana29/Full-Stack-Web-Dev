const STORAGE_KEY = 'students';

/**
 * Safely reads and validates student records from localStorage.
 * Returns an empty array if storage is unavailable or contains invalid data.
 */
export function loadStudents() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Filter out malformed entries so corrupted items cannot break rendering
    return parsed.filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.fullName === 'string' &&
        typeof item.studentId === 'string'
    );
  } catch {
    return [];
  }
}

/**
 * Persists the students array to localStorage safely.
 */
export function saveStudents(students) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}
