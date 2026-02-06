import type { Chore, ChoreOccurrence } from './types';

export function generateId(): string {
  return crypto.randomUUID();
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function getDaysInMonthGrid(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const days: Date[] = [];

  // Fill leading days from previous month
  const startDow = firstDay.getDay();
  for (let i = startDow - 1; i >= 0; i--) {
    days.push(new Date(year, month, -i));
  }

  // Fill current month
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  // Fill trailing days to complete the last week
  const remaining = 7 - (days.length % 7);
  if (remaining < 7) {
    for (let i = 1; i <= remaining; i++) {
      days.push(new Date(year, month + 1, i));
    }
  }

  return days;
}

function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function addMonths(date: Date, n: number): Date {
  const d = new Date(date);
  d.setMonth(d.getMonth() + n);
  return d;
}

export function expandChoresForMonth(
  chores: Chore[],
  year: number,
  month: number
): Map<string, ChoreOccurrence[]> {
  const map = new Map<string, ChoreOccurrence[]>();
  const gridStart = new Date(year, month, 1);
  const gridEnd = new Date(year, month + 1, 0);
  const rangeStart = formatDate(gridStart);
  const rangeEnd = formatDate(gridEnd);

  for (const chore of chores) {
    const startDate = parseDate(chore.date);
    const endDate = chore.recurrenceEnd ? parseDate(chore.recurrenceEnd) : null;

    if (chore.recurrence === 'none') {
      const ds = chore.date;
      if (ds >= rangeStart && ds <= rangeEnd) {
        addToMap(map, ds, { chore, date: ds });
      }
      continue;
    }

    let current = new Date(startDate);
    // Limit iterations to prevent infinite loops
    const maxIterations = 1000;
    let iterations = 0;

    while (iterations < maxIterations) {
      iterations++;
      const ds = formatDate(current);

      if (endDate && current > endDate) break;
      if (ds > rangeEnd) break;

      if (ds >= rangeStart) {
        addToMap(map, ds, { chore, date: ds });
      }

      switch (chore.recurrence) {
        case 'daily':
          current = addDays(current, 1);
          break;
        case 'weekly':
          current = addDays(current, 7);
          break;
        case 'monthly':
          current = addMonths(current, 1);
          break;
      }
    }
  }

  return map;
}

function addToMap(
  map: Map<string, ChoreOccurrence[]>,
  key: string,
  value: ChoreOccurrence
): void {
  const existing = map.get(key) || [];
  existing.push(value);
  map.set(key, existing);
}

// Predefined colors for assignees
const ASSIGNEE_COLORS = [
  '#0078d4', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6',
  '#1abc9c', '#e67e22', '#3498db', '#e91e63', '#00bcd4',
];

export function getAssigneeColor(index: number): string {
  return ASSIGNEE_COLORS[index % ASSIGNEE_COLORS.length];
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const TIME_SLOTS: string[] = [];
for (let h = 0; h < 24; h++) {
  for (let m = 0; m < 60; m += 30) {
    TIME_SLOTS.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
  }
}

export function formatTime12h(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}
