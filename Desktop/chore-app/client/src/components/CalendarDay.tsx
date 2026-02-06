import type { ChoreOccurrence, Member } from '../types';
import { getAssigneeColor, formatTime12h } from '../utils';

interface CalendarDayProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  occurrences: ChoreOccurrence[];
  members: Member[];
  onChoreClick: (choreId: string) => void;
  onDayClick: (date: string) => void;
  dateStr: string;
}

export default function CalendarDay({
  date,
  isCurrentMonth,
  isToday,
  occurrences,
  members,
  onChoreClick,
  onDayClick,
  dateStr,
}: CalendarDayProps) {
  const dayNum = date.getDate();

  const getMemberIndex = (assigneeId: string): number => {
    return members.findIndex((m) => m.id === assigneeId);
  };

  const getMemberName = (assigneeId: string): string => {
    const member = members.find((m) => m.id === assigneeId);
    return member ? member.name : 'Unassigned';
  };

  return (
    <div
      className={`calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
      onClick={() => onDayClick(dateStr)}
    >
      <span className="day-number">{dayNum}</span>
      <div className="day-chores">
        {occurrences.slice(0, 3).map((occ, i) => (
          <div
            key={`${occ.chore.id}-${i}`}
            className="chore-chip"
            onClick={(e) => {
              e.stopPropagation();
              onChoreClick(occ.chore.id);
            }}
          >
            <span
              className="assignee-dot"
              style={{ backgroundColor: getAssigneeColor(getMemberIndex(occ.chore.assigneeId)) }}
            />
            <span className="chore-chip-title" title={`${occ.chore.title} - ${getMemberName(occ.chore.assigneeId)}${occ.chore.time ? ` @ ${formatTime12h(occ.chore.time)}` : ''}`}>
              {occ.chore.time && <span className="chore-chip-time">{formatTime12h(occ.chore.time)}</span>}
              {occ.chore.title}
            </span>
          </div>
        ))}
        {occurrences.length > 3 && (
          <span className="more-chores">+{occurrences.length - 3} more</span>
        )}
      </div>
    </div>
  );
}
