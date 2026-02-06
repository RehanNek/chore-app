export type Recurrence = 'none' | 'daily' | 'weekly' | 'monthly';

export interface Member {
  id: string;
  name: string;
}

export interface Chore {
  id: string;
  title: string;
  assigneeId: string;
  date: string;
  recurrence: Recurrence;
  recurrenceEnd: string | null;
}

export interface ChoreOccurrence {
  chore: Chore;
  date: string;
}
