import type { Chore, Member } from './types';

const CHORES_KEY = 'chore-app-chores';
const MEMBERS_KEY = 'chore-app-members';

// BroadcastChannel for cross-tab sync
const channel = new BroadcastChannel('chore-app-sync');

type SyncMessage =
  | { type: 'chores'; data: Chore[] }
  | { type: 'members'; data: Member[] };

export function onSync(callback: (msg: SyncMessage) => void): () => void {
  const handler = (e: MessageEvent<SyncMessage>) => callback(e.data);
  channel.addEventListener('message', handler);
  return () => channel.removeEventListener('message', handler);
}

export function getChores(): Chore[] {
  const raw = localStorage.getItem(CHORES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveChores(chores: Chore[]): void {
  localStorage.setItem(CHORES_KEY, JSON.stringify(chores));
  channel.postMessage({ type: 'chores', data: chores });
}

export function getMembers(): Member[] {
  const raw = localStorage.getItem(MEMBERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveMembers(members: Member[]): void {
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
  channel.postMessage({ type: 'members', data: members });
}
