import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/Spinner';
import { CHAUFFEURS } from '../data/mock';
import { getRiskColor, getRiskLabel } from '../utils/risk';
import { Grid2x2, List, Search } from 'lucide-react';

export default function ChauffeurListPage() {
const [loading, setLoading] = useState(true);
const [view, setView] = useState('cards');
const [search, setSearch] = useState('');
const [riskFilter, setRiskFilter] = useState('all');

const stats = {
  total: CHAUFFEURS.filter((c) => c.actif).length,
  haut: CHAUFFEURS.filter((c) => c.actif && c.score >= 70).length,
  modere: CHAUFFEURS.filter((c) => c.actif && c.score >= 40 && c.score < 70).length,
  faible: CHAUFFEURS.filter((c) => c.actif && c.score < 40).length,
};

const filtered = CHAUFFEURS.filter((c) => {
  if (!search) return true;
  const q = search.toLowerCase();
  return `${c.prenom} ${c.nom} ${c.vehicule}`.toLowerCase().includes(q);
}).filter((c) => {
  if (riskFilter === 'all') return true;
  if (riskFilter === 'haut') return c.score >= 70;
  if (riskFilter === 'modere') return c.score >= 40 && c.score < 70;
  return c.score < 40;
});

useEffect(() => {
  const t = setTimeout(() => setLoading(false), 600);
  return () => clearTimeout(t);
}, []);

if (loading) {
  return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
  );
}

return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <PageHeader title="Chauffeurs" />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <span className="g-badge g-badge-info" style={{ padding: '6px 12px', fontSize: 12 }}>Total actifs : {stats.total}</span>
        <span className="g-badge g-badge-high" style={{ padding: '6px 12px', fontSize: 12 }}>Haut risque : {stats.haut}</span>
        <span className="g-badge g-badge-med" style={{ padding: '6px 12px', fontSize: 12 }}>Modéré : {stats.modere}</span>
        <span className="g-badge g-badge-low" style={{ padding: '6px 12px', fontSize: 12 }}>Faible : {stats.faible}</span>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 300 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--c-t3)' }} />
          <input className="g-input" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 32 }} />
        </div>
        <select className="g-input" value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} style={{ width: 160 }}>
          <option value="all">Tous risques</option>
          <option value="haut">Haut risque</option>
          <option value="modere">Risque modéré</option>
          <option value="faible">Faible risque</option>
        </select>
        <button className={view === 'cards' ? 'g-btn-primary' : 'g-btn-ghost'} style={{ padding: '9px 11px' }} onClick={() => setView('cards')}><Grid2x2 size={15} /></button>
        <button className={view === 'list' ? 'g-btn-primary' : 'g-btn-ghost'} style={{ padding: '9px 11px' }} onClick={() => setView('list')}><List size={15} /></button>
      </div>

      {view === 'cards' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {filtered.map((c) => {
            const initials = `${c.prenom?.[0] || ''}${c.nom?.[0] || ''}`.toUpperCase();
            return (
              <Link key={c.id} to={`/chauffeurs/${c.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <div className="g-card" style={{ transition: 'transform .15s' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'var(--c-elevated)', border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-brand)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16 }}>
                      {initials}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, color: 'var(--c-t1)', fontWeight: 700 }}>{c.prenom} {c.nom}</div>
                      <div style={{ fontSize: 11, color: '#475569' }}>{c.vehicule}</div>
                    </div>
                    <span className={`g-badge ${c.score >= 70 ? 'g-badge-high' : c.score >= 40 ? 'g-badge-med' : 'g-badge-low'}`}>{c.score}%</span>
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <div style={{ width: '100%', height: 5, background: 'var(--c-elevated)', borderRadius: 3 }}>
                      <div style={{ width: `${Math.min(c.score, 100)}%`, height: '100%', background: getRiskColor(c.score), borderRadius: 3, transition: 'width .4s' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--c-t3)', marginTop: 6 }}>
                      <span>Score risque</span>
                      <span style={{ color: 'var(--c-t1)', fontWeight: 600 }}>{getRiskLabel(c.score)}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: '#475569' }}>{c.sinistres} sinistre(s)</span>
                    <span className="g-btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}>Voir profil →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="g-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="g-table">
            <thead>
              <tr>
                <th>Chauffeur</th>
                <th>Véhicule</th>
                <th>Depuis</th>
                <th>Sinistres</th>
                <th>Score IA</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 600 }}>{c.prenom} {c.nom}</td>
                  <td>{c.vehicule}</td>
                  <td>{c.depuis}</td>
                  <td>{c.sinistres}</td>
                  <td><span className={`g-badge ${c.score >= 70 ? 'g-badge-high' : c.score >= 40 ? 'g-badge-med' : 'g-badge-low'}`}>{c.score}%</span></td>
                  <td><Link to={`/chauffeurs/${c.id}`} style={{ color: 'var(--c-brand)', fontSize: 12 }}>Voir →</Link></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--c-t3)' }}>Aucun chauffeur trouvé.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      </div>
  );
}
