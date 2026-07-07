import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import Spinner from '../components/Spinner';
import { SINISTRES } from '../data/mock';
import { formatDate } from '../utils/date';
import { Eye, Pencil, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_SIZE = 5;

export default function SinistreListPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statut, setStatut] = useState('all');
  const [type, setType] = useState('all');
  const [gravite, setGravite] = useState('all');
  const [page, setPage] = useState(1);

const filtered = SINISTRES.filter((s) => {
  if (search && !(`${s.ref} ${s.chauffeur} ${s.lieu} ${s.ville}`).toLowerCase().includes(search.toLowerCase())) return false;
  if (statut !== 'all' && s.statut !== statut) return false;
  if (type !== 'all' && s.type !== type) return false;
  if (gravite !== 'all' && s.gravite !== gravite) return false;
  return true;
});

const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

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
      <PageHeader
        title="Sinistres"
        action={
          <button className="g-btn-primary" onClick={() => navigate('/sinistres/nouveau')}>
            <Plus size={16} /> Nouveau
          </button>
        }
      />

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input className="g-input" placeholder="Rechercher..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} style={{ maxWidth: 260 }} />
        <select className="g-input" value={statut} onChange={(e) => { setStatut(e.target.value); setPage(1); }} style={{ width: 150 }}>
          <option value="all">Tous statuts</option>
          <option value="NOUVEAU">Nouveau</option>
          <option value="EN_COURS">En cours</option>
          <option value="RESOLU">Résolu</option>
          <option value="REJETE">Rejeté</option>
        </select>
        <select className="g-input" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} style={{ width: 160 }}>
          <option value="all">Tous types</option>
          <option value="Collision">Collision</option>
          <option value="Vol partiel">Vol partiel</option>
          <option value="Bris glace">Bris de glace</option>
          <option value="Dommage tiers">Dommage tiers</option>
        </select>
        <select className="g-input" value={gravite} onChange={(e) => { setGravite(e.target.value); setPage(1); }} style={{ width: 150 }}>
          <option value="all">Toutes gravités</option>
          <option value="Critique">Critique</option>
          <option value="Grave">Grave</option>
          <option value="Modérée">Modérée</option>
          <option value="Faible">Faible</option>
        </select>
      </div>

      <div className="g-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="g-table">
            <thead>
              <tr>
                <th>Réf</th>
                <th>Chauffeur</th>
                <th>Date</th>
                <th>Type</th>
                <th>Gravité</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.id}>
                  <td><span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--c-brand)', fontSize: 12 }}>{s.ref}</span></td>
                  <td>{s.chauffeur}</td>
                  <td>{formatDate(s.date)}</td>
                  <td>{s.type}</td>
                  <td>{s.gravite}</td>
                  <td><StatusBadge statut={s.statut} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/sinistres/${s.id}`} style={{ color: 'var(--c-brand)', display: 'flex' }}><Eye size={15} /></Link>
                      <button style={{ background: 'transparent', border: 'none', color: 'var(--c-t2)', cursor: 'pointer', display: 'flex' }}><Pencil size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div style={{ padding: 40, textAlign: 'center', color: 'var(--c-t3)', fontSize: 13 }}>Aucun sinistre trouvé.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid var(--c-border)' }}>
          <div style={{ fontSize: 12, color: 'var(--c-t3)' }}>{filtered.length} résultat(s)</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button className="g-btn-ghost" style={{ padding: '6px 10px' }} disabled={page <= 1} onClick={() => setPage((p) => p - 1)}><ChevronLeft size={14} /></button>
            <span style={{ fontSize: 12, color: 'var(--c-t2)' }}>{page} / {totalPages}</span>
            <button className="g-btn-ghost" style={{ padding: '6px 10px' }} disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>
      </div>
  );
}
