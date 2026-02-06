interface NavbarProps {
  activeTab: 'calendar' | 'team';
  onTabChange: (tab: 'calendar' | 'team') => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">Office Chores</h1>
      <div className="navbar-tabs">
        <button
          className={`navbar-tab ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => onTabChange('calendar')}
        >
          Calendar
        </button>
        <button
          className={`navbar-tab ${activeTab === 'team' ? 'active' : ''}`}
          onClick={() => onTabChange('team')}
        >
          Team
        </button>
      </div>
    </nav>
  );
}
