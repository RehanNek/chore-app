import type { Chore, Member } from '../types';
import { getAssigneeColor, formatTime12h } from '../utils';

interface ChoreListProps {
  chores: Chore[];
  members: Member[];
  onChoreClick: (choreId: string) => void;
  onAddClick: () => void;
}

export default function ChoreList({ chores, members, onChoreClick, onAddClick }: ChoreListProps) {
  const getMember = (assigneeId: string) => members.find((m) => m.id === assigneeId);
  const getMemberIndex = (assigneeId: string) => members.findIndex((m) => m.id === assigneeId);

  const recurrenceLabel = (r: string) => {
    switch (r) {
      case 'daily': return 'Daily';
      case 'weekly': return 'Weekly';
      case 'monthly': return 'Monthly';
      default: return 'One-time';
    }
  };

  return (
    <div className="chore-list">
      <div className="chore-list-header">
        <h3>All Chores</h3>
        <button className="btn btn-primary btn-sm" onClick={onAddClick}>+ Add</button>
      </div>
      {chores.length === 0 && (
        <p className="empty-message">No chores yet. Click "+ Add" to create one.</p>
      )}
      <div className="chore-list-items">
        {chores.map((chore) => {
          const member = getMember(chore.assigneeId);
          const colorIdx = getMemberIndex(chore.assigneeId);
          return (
            <div
              key={chore.id}
              className="chore-list-item"
              onClick={() => onChoreClick(chore.id)}
            >
              <div className="chore-list-item-top">
                <span
                  className="assignee-dot"
                  style={{ backgroundColor: getAssigneeColor(colorIdx) }}
                />
                <span className="chore-list-item-title">{chore.title}</span>
              </div>
              <div className="chore-list-item-meta">
                <span>{member?.name || 'Unassigned'}{chore.time ? ` \u00b7 ${formatTime12h(chore.time)}` : ''}</span>
                <span className="recurrence-badge">{recurrenceLabel(chore.recurrence)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
