export const FINE_RATE_PER_DAY = 10;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (ratePerDay < 0) {
    throw new Error('Fine rate cannot be negative');
  }

  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const overdueMilliseconds = returnDate.getTime() - dueDate.getTime();

  if (overdueMilliseconds <= 0) {
    return 0;
  }

  const overdueDays = Math.ceil(
    overdueMilliseconds / millisecondsPerDay,
  );

  return Number((overdueDays * ratePerDay).toFixed(2));
}