import { formatCurrency } from '../utils/currency';

export default function KPICard({ label, value, icon: Icon, color, trend, trendValue }) {
return (
  <div className="g-card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 11, color: 'var(--c-t3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</span>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: color ? `${color}22` : 'rgba(59,130,246,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: color || 'var(--c-brand)'
      }}>
        <Icon size={18} strokeWidth={2.2} />
      </div>
    </div>

    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: 'var(--c-t1)' }}>
      {typeof value === 'number' && label.toLowerCase().includes('coût') ? formatCurrency(value) : value}
    </div>

    {trend && (
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--c-t3)' }}>
        <span style={{ color: 'var(--c-low)' }}>↑ {trendValue}%</span>
        <span>vs mois dernier</span>
      </div>
    )}
  </div>
  );
}
