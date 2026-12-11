export const employmentStart = {
  year: 2026,
  month: 2,
} as const;

/**
 * The exact joining day is not available, so tenure is counted by completed
 * UTC calendar months from February 2026.
 */
export function getCompletedEmploymentMonths(now = new Date()) {
  const startMonthIndex = employmentStart.month - 1;
  const months =
    (now.getUTCFullYear() - employmentStart.year) * 12 +
    now.getUTCMonth() -
    startMonthIndex;

  return Math.max(0, months);
}

export function formatEmploymentDuration(totalMonths: number) {
  const safeMonths = Math.max(0, Math.floor(totalMonths));
  const years = Math.floor(safeMonths / 12);
  const months = safeMonths % 12;

  if (years === 0) return `${months} ${months === 1 ? "month" : "months"}`;
  if (months === 0) return `${years} ${years === 1 ? "year" : "years"}`;

  return `${years} ${years === 1 ? "year" : "years"} ${months} ${months === 1 ? "month" : "months"}`;
}
