import { useNavigate } from 'react-router-dom';
import { Database, Zap, Shield, Sparkles } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ maxWidth: '800px', textAlign: 'center' }} className="animate-fade-in">
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', color: 'black' }}>
          Chat with your Database
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '48px', lineHeight: 1.6 }}>
          Connect your SQL database and use natural language to ask questions, generate complex queries, and get AI-powered insights instantly.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '64px' }}>
          <button onClick={() => navigate('/connections')} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
            Get Started
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', textAlign: 'left' }}>
          <div className="glass" style={{ padding: '24px', borderRadius: '0' }}>
            <Database color="var(--primary)" size={32} style={{ marginBottom: '16px' }} />
            <h3 style={{ marginBottom: '8px' }}>Any Database</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Supports SQLite, PostgreSQL, MySQL, and more.</p>
          </div>
          <div className="glass" style={{ padding: '24px', borderRadius: '0' }}>
            <Zap color="var(--primary)" size={32} style={{ marginBottom: '16px' }} />
            <h3 style={{ marginBottom: '8px' }}>Lightning Fast</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Powered by FastAPI and Gemma3 for instant responses.</p>
          </div>
          <div className="glass" style={{ padding: '24px', borderRadius: '0' }}>
            <Shield color="var(--primary)" size={32} style={{ marginBottom: '16px' }} />
            <h3 style={{ marginBottom: '8px' }}>Secure</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Strict validation prevents any database modifications.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
