import { Loader2 } from 'lucide-react';

export default function Loader({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
      <Loader2 className="animate-spin" size={20} />
      <span className="animate-pulse">{text || "Loading..."}</span>
    </div>
  );
}
