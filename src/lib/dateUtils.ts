import type { FirstDayOfWeek } from '../types';

export type DateRange = {
  start: Date;
  end: Date;
};

const firstDayIndex: Record<FirstDayOfWeek, number> = {
  sunday: 0,
  monday: 1,
  saturday: 6,
};

export const toInputDate = (date: Date = new Date()): string => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
};

export const parseDate = (date: string): Date => {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1, 12, 0, 0, 0);
};

export const endOfDay = (date: Date): Date => {
  const value = new Date(date);
  value.setHours(23, 59, 59, 999);
  return value;
};

export const startOfDay = (date: Date): Date => {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
};

export const getCurrentWeekRange = (
  firstDayOfWeek: FirstDayOfWeek,
  referenceDate: Date = new Date(),
): DateRange => {
  const reference = startOfDay(referenceDate);
  const startIndex = firstDayIndex[firstDayOfWeek];
  const diff = (reference.getDay() - startIndex + 7) % 7;
  const start = new Date(reference);
  start.setDate(reference.getDate() - diff);
  const end = endOfDay(new Date(start));
  end.setDate(start.getDate() + 6);
  return { start, end };
};

export const getCurrentMonthRange = (monthlyStartDate?: string, referenceDate: Date = new Date()): DateRange => {
  const reference = startOfDay(referenceDate);
  const startDay = monthlyStartDate ? Math.max(1, Math.min(28, parseDate(monthlyStartDate).getDate())) : 1;
  const start = new Date(reference.getFullYear(), reference.getMonth(), startDay, 0, 0, 0, 0);

  if (reference.getDate() < startDay) {
    start.setMonth(start.getMonth() - 1);
  }

  const end = endOfDay(new Date(start));
  end.setMonth(start.getMonth() + 1);
  end.setDate(end.getDate() - 1);
  return { start, end };
};

export const getPreviousRange = (range: DateRange): DateRange => {
  const days = daysBetweenInclusive(range.start, range.end);
  const end = endOfDay(new Date(range.start));
  end.setDate(end.getDate() - 1);
  const start = startOfDay(new Date(end));
  start.setDate(start.getDate() - days + 1);
  return { start, end };
};

export const isDateInRange = (dateString: string, range: DateRange): boolean => {
  const date = parseDate(dateString);
  return date >= startOfDay(range.start) && date <= endOfDay(range.end);
};

export const daysBetweenInclusive = (start: Date, end: Date): number => {
  const ms = startOfDay(end).getTime() - startOfDay(start).getTime();
  return Math.max(1, Math.floor(ms / 86_400_000) + 1);
};

export const daysRemainingInclusive = (end: Date, referenceDate: Date = new Date()): number => {
  return daysBetweenInclusive(referenceDate, end);
};

export const addRecurringInterval = (date: Date, recurrence: 'weekly' | 'monthly' | 'yearly'): Date => {
  const next = new Date(date);
  if (recurrence === 'weekly') next.setDate(next.getDate() + 7);
  if (recurrence === 'monthly') next.setMonth(next.getMonth() + 1);
  if (recurrence === 'yearly') next.setFullYear(next.getFullYear() + 1);
  return next;
};

export const formatDate = (date: string | Date, language: string): string => {
  const value = typeof date === 'string' ? parseDate(date) : date;
  return new Intl.DateTimeFormat(language === 'ar' ? 'ar' : 'en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(value);
};

export const formatShortDate = (date: string | Date, language: string): string => {
  const value = typeof date === 'string' ? parseDate(date) : date;
  return new Intl.DateTimeFormat(language === 'ar' ? 'ar' : 'en', {
    day: 'numeric',
    month: 'short',
  }).format(value);
};

export const eachDayInRange = (range: DateRange): string[] => {
  const days: string[] = [];
  const cursor = startOfDay(range.start);
  const end = startOfDay(range.end);

  while (cursor <= end) {
    days.push(toInputDate(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
};
