import { useState, useCallback, useEffect } from 'react';
import type { Chore, Member } from './types';
import { getChores, saveChores, getMembers, saveMembers, onSync } from './store';
import Navbar from './components/Navbar';
import Calendar from './components/Calendar';
import ChoreList from './components/ChoreList';
import ChoreForm from './components/ChoreForm';
import TeamManager from './components/TeamManager';

type Tab = 'calendar' | 'team';

export default function App() {
  const [tab, setTab] = useState<Tab>('calendar');
  const [chores, setChores] = useState<Chore[]>(getChores);
  const [members, setMembers] = useState<Member[]>(getMembers);

  // Chore form state
  const [showForm, setShowForm] = useState(false);
  const [editingChoreId, setEditingChoreId] = useState<string | null>(null);
  const [initialDate, setInitialDate] = useState<string | null>(null);

  // Listen for changes from other tabs
  useEffect(() => {
    return onSync((msg) => {
      if (msg.type === 'chores') setChores(msg.data);
      if (msg.type === 'members') setMembers(msg.data);
    });
  }, []);

  const editingChore = editingChoreId ? chores.find((c) => c.id === editingChoreId) || null : null;

  const updateChores = useCallback((next: Chore[]) => {
    setChores(next);
    saveChores(next);
  }, []);

  const updateMembers = useCallback((next: Member[]) => {
    setMembers(next);
    saveMembers(next);
  }, []);

  const handleSaveChore = (chore: Chore) => {
    const exists = chores.find((c) => c.id === chore.id);
    if (exists) {
      updateChores(chores.map((c) => (c.id === chore.id ? chore : c)));
    } else {
      updateChores([...chores, chore]);
    }
    closeForm();
  };

  const handleDeleteChore = (choreId: string) => {
    updateChores(chores.filter((c) => c.id !== choreId));
    closeForm();
  };

  const openFormForChore = (choreId: string) => {
    setEditingChoreId(choreId);
    setInitialDate(null);
    setShowForm(true);
  };

  const openFormForDate = (date: string) => {
    setEditingChoreId(null);
    setInitialDate(date);
    setShowForm(true);
  };

  const openFormNew = () => {
    setEditingChoreId(null);
    setInitialDate(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingChoreId(null);
    setInitialDate(null);
  };

  const handleAddMember = (member: Member) => {
    updateMembers([...members, member]);
  };

  const handleRemoveMember = (memberId: string) => {
    updateMembers(members.filter((m) => m.id !== memberId));
    // Unassign chores from removed member
    updateChores(chores.map((c) => (c.assigneeId === memberId ? { ...c, assigneeId: '' } : c)));
  };

  return (
    <div className="app">
      <Navbar activeTab={tab} onTabChange={setTab} />

      {tab === 'calendar' && (
        <div className="calendar-layout">
          <div className="calendar-main">
            <Calendar
              chores={chores}
              members={members}
              onChoreClick={openFormForChore}
              onAddChore={openFormForDate}
            />
          </div>
          <aside className="calendar-sidebar">
            <ChoreList
              chores={chores}
              members={members}
              onChoreClick={openFormForChore}
              onAddClick={openFormNew}
            />
          </aside>
        </div>
      )}

      {tab === 'team' && (
        <div className="team-layout">
          <TeamManager
            members={members}
            chores={chores}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
          />
        </div>
      )}

      {showForm && (
        <ChoreForm
          chore={editingChore}
          members={members}
          initialDate={initialDate}
          onSave={handleSaveChore}
          onDelete={handleDeleteChore}
          onClose={closeForm}
        />
      )}
    </div>
  );
}
