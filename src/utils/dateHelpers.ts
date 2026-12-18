export const parseWorkDate = (due: string, referenceDate: string): Date => {
  // Supports ISO dates such as 2026-11-20
  if (/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    return new Date(`${due}T00:00:00Z`);
  }

  // Supports dates such as "Nov 17" or "Dec 4"
  const reference = new Date(`${referenceDate}T00:00:00Z`);
  const parsed = new Date(`${due}, ${reference.getUTCFullYear()} UTC`);

  if (Number.isNaN(parsed.getTime())) {
    return new Date(Number.NaN);
  }

  // If a date is in an earlier month than the reference month,
  // treat it as belonging to the following year.
  if (parsed.getUTCMonth() < reference.getUTCMonth()) {
    parsed.setUTCFullYear(parsed.getUTCFullYear() + 1);
  }

  return parsed;
};

export const getDaysUntilDue = (due: string, referenceDate: string): number => {
  const dueDate = parseWorkDate(due, referenceDate);
  const reference = new Date(`${referenceDate}T00:00:00Z`);

  if (Number.isNaN(dueDate.getTime())) {
    return Number.NaN;
  }

  return Math.round((dueDate.getTime() - reference.getTime()) / 86_400_000);
};

export const formatDueDate = (due: string, referenceDate: string): string => {
  const date = parseWorkDate(due, referenceDate);

  if (Number.isNaN(date.getTime())) return due;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
  }).format(date);
};
