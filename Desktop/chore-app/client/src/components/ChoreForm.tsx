import { useState, useEffect } from 'react';
import type { Chore, Member, Recurrence } from '../types';
import { generateId, TIME_SLOTS, formatTime12h } from '../utils';

interface ChoreFormProps {
  chore: Chore | null;
  members: Member[];
  initialDate: string | null;
  onSave: (chore: Chore) => void;
  onDelete: (choreId: string) => void;
  onClose: () => void;
}

export default function ChoreForm({ chore, members, initialDate, onSave, onDelete, onClose }: ChoreFormProps) {
  const [title, setTitle] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [recurrence, setRecurrence] = useState<Recurrence>('none');
  const [recurrenceEnd, setRecurrenceEnd] = useState('');

  useEffect(() => {
    if (chore) {
      setTitle(chore.title);
      setAssigneeId(chore.assigneeId);
      setDate(chore.date);
      setTime(chore.time || '');
      setRecurrence(chore.recurrence);
      setRecurrenceEnd(chore.recurrenceEnd || '');
    } else {
      setTitle('');
      setAssigneeId(members[0]?.id || '');
      setDate(initialDate || new Date().toISOString().split('T')[0]);
      setTime('');
      setRecurrence('none');
      setRecurrenceEnd('');
    }
  }, [chore, members, initialDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    onSave({
      id: chore?.id || generateId(),
      title: title.trim(),
      assigneeId,
      date,
      time: time || null,
      recurrence,
      recurrenceEnd: recurrenceEnd || null,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{chore ? 'Edit Chore' : 'Add Chore'}</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="chore-form">
          <label>
            Title
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Clean kitchen"
              required
              autoFocus
            />
          </label>

          <label>
            Assignee
            <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </label>

          <label>
            Date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </label>

          <label>
            Time (optional)
            <select value={time} onChange={(e) => setTime(e.target.value)}>
              <option value="">No time</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>{formatTime12h(slot)}</option>
              ))}
            </select>
          </label>

          <label>
            Recurrence
            <select value={recurrence} onChange={(e) => setRecurrence(e.target.value as Recurrence)}>
              <option value="none">None</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </label>

          {recurrence !== 'none' && (
            <label>
              Recurrence End (optional)
              <input
                type="date"
                value={recurrenceEnd}
                onChange={(e) => setRecurrenceEnd(e.target.value)}
              />
            </label>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {chore ? 'Update' : 'Add'} Chore
            </button>
            {chore && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDelete(chore.id)}
              >
                Delete
              </button>
            )}
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
