import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import { connectDatabase } from '../services/api';
import { Database, AlertCircle, Shield, ShieldAlert } from 'lucide-react';
import Loader from '../components/Loader';

export default function Connections() {
  const [dbType, setDbType] = useState('sqlite');
  const [connString, setConnString] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [inputMode, setInputMode] = useState('manual');
  const [host, setHost] = useState('localhost');
  const [port, setPort] = useState('5432');
  const [username, setUsername] = useState('postgres');
  const [password, setPassword] = useState('475767');
  const [database, setDatabase] = useState('blog_db');
  const [readOnly, setReadOnly] = useState(true);

  const { login } = useDatabase();
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('sqlEasyQueryConnection');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.dbType) setDbType(data.dbType);
        if (data.connString) setConnString(data.connString);
        if (data.inputMode) setInputMode(data.inputMode);
        if (data.host) setHost(data.host);
        if (data.port) setPort(data.port);
        if (data.username) setUsername(data.username);
        if (data.database) setDatabase(data.database);
        if (data.readOnly !== undefined) setReadOnly(data.readOnly);
      } catch (e) {
        console.error('Failed to parse saved connection data', e);
      }
    }
  }, []);

  const buildConnectionString = () => {
    if (dbType === 'sqlite') {
      return database || ':memory:';
    }

    let prefix = '';
    switch (dbType) {
      case 'postgresql': prefix = 'postgresql://'; break;
      case 'mysql': prefix = 'mysql+pymysql://'; break;
      case 'sqlserver': prefix = 'mssql+pymssql://'; break;
      case 'oracle': prefix = 'oracle+oracledb://'; break;
      default: prefix = `${dbType}://`;
    }

    const credentials = username ? `${username}${password ? `:${password}` : ''}@` : '';
    const portPart = port ? `:${port}` : '';
    return `${prefix}${credentials}${host}${portPart}/${database}`;
  };

  const handleConnect = async (e) => {
    e.preventDefault();
    const finalConnString = inputMode === 'manual' ? buildConnectionString() : connString;

    if (!finalConnString) {
      setError('Connection string or database name is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await connectDatabase(dbType, finalConnString, readOnly);
      
      localStorage.setItem('sqlEasyQueryConnection', JSON.stringify({
        dbType, connString, inputMode, host, port, username, database, readOnly
      }));
      
      login(data.session_id);
      navigate('/chat');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to connect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div className="glass animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '32px', borderRadius: '0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
          <div style={{ background: '#ffffff', border: '2px solid #000000', padding: '16px', borderRadius: '0', marginBottom: '16px' }}>
            <Database size={32} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Connect Database</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Enter your database details to begin</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', padding: '12px', borderRadius: '0', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <AlertCircle size={18} />
            <span style={{ fontSize: '0.9rem' }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleConnect} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Database Type</label>
            <select className="input" value={dbType} onChange={(e) => setDbType(e.target.value)} style={{ appearance: 'none', background: 'var(--surface-hover)' }}>
              <option value="sqlite">SQLite</option>
              <option value="postgresql">PostgreSQL</option>
              <option value="mysql">MySQL</option>
              <option value="sqlserver">SQL Server</option>
              <option value="oracle">Oracle</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
            <button
              type="button"
              onClick={() => setInputMode('manual')}
              style={{ flex: 1, padding: '10px', borderRadius: '0', background: inputMode === 'manual' ? 'var(--primary)' : 'var(--surface-hover)', color: inputMode === 'manual' ? '#fff' : 'var(--text-muted)', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontWeight: '500' }}
            >
              Manual Entry
            </button>
            <button
              type="button"
              onClick={() => setInputMode('string')}
              style={{ flex: 1, padding: '10px', borderRadius: '0', background: inputMode === 'string' ? 'var(--primary)' : 'var(--surface-hover)', color: inputMode === 'string' ? '#fff' : 'var(--text-muted)', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontWeight: '500' }}
            >
              Connection String
            </button>
          </div>

          {inputMode === 'string' ? (
            <div className="animate-fade-in">
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Connection String</label>
              <input
                type="text"
                className="input"
                placeholder="e.g., :memory: or database.sqlite"
                value={connString}
                onChange={(e) => setConnString(e.target.value)}
              />
            </div>
          ) : (
            dbType === 'sqlite' ? (
              <div className="animate-fade-in">
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Database File Path (or :memory:)</label>
                <input
                  type="text"
                  className="input"
                  placeholder="e.g., :memory: or database.sqlite"
                  value={database}
                  onChange={(e) => setDatabase(e.target.value)}
                />
              </div>
            ) : (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ flex: 2 }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Host</label>
                    <input type="text" className="input" placeholder="localhost" value={host} onChange={(e) => setHost(e.target.value)} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Port</label>
                    <input type="text" className="input" placeholder="5432" value={port} onChange={(e) => setPort(e.target.value)} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Username</label>
                    <input type="text" className="input" placeholder="postgres" value={username} onChange={(e) => setUsername(e.target.value)} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
                    <input type="password" className="input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Database Name</label>
                  <input type="text" className="input" placeholder="my_database" value={database} onChange={(e) => setDatabase(e.target.value)} />
                </div>
              </div>
            )
          )}

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginTop: '8px',
            padding: '12px',
            borderRadius: '0',
            background: readOnly ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${readOnly ? 'var(--success)' : 'var(--danger)'}`,
            transition: 'all 0.3s ease'
          }}>
            <div 
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              onClick={() => setReadOnly(!readOnly)}
            >
              <div style={{
                width: '40px',
                height: '22px',
                background: readOnly ? 'var(--success)' : 'var(--danger)',
                borderRadius: '0',
                position: 'relative',
                transition: 'background 0.3s ease'
              }}>
                <div style={{
                  width: '18px',
                  height: '18px',
                  background: 'white',
                  borderRadius: '0',
                  position: 'absolute',
                  top: '2px',
                  left: readOnly ? '20px' : '2px',
                  transition: 'left 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
              </div>
            </div>
            
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => setReadOnly(!readOnly)}>
              {readOnly ? <Shield size={18} color="var(--success)" /> : <ShieldAlert size={18} color="var(--danger)" />}
              <div>
                <span style={{ display: 'block', fontSize: '0.95rem', fontWeight: 500, color: readOnly ? 'var(--success)' : 'var(--danger)' }}>
                  {readOnly ? 'Safe Mode (Read-Only)' : 'Developer Mode (Read/Write)'}
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {readOnly ? 'AI cannot modify your database (INSERT, DELETE, DROP blocked)' : 'WARNING: AI can execute ANY command including destructive ones'}
                </span>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '12px', padding: '14px' }} disabled={loading}>
            {loading ? <Loader text="Connecting..." /> : 'Connect'}
          </button>
        </form>
      </div>
    </div>
  );
}
