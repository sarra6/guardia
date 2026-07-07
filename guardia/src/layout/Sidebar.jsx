import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FileWarning, Users, Map, BrainCircuit, ShieldAlert, BarChart2, Settings, LogOut } from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  { to: '/sinistres', icon: FileWarning, label: 'Sinistres' },
  { to: '/chauffeurs', icon: Users, label: 'Chauffeurs' },
  { to: '/carte', icon: Map, label: 'Cartographie' },
  { to: '/ia/predictions', icon: BrainCircuit, label: 'Prévisions IA' },
  { to: '/ia/prevention', icon: ShieldAlert, label: 'Prévention' },
  { to: '/rapports', icon: BarChart2, label: 'Rapports' },
  { to: '/admin', icon: Settings, label: 'Administration', admin: true },
];

export default function Sidebar() {
const { user, logout } = useAuth();
const navigate = useNavigate();

const displayName = user ? [user.prenom, user.nom].filter(Boolean).join(' ') : 'Utilisateur';
const initials = user ? [user.prenom?.[0], user.nom?.[0]].filter(Boolean).join('').toUpperCase() : 'U';
const showAdmin = user?.role === 'ADMIN';

return (
  <aside style={{
    width: 260, height: '100vh', position: 'fixed', left: 0, top: 0,
    background: 'var(--c-card)', borderRight: '1px solid var(--c-border)',
    display: 'flex', flexDirection: 'column', overflowY: 'auto', zIndex: 50
  }}>
    <div style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 36, height: 36, background: 'var(--c-brand-glow)',
        border: '1px solid rgba(59,130,246,0.3)', borderRadius: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: 'var(--c-brand)' }}>G</span>
      </div>
      <div>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: 'var(--c-t1)' }}>GUARDIA</p>
        <p style={{ fontSize: 10, color: 'var(--c-t3)' }}>Fleet Intelligence</p>
      </div>
    </div>

    <div style={{ borderBottom: '1px solid var(--c-border)', margin: '0 16px' }} />

    <div style={{
      padding: '14px 20px 6px', fontSize: 10, color: 'var(--c-t3)',
      fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em'
    }}>
      Navigation
    </div>

    <nav style={{ flex: 1, paddingTop: 6 }}>
      {navItems.map((item) => {
        if (item.admin && !showAdmin) return null;
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              display: 'flex', margin: '2px 10px', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: isActive ? '0 9px 9px 0' : 9,
              textDecoration: 'none', fontSize: 13, fontWeight: 500,
              background: isActive ? 'var(--c-brand-glow)' : 'transparent',
              color: isActive ? 'var(--c-brand)' : 'var(--c-t2)',
              borderLeft: isActive ? '3px solid var(--c-brand)' : '3px solid transparent',
            })}
          >
            <Icon size={17} style={{ flexShrink: 0 }} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>

    <div style={{ marginTop: 'auto', borderTop: '1px solid var(--c-border)', padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'var(--c-elevated)', border: '1px solid var(--c-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--c-brand)'
        }}>
          {initials}
        </div>
        <div>
          <div style={{ fontSize: 13, color: 'var(--c-t1)', fontWeight: 600 }}>{displayName}</div>
          <span className="g-badge g-badge-brand">{user?.role || 'USER'}</span>
        </div>
      </div>
      <button
        onClick={() => { logout(); navigate('/'); }}
        style={{
          display: 'flex', alignItems: 'center', gap: 8, color: 'var(--c-t3)',
          width: '100%', background: 'none', border: 'none', padding: '8px 4px',
          cursor: 'pointer', marginTop: 8, fontSize: 13, textAlign: 'left'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--c-high)'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--c-t3)'}
      >
        <LogOut size={16} />
        <span>Déconnexion</span>
      </button>
    </div>
  </aside>
  );
}
