import { Database, MessageSquare, LogOut, Hexagon } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import { disconnectDatabase } from '../services/api';

export default function Sidebar() {
  const { sessionId, logout } = useDatabase();
  const navigate = useNavigate();

  const handleDisconnect = async () => {
    if (sessionId) {
      try {
        await disconnectDatabase(sessionId);
      } catch (e) {
        console.error('Failed to disconnect on backend', e);
      }
      logout();
      navigate('/');
    }
  };

  const navLinkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '0',
    color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
    background: isActive ? 'var(--surface-hover)' : 'transparent',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    marginBottom: '8px'
  });

  return (
    <aside className="glass" style={{ width: '280px', display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border)', zIndex: 10 }}>
      <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '0', display: 'flex' }}>
          <Hexagon size={24} color="white" />
        </div>
        <h2 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 700 }}>SQL Easy Query</h2>
      </div>

      <nav style={{ padding: '24px 16px', flex: 1 }}>
        <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px', letterSpacing: '0.05em', fontWeight: 600, paddingLeft: '16px' }}>Menu</p>

        <NavLink to="/chat" style={navLinkStyle}>
          <MessageSquare size={20} />
          <span>Chat</span>
        </NavLink>

        <NavLink to="/connections" style={navLinkStyle}>
          <Database size={20} />
          <span>Connections</span>
        </NavLink>
      </nav>

      {sessionId && (
        <div style={{ padding: '24px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '0', background: 'var(--success)', boxShadow: 'none' }}></div>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Connected</span>
          </div>
          <button onClick={handleDisconnect} className="btn btn-secondary" style={{ width: '100%' }}>
            <LogOut size={18} />
            <span>Disconnect</span>
          </button>
        </div>
      )}
    </aside>
  );
}
