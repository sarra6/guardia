import { PlusCircle } from 'lucide-react';

export default function EmptyState({ icon: Icon, title, subtitle, actionLabel, onAction }) {
return (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center' }}>
    {Icon && <Icon size={48} style={{ color: 'var(--c-t3)', marginBottom: 16 }} />}
    <div style={{ fontSize: 15, color: 'var(--c-t2)', fontWeight: 600, marginBottom: 6 }}>{title}</div>
    <div style={{ fontSize: 13, color: 'var(--c-t3)', marginBottom: 20 }}>{subtitle}</div>
    {actionLabel && onAction && (
      <button className="g-btn-primary" onClick={onAction}>
        <PlusCircle size={16} />
        {actionLabel}
      </button>
    )}
  </div>
  );
}
