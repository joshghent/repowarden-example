import { formatDistanceToNow, differenceInDays, isWeekend as dfnsIsWeekend } from "date-fns";

export function formatRelativeDate(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true });
}

export function getDaysBetween(start: Date, end: Date): number {
  return Math.abs(differenceInDays(start, end));
}

export function isWeekend(date: Date): boolean {
  return dfnsIsWeekend(date);
}
