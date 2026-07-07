import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { CHAUFFEURS, SINISTRES } from '../data/mock';
import { formatDate } from '../utils/date';
import { formatCurrency } from '../utils/currency';
import RiskGauge from '../components/RiskGauge';
import AICard from '../components/AICard';
import StatusBadge from '../components/StatusBadge';
import DocumentViewer from '../components/DocumentViewer';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, LineChart, Line, Legend, PieChart, Pie, Cell } from 'recharts';
import { Phone, Car, Calendar, MapPin, FileText } from 'lucide-react';

const tooltipStyle = {
  contentStyle: { background: '#1C2333', border: '1px solid #2D4059', borderRadius: 8, color: '#F1F5F9' },
};

const monthly = [
  { mois: 'Jan', sinistres: 2, cout: 3400 },
  { mois: 'Fév', sinistres: 0, cout: 0 },
  { mois: 'Mar', sinistres: 1, cout: 1200 },
  { mois: 'Avr', sinistres: 0, cout: 0 },
  { mois: 'Mai', sinistres: 1, cout: 2800 },
  { mois: 'Jun', sinistres: 1, cout: 1500 },
];

const typeBreakdown = [
  { name: 'Collision', value: 3, fill: '#3B82F6' },
  { name: 'Vol partiel', value: 1, fill: '#F59E0B' },
  { name: 'Autre', value: 1, fill: '#10B981' },
];

const TAB_ITEMS = ['Sinistres', 'Statistiques', 'Analyse IA', 'Documents'];

export default function ChauffeurProfilePage() {
const { id } = useParams();
const [loading, setLoading] = useState(true);
const [active, setActive] = useState(TAB_ITEMS[0]);
const [ch, setCh] = useState(null);
const [docOpen, setDocOpen] = useState(false);
const [selectedDoc, setSelectedDoc] = useState('');

useEffect(() => {
  const t = setTimeout(() => {
    const found = CHAUFFEURS.find((c) => String(c.id) === String(id));
    setCh(found ? { ...found } : CHAUFFEURS[0]);
    setLoading(false);
  }, 600);
  return () => clearTimeout(t);
}, [id]);

if (loading) {
  return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
  );
}

const chauffeurSinistres = SINISTRES.filter((s) => s.chauffeurId === ch.id).sort((a, b) => new Date(b.date) - new Date(a.date));

return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Link to="/chauffeurs" className="g-btn-ghost" style={{ padding: '8px 10px', display: 'inline-flex' }}>{'←'} Retour</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '40% 60%', gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="g-card" style={{ textAlign: 'center' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--c-elevated)', border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-brand)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 24, margin: '0 auto 14px' }}>
              {ch.prenom[0]}{ch.nom[0]}
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: 'var(--c-t1)' }}>{ch.prenom} {ch.nom}</div>
            <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>{ch.vehicule}</div>
            <div style={{ marginTop: 14 }}>
              <RiskGauge score={ch.score} size="lg" />
            </div>
          </div>

          <div className="g-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Téléphone', value: ch.tel, icon: Phone },
                { label: 'Depuis', value: formatDate(ch.depuis), icon: Calendar },
                { label: 'Véhicule', value: ch.vehicule, icon: Car },
                { label: 'Localisation', value: `${ch.lat.toFixed(2)}, ${ch.lng.toFixed(2)}`, icon: MapPin },
              ].map((f) => (
                <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: '#94A3B8' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--c-elevated)', border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-brand)' }}><f.icon size={14} /></div>
                  <div>
                    <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, textTransform: 'uppercase' }}>{f.label}</div>
                    <div style={{ color: 'var(--c-t1)', fontWeight: 600 }}>{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            {TAB_ITEMS.map((t) => (
              <button key={t} className={active === t ? 'g-btn-primary' : 'g-btn-ghost'} style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => setActive(t)}>{t}</button>
            ))}
          </div>

          {active === 'Sinistres' && (
            <div className="g-card">
              <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Sinistres ({chauffeurSinistres.length})</h3>
              <table className="g-table">
                <thead>
                  <tr>
                    <th>Réf</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Gravité</th>
                    <th>Coût</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {chauffeurSinistres.map((s) => (
                    <tr key={s.id}>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--c-brand)' }}>{s.ref}</td>
                      <td>{formatDate(s.date)}</td>
                      <td>{s.type}</td>
                      <td>{s.gravite}</td>
                      <td>{formatCurrency(s.cout)}</td>
                      <td><StatusBadge statut={s.statut} /></td>
                    </tr>
                  ))}
                  {chauffeurSinistres.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 30, color: 'var(--c-t3)' }}>Aucun sinistre</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {active === 'Statistiques' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="g-card">
                <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Évolution 6 mois</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={monthly}>
                    <CartesianGrid stroke="var(--c-border)" strokeDasharray="4 4" />
                    <XAxis dataKey="mois" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip {...tooltipStyle} />
                    <Bar dataKey="sinistres" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="g-card">
                <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Répartition types</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={typeBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value" stroke="none">
                      {typeBreakdown.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip {...tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {active === 'Analyse IA' && (
            <AICard tag="IA" title="Analyse prédictive">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={monthly}>
                  <CartesianGrid stroke="var(--c-border)" strokeDasharray="3 3" />
                  <XAxis dataKey="mois" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip {...tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
                  <Line type="monotone" dataKey="sinistres" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} name="Sinistres" />
                  <Line type="monotone" dataKey="cout" stroke="#EF4444" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 4 }} name="Coût (DT)" />
                </LineChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
                {['Limiter les trajets nocturnes (22h-05h).', 'Prévoir un contrôle technique tous les 3 mois.', 'Réviser le contrat d’assurance avec franchise réduite.'].map((rec) => (
                  <div key={rec} style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)', borderRadius: 9, padding: '10px 14px', fontSize: 12, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 14 }}>💡</span>
                    {rec}
                  </div>
                ))}
              </div>
            </AICard>
          )}

          {active === 'Documents' && (
            <div className="g-card">
              <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Documents</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {['Permis_conduire.pdf', ' Assurance.pdf', 'Carte_grise.pdf', 'Visite_technique.pdf', 'Photo_vehicule.jpg', 'Contrat_travail.pdf'].map((f) => (
                  <button key={f} onClick={() => { setSelectedDoc(f); setDocOpen(true); }} style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)', borderRadius: 9, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--c-t2)', cursor: 'pointer', transition: 'all .15s', textAlign: 'left' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--c-brand)'; e.currentTarget.style.color = 'var(--c-brand)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--c-border)'; e.currentTarget.style.color = 'var(--c-t2)'; }}
                  >
                    <FileText size={14} /> {f}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
      <DocumentViewer fileName={selectedDoc} isOpen={docOpen} onClose={() => setDocOpen(false)} />
    </>
  );
}
