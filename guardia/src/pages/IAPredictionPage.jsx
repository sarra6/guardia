import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import AICard from '../components/AICard';
import Spinner from '../components/Spinner';
import { CHAUFFEURS, SINISTRES, MONTHLY_DATA, RISK_FACTORS } from '../data/mock';
import { formatCurrency } from '../utils/currency';
import { ComposedChart, Bar, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, ReferenceLine, Legend } from 'recharts';
import { AlertTriangle, TrendingUp, UserX } from 'lucide-react';

const tooltipStyle = {
  contentStyle: { background: '#1C2333', border: '1px solid #2D4059', borderRadius: 8, color: '#F1F5F9' },
};

export default function IAPredictionPage() {
const [loading, setLoading] = useState(true);

const prevusMoisProchain = 23;
const hautRisque = CHAUFFEURS.filter((c) => c.score >= 70).length;
const economiesPotentielles = formatCurrency(32000);

const evolutionData = MONTHLY_DATA.map((m, i) => ({
  mois: m.mois,
  sinistres: m.sinistres,
  cout: m.cout,
  prevus: m.prevus || (i >= MONTHLY_DATA.length - 3 ? Math.round(m.sinistres * 0.9 + Math.random() * 5) : null),
}));

const anomalies = SINISTRES.filter((s) => s.suspect).map((s) => ({
  ...s,
  raison: s.suspect ? 'Pattern suspect détecté par le modèle (anomaly score > 0.85)' : '',
}));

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
      <PageHeader title="Prévisions IA" />

      <div className="g-card-ai" style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.7 }}>
        ⚠️ Ces prévisions sont générées par un modèle statistique et ne constituent pas une vérité absolue. Elles doivent être validées par un expert métier. Les données simulées sont utilisées à des fins de démonstration.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        <div className="g-card" style={{ borderLeft: '3px solid var(--c-ai)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, color: 'var(--c-t3)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.06em' }}>Prévus mois prochain</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: 'var(--c-t1)' }}>{prevusMoisProchain}</div>
          <span className="g-badge g-badge-ai">✦ IA</span>
        </div>
        <div className="g-card" style={{ borderLeft: '3px solid var(--c-ai)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, color: 'var(--c-t3)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.06em' }}>Chauffeurs haut risque</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: 'var(--c-t1)' }}>{hautRisque}</div>
          <span className="g-badge g-badge-ai">✦ IA</span>
        </div>
        <div className="g-card" style={{ borderLeft: '3px solid var(--c-ai)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, color: 'var(--c-t3)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.06em' }}>Économies potentielles</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: 'var(--c-t1)' }}>{economiesPotentielles}</div>
          <span className="g-badge g-badge-ai">✦ IA</span>
        </div>
      </div>

      <AICard tag="✦ Prédictions" title="Prévision des Sinistres — 9 mois">
        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={evolutionData}>
            <CartesianGrid stroke="var(--c-border)" strokeDasharray="3 3" />
            <XAxis dataKey="mois" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
            <Bar dataKey="sinistres" fill="#3B82F6" fillOpacity={0.7} radius={[4, 4, 0, 0]} name="Historique" />
            <Line type="monotone" dataKey="prevus" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="6 3" dot={{ fill: '#8B5CF6', r: 4 }} name="Prévision IA" />
          </ComposedChart>
        </ResponsiveContainer>
      </AICard>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <AICard tag="Anomalies" title="🚨 Anomalies détectées">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {anomalies.map((s) => (
              <div key={s.id} className="g-card" style={{ padding: 14, background: 'rgba(239,68,68,.06)', border: '1px solid rgba(239,68,68,.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="g-badge g-badge-high">⚠ SUSPECT</span>
                    <span style={{ fontSize: 12, color: 'var(--c-t1)', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{s.ref}</span>
                  </div>
                  <StatusBadge statut={s.statut} />
                </div>
                <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>{s.chauffeur} — {s.type} — {s.date}</div>
                <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.5 }}>{s.raison}</div>
                <div style={{ marginTop: 10 }}>
                  <button className="g-btn-ghost" style={{ padding: '5px 10px', fontSize: 11 }} onClick={() => window.location.href = `/sinistres/${s.id}`}>Voir →</button>
                </div>
              </div>
            ))}
            {anomalies.length === 0 && <div style={{ fontSize: 12, color: 'var(--c-t3)' }}>Aucune anomalie détectée.</div>}
          </div>
        </AICard>

        <AICard tag="Facteurs" title="📊 Facteurs de risque">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={RISK_FACTORS} layout="vertical">
              <CartesianGrid horizontal={false} stroke="var(--c-border)" />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="factor" type="category" width={130} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="score" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </AICard>
      </div>
      </div>
  );
}
