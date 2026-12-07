const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Formats an ISO date or YYYY-MM-DD string as "01 Dec 2026".
 */
export function formatDisplayDate(dateValue) {
  if (!dateValue) return '—';

  // Parse YYYY-MM-DD as local date parts to avoid timezone off-by-one shifts
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateValue));
  let date;
  if (dateOnlyMatch) {
    const [, year, month, day] = dateOnlyMatch;
    date = new Date(Number(year), Number(month) - 1, Number(day));
  } else {
    date = new Date(dateValue);
  }

  if (Number.isNaN(date.getTime())) return '—';

  const day = String(date.getDate()).padStart(2, '0');
  const month = MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Returns today's local date in YYYY-MM-DD format for date input max attributes.
 */
export function getTodayInputDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Checks whether an ISO timestamp falls within the last 7 days.
 */
export function isRecentlyAdded(isoTimestamp) {
  if (!isoTimestamp) return false;
  const createdTime = new Date(isoTimestamp).getTime();
  if (Number.isNaN(createdTime)) return false;
  const diff = Date.now() - createdTime;
  return diff >= 0 && diff <= SEVEN_DAYS_MS;
}
