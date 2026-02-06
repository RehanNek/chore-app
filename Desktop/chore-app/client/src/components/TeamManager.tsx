import { useState } from 'react';
import type { Chore, Member } from '../types';
import { generateId, getAssigneeColor } from '../utils';

interface TeamManagerProps {
  members: Member[];
  chores: Chore[];
  onAddMember: (member: Member) => void;
  onRemoveMember: (memberId: string) => void;
}

export default function TeamManager({ members, chores, onAddMember, onRemoveMember }: TeamManagerProps) {
  const [name, setName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMember({ id: generateId(), name: name.trim() });
    setName('');
  };

  const getChoreCount = (memberId: string): number => {
    return chores.filter((c) => c.assigneeId === memberId).length;
  };

  const handleRemove = (member: Member) => {
    const count = getChoreCount(member.id);
    if (count > 0) {
      const ok = window.confirm(
        `${member.name} has ${count} chore(s) assigned. Removing them will unassign those chores. Continue?`
      );
      if (!ok) return;
    }
    onRemoveMember(member.id);
  };

  return (
    <div className="team-manager">
      <h2>Team Members</h2>
      <form className="add-member-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New member name"
        />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>
      {members.length === 0 && (
        <p className="empty-message">No team members yet. Add someone above.</p>
      )}
      <div className="member-list">
        {members.map((member, idx) => (
          <div key={member.id} className="member-item">
            <span
              className="assignee-dot"
              style={{ backgroundColor: getAssigneeColor(idx) }}
            />
            <span className="member-name">{member.name}</span>
            <span className="member-chore-count">{getChoreCount(member.id)} chore(s)</span>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleRemove(member)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
