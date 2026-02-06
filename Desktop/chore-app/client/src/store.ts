import type { Chore, Member } from './types';

const CHORES_KEY = 'chore-app-chores';
const MEMBERS_KEY = 'chore-app-members';

export function getChores(): Chore[] {
  const raw = localStorage.getItem(CHORES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveChores(chores: Chore[]): void {
  localStorage.setItem(CHORES_KEY, JSON.stringify(chores));
}

export function getMembers(): Member[] {
  const raw = localStorage.getItem(MEMBERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveMembers(members: Member[]): void {
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
}
