import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { MOCK_USER } from '../data/mock';
import { User, Mail, Shield, Bell } from 'lucide-react';

export default function ProfilePage() {
const { user } = useAuth();
const [loading, setLoading] = useState(true);
const [form, setForm] = useState(() => {
  const u = user || MOCK_USER;
  return {
    prenom: u.prenom || '',
    nom: u.nom || '',
    email: u.email || '',
    tel: '+216 00 000 000'
  };
});
const [pwd, setPwd] = useState({ current: '', new: '', confirm: '' });
const [notifs, setNotifs] = useState({ critiques: true, moderes: true, rapports: false, updates: false });
const [activeTab, setActiveTab] = useState('infos');

useEffect(() => {
  const t = setTimeout(() => setLoading(false), 600);
  return () => clearTimeout(t);
}, []);

const strength = () => {
  const v = pwd.new;
  if (!v) return '';
  if (v.length < 6) return { label: 'Faible', color: '#EF4444', cls: 'g-badge-high' };
  if (v.length < 10) return { label: 'Moyen', color: '#F59E0B', cls: 'g-badge-med' };
  return { label: 'Fort', color: '#10B981', cls: 'g-badge-low' };
};
const s = strength();

  if (loading) {
   return (
       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
   );
  }

const displayRole = user?.role || MOCK_USER.role;
const displayName = [form.prenom, form.nom].filter(Boolean).join(' ') || MOCK_USER.nom;

return (
    <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <PageHeader title="Profil" />

      <div className="g-card" style={{ textAlign: 'center', padding: '28px 22px' }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%', background: 'var(--c-elevated)',
          border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: 'var(--c-brand)', fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700, fontSize: 24, margin: '0 auto 14px'
        }}>
          {form.prenom?.[0]}{form.nom?.[0]}
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: 'var(--c-t1)' }}>{displayName}</div>
        <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>{form.email}</div>
        <div style={{ marginTop: 8 }}><span className="g-badge g-badge-brand">{displayRole}</span></div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {['infos', 'securite', 'notifications'].map((t) => (
          <button key={t} className={activeTab === t ? 'g-btn-primary' : 'g-btn-ghost'} onClick={() => setActiveTab(t)} style={{ fontSize: 12 }}>
            {t === 'infos' ? 'Informations' : t === 'securite' ? 'Sécurité' : 'Notifications'}
          </button>
        ))}
      </div>

      {activeTab === 'infos' && (
        <div className="g-card">
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><User size={14} /> Informations personnelles</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label className="g-label">Prénom</label>
              <input className="g-input" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} />
            </div>
            <div>
              <label className="g-label">Nom</label>
              <input className="g-input" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="g-label">Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={14} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--c-t3)' }} />
                <input className="g-input" value={form.email} disabled style={{ paddingLeft: 32, opacity: .8 }} />
              </div>
              <div style={{ fontSize: 10, color: '#475569', marginTop: 4 }}>L’email ne peut pas être modifié.</div>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="g-label">Téléphone</label>
              <input className="g-input" value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} />
            </div>
          </div>
          <div style={{ marginTop: 14, textAlign: 'right' }}>
            <button className="g-btn-primary" onClick={() => alert('Profil enregistré')}>Enregistrer</button>
          </div>
        </div>
      )}

      {activeTab === 'securite' && (
        <div className="g-card">
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><Shield size={14} /> Changer le mot de passe</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label className="g-label">Mot de passe actuel</label>
              <input className="g-input" type="password" value={pwd.current} onChange={(e) => setPwd({ ...pwd, current: e.target.value })} />
            </div>
            <div>
              <label className="g-label">Nouveau mot de passe</label>
              <input className="g-input" type="password" value={pwd.new} onChange={(e) => setPwd({ ...pwd, new: e.target.value })} />
              {s && <div style={{ marginTop: 6 }}><span className={`g-badge ${s.cls}`}>{s.label}</span></div>}
            </div>
            <div>
              <label className="g-label">Confirmer le mot de passe</label>
              <input className="g-input" type="password" value={pwd.confirm} onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <button className="g-btn-primary" onClick={() => alert('Mot de passe modifié')}>Mettre à jour</button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="g-card">
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><Bell size={14} /> Préférences notifications</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { key: 'critiques', label: 'Alertes critiques' },
              { key: 'moderes', label: 'Alertes modérées' },
              { key: 'rapports', label: 'Rapports hebdomadaires' },
              { key: 'updates', label: 'Mises à jour produit' },
            ].map((n) => (
              <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--c-elevated)', border: '1px solid var(--c-border)', borderRadius: 9, padding: '10px 14px', fontSize: 13, color: '#94A3B8' }}>
                <span>{n.label}</span>
                <input type="checkbox" checked={notifs[n.key]} onChange={(e) => setNotifs({ ...notifs, [n.key]: e.target.checked })} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
