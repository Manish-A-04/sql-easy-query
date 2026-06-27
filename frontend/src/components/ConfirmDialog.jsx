import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onConfirm, onCancel, message }) {
  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} className="animate-fade-in">
      <div className="glass" style={{ width: '400px', padding: '24px', borderRadius: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ background: '#ffffff', border: '2px solid #000000', padding: '16px', borderRadius: '0', marginBottom: '16px', color: 'var(--danger)' }}>
          <AlertTriangle size={32} />
        </div>
        <h3 style={{ marginBottom: '12px', fontSize: '1.25rem' }}>Are you sure?</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{message}</p>
        <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
          <button onClick={onCancel} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
          <button onClick={onConfirm} className="btn btn-danger" style={{ flex: 1 }}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
