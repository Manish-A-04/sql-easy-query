import { Code2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function SQLPreview({ sql }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ borderRadius: '0', border: '1px solid var(--border)', background: '#111827', overflow: 'hidden', margin: '16px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px', background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <Code2 size={16} />
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Generated SQL</span>
        </div>
        <button onClick={handleCopy} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}>
          {copied ? <Check size={16} color="var(--success)" /> : <Copy size={16} />}
        </button>
      </div>
      <pre style={{ padding: '16px', margin: 0, overflowX: 'auto', fontSize: '0.9rem', color: '#e5e7eb', fontFamily: '"Fira Code", monospace' }}>
        <code>{sql}</code>
      </pre>
    </div>
  );
}
