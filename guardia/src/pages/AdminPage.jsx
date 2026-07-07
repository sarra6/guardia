import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/Spinner';
import Modal from '../components/Modal';
import { MOCK_CREDENTIALS } from '../data/mock';
import { UserPlus, ShieldAlert, Trash2 } from 'lucide-react';

const auditLogs = [
  { id: 1, user: 'admin@guardia.tn', action: 'Connexion', ip: '197.10.22.5', date: '2025-06-14 09:12' },
  { id: 2, user: 'gestionnaire@guardia.tn', action: 'Création sinistre GRD-007', ip: '197.10.22.8', date: '2025-06-14 09:45' },
  { id: 3, user: 'admin@guardia.tn', action: 'Modification seuil IA', ip: '197.10.22.5', date: '2025-06-13 17:02' },
  { id: 4, user: 'chauffeur@guardia.tn', action: 'Déconnexion', ip: '197.10.22.12', date: '2025-06-13 16:58' },
  { id: 5, user: 'gestionnaire@guardia.tn', action: 'Export PDF', ip: '197.10.22.8', date: '2025-06-12 11:30' },
];

export default function AdminPage() {
const [loading, setLoading] = useState(true);
const [tab, setTab] = useState('users');
const [users, setUsers] = useState(MOCK_CREDENTIALS.map((c, i) => ({ ...c, id: i + 1, actif: i === 0 ? true : true })));
const [createOpen, setCreateOpen] = useState(false);
const [newUser, setNewUser] = useState({ nom: '', prenom: '', email: '', role: 'GESTIONNAIRE', password: '' });

useEffect(() => {
  const t = setTimeout(() => setLoading(false), 600);
  return () => clearTimeout(t);
}, []);

if (loading) {
  return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
  );
}

const toggleActif = (id) => setUsers((u) => u.map((x) => x.id === id ? { ...x, actif: !x.actif } : x));

const addUser = () => {
  if (!newUser.nom || !newUser.email || !newUser.password) return;
  setUsers((u) => [...u, { ...newUser, id: Date.now(), actif: true }]);
  MOCK_CREDENTIALS.push({ email: newUser.email, password: newUser.password, role: newUser.role, prenom: newUser.prenom, nom: newUser.nom });
  setNewUser({ nom: '', prenom: '', email: '', role: 'GESTIONNAIRE', password: '' });
  setCreateOpen(false);
};

return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <PageHeader
        title="Administration"
        action={
          { users: (
            <button className="g-btn-primary" onClick={() => setCreateOpen(true)}><UserPlus size={14} /> Nouvel utilisateur</button>
          ), logs: null, settings: null }[tab]
        }
      />

      <div style={{ display: 'flex', gap: 8 }}>
        {['users', 'logs', 'settings'].map((t) => (
          <button key={t} className={tab === t ? 'g-btn-primary' : 'g-btn-ghost'} onClick={() => setTab(t)}>{t === 'users' ? 'Utilisateurs' : t === 'logs' ? 'Logs d’audit' : 'Paramètres'}</button>
        ))}
      </div>

      {tab === 'users' && (
        <div className="g-card">
          <table className="g-table">
            <thead>
              <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Statut</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.prenom} {u.nom}</td>
                  <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'var(--c-brand)' }}>{u.email}</td>
                  <td><span className="g-badge g-badge-brand">{u.role}</span></td>
                  <td>
                    <span className={`g-badge ${u.actif ? 'g-badge-low' : 'g-badge-high'}`}>{u.actif ? 'Actif' : 'Inactif'}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button className="g-btn-ghost" style={{ padding: '5px 10px', fontSize: 11 }} onClick={() => toggleActif(u.id)}>{u.actif ? 'Désactiver' : 'Activer'}</button>
                      <button className="g-btn-ghost" style={{ padding: '5px 10px', fontSize: 11, color: '#EF4444' }}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'logs' && (
        <div className="g-card">
          <table className="g-table">
            <thead>
              <tr><th>Utilisateur</th><th>Action</th><th>IP</th><th>Date</th></tr>
            </thead>
            <tbody>
              {auditLogs.map((l) => (
                <tr key={l.id}>
                  <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'var(--c-brand)' }}>{l.user}</td>
                  <td>{l.action}</td>
                  <td>{l.ip}</td>
                  <td style={{ fontSize: 12, color: '#475569' }}>{l.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'settings' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><ShieldAlert size={14} /> Seuils IA</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[{ label: 'Seuil haut risque', value: 70 }, { label: 'Seuil modéré', value: 40 }, { label: 'Seuil faible', value: 20 }].map((s) => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                  <span>{s.label}</span>
                  <input className="g-input" type="number" value={s.value} style={{ width: 100, padding: '8px 10px' }} />
                </div>
              ))}
            </div>
          </div>
          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Notifications</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Alertes critiques', 'Alertes modérées', 'Rapports hebdomadaires', 'Maintenance système'].map((n) => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                  <span>{n}</span>
                  <input type="checkbox" defaultChecked />
                </div>
              ))}
            </div>
          </div>
          <div className="g-card" style={{ gridColumn: '1 / -1' }}>
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Catégories de sinistres</h3>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['Collision', 'Vol partiel', 'Bris de glace', 'Dommage tiers', 'Incendie', 'Inondation'].map((c) => (
                <span key={c} className="g-badge g-badge-info" style={{ padding: '6px 12px', fontSize: 12 }}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Nouvel utilisateur" size="sm" footer={
        <>
          <button className="g-btn-ghost" onClick={() => setCreateOpen(false)}>Annuler</button>
          <button className="g-btn-primary" onClick={addUser}>Créer</button>
        </>
      }>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label className="g-label">Nom complet</label>
            <input className="g-input" value={newUser.nom} onChange={(e) => setNewUser({ ...newUser, nom: e.target.value })} />
          </div>
          <div>
            <label className="g-label">Prénom</label>
            <input className="g-input" value={newUser.prenom} onChange={(e) => setNewUser({ ...newUser, prenom: e.target.value })} />
          </div>
          <div>
            <label className="g-label">Email</label>
            <input className="g-input" type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
          </div>
          <div>
            <label className="g-label">Rôle</label>
            <select className="g-input" value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
              <option value="ADMIN">ADMIN</option>
              <option value="GESTIONNAIRE">GESTIONNAIRE</option>
              <option value="CHAUFFEUR">CHAUFFEUR</option>
            </select>
          </div>
          <div>
            <label className="g-label">Mot de passe</label>
            <input className="g-input" type="password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
          </div>
        </div>
      </Modal>
      </div>
  );
}
