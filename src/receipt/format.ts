/**
 * Display formatting for the receipt. Dates stay as the `datetime-local`
 * string (`YYYY-MM-DDTHH:mm:ss`) and are reformatted by string parts, so no
 * time zone conversion can shift the day or the hour.
 */

const DATE_TIME_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/;

interface DateTimeParts {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
  second: string;
}

const pad = (value: number): string => String(value).padStart(2, '0');

function parseDateTime(value: string): DateTimeParts | null {
  const match = DATE_TIME_PATTERN.exec(value);
  if (!match) return null;
  const [, year = '', month = '', day = '', hour = '', minute = '', second = '00'] = match;
  return { year, month, day, hour, minute, second };
}

/** The current local time in the `datetime-local` input's format, to the second. */
export function nowLocalDateTime(): string {
  const now = new Date();
  return (
    `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
    `T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  );
}

/** `2026-11-27T21:08:07` → `27/11/2026 21:08:07`; an empty or invalid value → `—`. */
export function formatDateTime(value: string): string {
  const parts = parseDateTime(value);
  if (!parts) return '—';
  return `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}:${parts.second}`;
}

/** `2026-11-27T21:08:07` → `20261127`, the date part of a reference. Falls back to today. */
export function compactDate(value: string): string {
  const parts = parseDateTime(value) ?? parseDateTime(nowLocalDateTime());
  return parts ? `${parts.year}${parts.month}${parts.day}` : '';
}

const amountFormat = new Intl.NumberFormat('en-MY', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** `329.44` → `-RM329.44`. An empty or invalid amount shows as `-RM0.00`. */
export function formatAmount(amount: string): string {
  const value = Number.parseFloat(amount);
  return `-RM${amountFormat.format(Number.isFinite(value) ? Math.abs(value) : 0)}`;
}

/** `0` → `0 points`, `1` → `1 point`. An empty or invalid value counts as 0. */
export function formatPoints(points: string): string {
  const value = Number.parseInt(points, 10);
  const count = Number.isFinite(value) && value > 0 ? value : 0;
  return `${count} ${count === 1 ? 'point' : 'points'}`;
}
