import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Search, Bell, ChevronDown, Sun, Moon, X } from 'lucide-react';

const notifications = [
  { id: 1, text: 'Sinistre GRD-003 marqué suspect par l’IA', time: '2 min', read: false },
  { id: 2, text: 'Nouvelle alerte risque chauffer Ahmed T.', time: '18 min', read: false },
  { id: 3, text: 'Rapport mensuel disponible', time: '1h', read: true },
];

export default function Header({ title }) {
const { user, logout } = useAuth();
const { theme, toggleTheme } = useTheme();
const navigate = useNavigate();
const location = useLocation();
const [open, setOpen] = useState(false);
const [searchOpen, setSearchOpen] = useState(false);
const [notifOpen, setNotifOpen] = useState(false);
const dropdownRef = useRef(null);
const searchRef = useRef(null);
const notifRef = useRef(null);

const displayName = user ? [user.prenom, user.nom].filter(Boolean).join(' ') : 'Utilisateur';
const initials = user ? [user.prenom?.[0], user.nom?.[0]].filter(Boolean).join('').toUpperCase() : 'U';

useEffect(() => {
  const handleClick = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpen(false);
    if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
  };
  document.addEventListener('mousedown', handleClick);
  return () => document.removeEventListener('mousedown', handleClick);
}, []);

return (
  <header style={{
    height: searchOpen ? 92 : 64, background: 'var(--c-bg)', borderBottom: '1px solid var(--c-border)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 32px', position: 'sticky', top: 0, zIndex: 40, transition: 'height .2s'
  }}>
    <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 17, color: 'var(--c-t1)', margin: 0 }}>
      {title}
    </h1>

    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <button
        onClick={toggleTheme}
        style={{
          width: 36, height: 36, borderRadius: 9, background: 'var(--c-card)',
          border: '1px solid var(--c-border)', color: 'var(--c-t2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
        }}
        title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
      >
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {searchOpen && (
          <input
            ref={searchRef}
            autoFocus
            placeholder="Rechercher..."
            className="g-input"
            style={{
              width: 260, padding: '8px 12px', fontSize: 13,
              borderRight: 'none', borderRadius: '9px 0 0 9px'
            }}
          />
        )}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          style={{
            width: 36, height: 36, borderRadius: searchOpen ? '0 9px 9px 0' : 9,
            background: 'var(--c-card)',
            border: '1px solid var(--c-border)', color: 'var(--c-t2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
          }}
          title="Rechercher"
        >
          <Search size={16} />
        </button>
      </div>

      <div ref={notifRef} style={{ position: 'relative' }}>
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          style={{
            width: 36, height: 36, borderRadius: 9, background: 'var(--c-card)',
            border: '1px solid var(--c-border)', color: 'var(--c-t2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
          }}
          title="Notifications"
        >
          <Bell size={16} />
          {notifications.some((n) => !n.read) && (
            <span style={{
              position: 'absolute', top: -4, right: -4, width: 16, height: 16,
              borderRadius: '50%', background: '#EF4444', color: '#fff',
              fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {notifications.filter((n) => !n.read).length}
            </span>
          )}
        </button>

        {notifOpen && (
          <div style={{
            position: 'absolute', right: 0, top: 46, width: 320,
            background: 'var(--c-card)', border: '1px solid var(--c-border)',
            borderRadius: 12, boxShadow: '0 10px 40px rgba(0,0,0,.35)', zIndex: 50, overflow: 'hidden'
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: 'var(--c-t1)' }}>Notifications</span>
              <button
                onClick={() => { setNotifOpen(false); }}
                style={{ background: 'transparent', border: 'none', color: 'var(--c-t3)', cursor: 'pointer', display: 'flex' }}
              >
                <X size={14} />
              </button>
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
              {notifications.map((n) => (
                <div key={n.id} style={{
                  padding: '10px 16px', borderBottom: '1px solid var(--c-border)',
                  background: n.read ? 'transparent' : 'var(--c-brand-glow)',
                  cursor: 'pointer'
                }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--c-elevated)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = n.read ? 'transparent' : 'var(--c-brand-glow)'}
                >
                  <div style={{ fontSize: 12, color: 'var(--c-t1)', lineHeight: 1.5 }}>{n.text}</div>
                  <div style={{ fontSize: 10, color: 'var(--c-t3)', marginTop: 4 }}>{n.time}</div>
                </div>
              ))}
              {notifications.length === 0 && (
                <div style={{ padding: 24, textAlign: 'center', fontSize: 12, color: 'var(--c-t3)' }}>Aucune notification</div>
              )}
            </div>
          </div>
        )}
      </div>

      <div ref={dropdownRef} style={{ position: 'relative' }}>
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, background: 'transparent',
            border: '1px solid var(--c-border)', borderRadius: 9, padding: '5px 10px',
            cursor: 'pointer', color: 'var(--c-t1)'
          }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: '50%', background: 'var(--c-elevated)',
            border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700, fontSize: 13, color: 'var(--c-brand)'
          }}>
            {initials}
          </div>
          <span style={{ fontSize: 13, fontWeight: 500 }}>{displayName}</span>
          <ChevronDown size={14} />
        </button>

        {open && (
          <div style={{
            position: 'absolute', right: 0, top: 50, width: 180,
            background: 'var(--c-card)', border: '1px solid var(--c-border)',
            borderRadius: 10, boxShadow: '0 10px 40px rgba(0,0,0,.4)', zIndex: 50, overflow: 'hidden'
          }}>
            <button
              onClick={() => { setOpen(false); navigate('/profil'); }}
              style={{
                width: '100%', textAlign: 'left', padding: '9px 14px', background: 'transparent',
                border: 'none', color: 'var(--c-t1)', fontSize: 13, cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--c-elevated)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              Profil
            </button>
            <button
              onClick={() => { setOpen(false); logout(); }}
              style={{
                width: '100%', textAlign: 'left', padding: '9px 14px', background: 'transparent',
                border: 'none', color: '#EF4444', fontSize: 13, cursor: 'pointer', borderTop: '1px solid var(--c-border)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,.08)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              Déconnexion
            </button>
          </div>
        )}
      </div>
    </div>
  </header>
  );
}
