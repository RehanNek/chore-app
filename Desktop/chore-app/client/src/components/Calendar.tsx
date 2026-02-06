import { useState, useMemo } from 'react';
import type { Chore, Member } from '../types';
import { getDaysInMonthGrid, expandChoresForMonth, formatDate, MONTH_NAMES, DAY_NAMES } from '../utils';
import CalendarDay from './CalendarDay';

interface CalendarProps {
  chores: Chore[];
  members: Member[];
  onChoreClick: (choreId: string) => void;
  onAddChore: (date: string) => void;
}

export default function Calendar({ chores, members, onChoreClick, onAddChore }: CalendarProps) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const days = useMemo(() => getDaysInMonthGrid(year, month), [year, month]);
  const choreMap = useMemo(() => expandChoresForMonth(chores, year, month), [chores, year, month]);

  const todayStr = formatDate(today);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const goToToday = () => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button className="cal-nav-btn" onClick={prevMonth}>&lt;</button>
        <h2 className="calendar-title">
          {MONTH_NAMES[month]} {year}
        </h2>
        <button className="cal-nav-btn" onClick={nextMonth}>&gt;</button>
        <button className="today-btn" onClick={goToToday}>Today</button>
      </div>
      <div className="calendar-grid">
        {DAY_NAMES.map((name) => (
          <div key={name} className="calendar-day-header">{name}</div>
        ))}
        {days.map((date) => {
          const dateStr = formatDate(date);
          const isCurrentMonth = date.getMonth() === month;
          const isToday = dateStr === todayStr;
          const occurrences = choreMap.get(dateStr) || [];

          return (
            <CalendarDay
              key={dateStr}
              date={date}
              dateStr={dateStr}
              isCurrentMonth={isCurrentMonth}
              isToday={isToday}
              occurrences={occurrences}
              members={members}
              onChoreClick={onChoreClick}
              onDayClick={onAddChore}
            />
          );
        })}
      </div>
    </div>
  );
}
