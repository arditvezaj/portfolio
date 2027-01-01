const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2025-04" becomes "April 2025". */
export function formatMonth(value: string) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** "2025-04" becomes "Apr 2025". */
export function shortMonth(value: string) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1].slice(0, 3)} ${year}`;
}

/** Months since year 0, for measuring distances. */
export function monthIndex(value: string) {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}
