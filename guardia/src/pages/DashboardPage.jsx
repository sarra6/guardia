import { useState, useEffect } from 'react';
import KPICard from '../components/KPICard';
import StatusBadge from '../components/StatusBadge';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/Spinner';
import { SINISTRES, CHAUFFEURS, MONTHLY_DATA, TYPE_DATA } from '../data/mock';
import { formatDate } from '../utils/date';
import { formatCurrency } from '../utils/currency';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, PieChart, Pie, Cell, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FileWarning, Clock, CheckCircle, TrendingUp } from 'lucide-react';

const tooltipStyle = {
  contentStyle: { background: '#1C2333', border: '1px solid #2D4059', borderRadius: 8, color: '#F1F5F9' },
};

export default function DashboardPage() {
const [loading, setLoading] = useState(true);
const navigate = useNavigate();

const totalSinistres = SINISTRES.length;
const enCours = SINISTRES.filter((s) => s.statut === 'EN_COURS').length;
const resolus = SINISTRES.filter((s) => s.statut === 'RESOLU').length;
const coutTotal = SINISTRES.reduce((a, b) => a + b.cout, 0);

const topChauffeurs = [...CHAUFFEURS]
  .sort((a, b) => b.score - a.score)
  .slice(0, 5);

const derniersSinistres = [...SINISTRES]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 5);

const alertesPredictives = [
  { nom: 'Ahmed Trabelsi', message: '3 sinistres suspects détectés sur les 6 derniers mois.', score: 94 },
  { nom: 'Ali Mansouri', message: 'Augmentation de la fréquence : 2 sinistres en 14 jours.', score: 74 },
  { nom: 'Youssef Hammami', message: 'Zone géographique à risque élevé identifiée (Kairouan).', score: 63 },
];

useEffect(() => {
  const t = setTimeout(() => setLoading(false), 600);
  return () => clearTimeout(t);
}, []);

if (loading) {
  return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <Spinner />
      </div>
  );
}

return (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <PageHeader
        title="Tableau de bord"
        action={
          <button className="g-btn-primary" onClick={() => navigate('/sinistres/nouveau')}>
            + Nouveau sinistre
          </button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
        <KPICard label="Sinistres ce mois" value={totalSinistres} icon={FileWarning} color="#3B82F6" trend />
        <KPICard label="En cours" value={enCours} icon={Clock} color="#F59E0B" />
        <KPICard label="Résolus" value={resolus} icon={CheckCircle} color="#10B981" />
        <KPICard label="Coût total" value={formatCurrency(coutTotal)} icon={TrendingUp} color="#EF4444" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 18 }}>
        <div className="g-card">
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', margin: '0 0 14px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Évolution mensuelle</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MONTHLY_DATA}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="30%" stopColor="#3B82F6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--c-border)" strokeDasharray="4 4" />
              <XAxis dataKey="mois" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Area type="monotone" dataKey="sinistres" stroke="#3B82F6" strokeWidth={2} fill="url(#grad)" name="Sinistres" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="g-card-ai">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="g-ai-tag">✦ IA</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 700, color: 'var(--c-t1)' }}>Top Risques</span>
            </div>
          </div>
          {topChauffeurs.map((c) => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', background: 'var(--c-elevated)',
                border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: 'var(--c-brand)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 11
              }}>
                {c.prenom[0]}{c.nom[0]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: 'var(--c-t1)', fontWeight: 600 }}>{c.prenom} {c.nom}</div>
                <div style={{ width: '100%', height: 5, background: 'var(--c-elevated)', borderRadius: 3, marginTop: 6 }}>
                  <div style={{ width: `${Math.min(c.score, 100)}%`, height: '100%', background: c.score >= 70 ? '#EF4444' : c.score >= 40 ? '#F59E0B' : '#10B981', borderRadius: 3 }} />
                </div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: c.score >= 70 ? '#EF4444' : c.score >= 40 ? '#F59E0B' : '#10B981' }}>{c.score}%</span>
            </div>
          ))}
          <button className="g-btn-ghost" style={{ width: '100%', marginTop: 6 }} onClick={() => navigate('/chauffeurs')}>Voir tous →</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <div className="g-card">
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', margin: '0 0 14px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Répartition par Type</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={TYPE_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value" stroke="none">
                {TYPE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="g-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Derniers sinistres</h3>
            <button className="g-btn-ghost" style={{ padding: '5px 12px' }} onClick={() => navigate('/sinistres')}>Voir tous →</button>
          </div>
          <table className="g-table">
            <thead>
              <tr>
                <th>Réf</th>
                <th>Chauffeur</th>
                <th>Date</th>
                <th>Type</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {derniersSinistres.map((s) => (
                <tr key={s.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/sinistres/${s.id}`)}>
                  <td><span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--c-brand)', fontSize: 12 }}>{s.ref}</span></td>
                  <td>{s.chauffeur}</td>
                  <td>{formatDate(s.date)}</td>
                  <td>{s.type}</td>
                  <td><StatusBadge statut={s.statut} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="g-card-ai">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span className="g-ai-tag">✦ IA</span>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 700, color: 'var(--c-t1)', marginLeft: 10 }}>Alertes Prédictives</span>
        </div>

        <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }}>
          {alertesPredictives.map((a) => (
            <div key={a.nom} style={{
              flex: '1 1 260px', minWidth: 220, background: 'var(--c-elevated)',
              borderRadius: 10, padding: 14, borderLeft: `3px solid ${a.score >= 70 ? '#EF4444' : a.score >= 40 ? '#F59E0B' : '#10B981'}`
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 16 }}>⚠</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--c-t1)' }}>{a.nom}</span>
              </div>
              <p style={{ fontSize: 11, color: '#94A3B8', lineHeight: 1.6, margin: '0 0 10px' }}>{a.message}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`g-badge ${a.score >= 70 ? 'g-badge-high' : a.score >= 40 ? 'g-badge-med' : 'g-badge-low'}`}>{a.score}% risque</span>
                <button className="g-btn-ghost" style={{ padding: '5px 10px' }} onClick={() => navigate(`/chauffeurs`)}>Voir →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
  );
}
