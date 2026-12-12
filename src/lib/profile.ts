export const professionalIdentity =
  "Full Stack Developer | Software Engineering | Generative AI";

export const currentEmployment = {
  company: "Runtime Solutions (P) Ltd.",
  role: "Full Stack Developer - L1 Engineer",
  employmentType: "Full-time",
  location: "Mumbai, India",
  category: "Enterprise Applications & Production Engineering",
} as const;

export const employmentStart = {
  year: 2026,
  month: 2,
  day: 11,
} as const;

/**
 * Count completed months from the confirmed joining date using UTC so the
 * homepage duration is consistent across time zones.
 */
export function getCompletedEmploymentMonths(now = new Date()) {
  let months =
    (now.getUTCFullYear() - employmentStart.year) * 12 +
    now.getUTCMonth() -
    (employmentStart.month - 1);

  if (now.getUTCDate() < employmentStart.day) months -= 1;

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
