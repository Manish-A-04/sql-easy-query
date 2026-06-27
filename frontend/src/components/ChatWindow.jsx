import { useEffect, useRef } from 'react';

export default function ChatWindow({ messages }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {messages.length === 0 && (
        <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No messages yet. Ask a question about your data!</p>
        </div>
      )}
      {messages.map((msg, idx) => (
        <div key={idx} className="animate-fade-in" style={{
          alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
          maxWidth: '80%',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{
            background: msg.role === 'user' ? 'var(--primary)' : 'var(--surface)',
            color: msg.role === 'user' ? 'white' : 'var(--text-main)',
            padding: '16px',
            borderRadius: '0',
            borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
            borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px',
            border: msg.role === 'assistant' ? '1px solid var(--border)' : 'none',
            boxShadow: 'var(--shadow)'
          }}>
            {msg.content}
          </div>
          {msg.component && (
            <div style={{ width: '100%' }}>
              {msg.component}
            </div>
          )}
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}
