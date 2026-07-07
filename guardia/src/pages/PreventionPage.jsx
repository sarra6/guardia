import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/Spinner';
import { CHAUFFEURS } from '../data/mock';
import { getRiskColor, getRiskLabel } from '../utils/risk';
import { AlertTriangle, ShieldCheck, Lightbulb, BookOpen, Route, Eye } from 'lucide-react';

const planIA = [
  { tag: 'FORMATION', title: 'Séminaire sécurité — Ahmed T.', desc: 'Session de 2h sur les risques routiers et la conduite defensive.', before: '2025-07-02' },
  { tag: 'CONTRÔLE', title: 'Contrôle technique — Ali M.', desc: 'Inspection freinage et pneumatiques avant prochain trajet long.', before: '2025-07-05' },
  { tag: 'ITINÉRAIRE', title: 'Déviation Kairouan — Youssef H.', desc: 'Alternative autoroute sécurisée proposée pour réduire le risque zone.', before: '2025-07-08' },
  { tag: 'SUPERVISION', title: 'Coaching mensuel — flotte', desc: 'Revue des scores risque avec chaque chauffeur et définition d’objectifs.', before: '2025-07-15' },
];

export default function PreventionPage() {
const [loading, setLoading] = useState(true);

useEffect(() => {
  const t = setTimeout(() => setLoading(false), 600);
  return () => clearTimeout(t);
}, []);

if (loading) {
  return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
  );
}

const critiques = CHAUFFEURS.filter((c) => c.score >= 70 && c.actif);
const moderes = CHAUFFEURS.filter((c) => c.score >= 40 && c.score < 70 && c.actif);

return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <PageHeader title="Prévention" />

      <div>
        <h3 style={{ fontSize: 15, color: '#EF4444', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><AlertTriangle size={16} /> Alertes critiques</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {critiques.map((c) => (
            <div key={c.id} className="g-card" style={{ borderLeft: '3px solid #EF4444', background: 'rgba(239,68,68,.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 14, color: 'var(--c-t1)', fontWeight: 700 }}>{c.prenom} {c.nom}</div>
                  <div style={{ fontSize: 11, color: '#475569' }}>{c.vehicule}</div>
                </div>
                <span className="g-badge g-badge-high">{c.score}%</span>
              </div>
              <div style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.6, marginBottom: 12 }}>{c.sinistres} sinistres déclarés. Comportement à risque élevé. Supervision immédiate recommandée.</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="g-btn-primary" style={{ padding: '7px 12px', fontSize: 12 }}>Assigner un coach</button>
                <button className="g-btn-outline" style={{ padding: '7px 12px', fontSize: 12 }}>Planifier contrôle</button>
              </div>
            </div>
          ))}
          {critiques.length === 0 && <div style={{ color: 'var(--c-t3)', fontSize: 12 }}>Aucune alerte critique.</div>}
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 15, color: '#F59E0B', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><ShieldCheck size={16} /> Alertes modérées</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {moderes.map((c) => (
            <div key={c.id} className="g-card" style={{ borderLeft: '3px solid #F59E0B', background: 'rgba(245,158,11,.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 14, color: 'var(--c-t1)', fontWeight: 700 }}>{c.prenom} {c.nom}</div>
                  <div style={{ fontSize: 11, color: '#475569' }}>{c.vehicule}</div>
                </div>
                <span className="g-badge g-badge-med">{c.score}%</span>
              </div>
              <div style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.6 }}>Score modéré. Mise en place d’un plan de suivi recommandée.</div>
            </div>
          ))}
          {moderes.length === 0 && <div style={{ color: 'var(--c-t3)', fontSize: 12 }}>Aucune alerte modérée.</div>}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <Lightbulb size={16} color="#3B82F6" />
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Plan d’action IA</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {planIA.map((item) => (
            <div key={item.title} className="g-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="g-badge g-badge-ai">{item.tag}</span>
                <span style={{ fontSize: 10, color: '#475569' }}>Échéance : {item.before}</span>
              </div>
              <div style={{ fontSize: 14, color: 'var(--c-t1)', fontWeight: 700 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.6 }}>{item.desc}</div>
               <button className="g-btn-ghost" style={{ alignSelf: 'flex-start', padding: '6px 12px', fontSize: 12 }} onClick={() => alert('Plan : ' + item.title + '\n' + item.desc)}>Consulter →</button>
            </div>
          ))}
        </div>
      </div>

      <div className="g-card-ai">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Eye size={16} color="#8B5CF6" />
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: 'var(--c-t1)', fontSize: 14 }}>Insights IA</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
            { title: 'Période à risque', desc: '22h–05h concentrent 64% des sinistres graves. Planifier des trajets alternatifs.' },
            { title: 'Zones sensibles', desc: 'Tunis banlieue + Sfax centre. Instaurer des points de contrôle hebdomadaires.' },
            { title: 'Climat', desc: 'Les 3/4 des sinistres en pluie surviennent sur chaussée humide sans adaptation de vitesse.' },
          ].map((x) => (
            <div key={x.title} style={{ background: 'var(--c-elevated)', borderRadius: 9, padding: 14, border: '1px solid var(--c-border)' }}>
              <div style={{ fontSize: 12, color: 'var(--c-t1)', fontWeight: 700, marginBottom: 6 }}>{x.title}</div>
              <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.6 }}>{x.desc}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
  );
}
