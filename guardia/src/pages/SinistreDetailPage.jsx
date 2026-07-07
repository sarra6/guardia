import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import Spinner from '../components/Spinner';
import DocumentViewer from '../components/DocumentViewer';
import { SINISTRES, CHAUFFEURS } from '../data/mock';
import { formatDate } from '../utils/date';
import { formatCurrency } from '../utils/currency';
import RiskGauge from '../components/RiskGauge';
import { ArrowLeft, FileText, MapPin, Clock, DollarSign, User, ShieldAlert } from 'lucide-react';

const timelineEvents = [
  { label: 'Déclaration initiale', value: 'Chauffeur — Auto déclaration', date: '2025-06-12 08:32' },
  { label: 'Assignation expert', value: 'Expert : M. B. Sahli', date: '2025-06-12 10:15' },
  { label: 'Constat amiable', value: 'Transmis à l’assurance', date: '2025-06-12 14:02' },
  { label: 'Analyse IA', value: 'Score de risque calculé', date: '2025-06-12 16:45' },
  { label: 'Enquête ouverte', value: 'Service sinistres', date: '2025-06-13 09:11' },
];

const workSteps = [
  { title: 'Déclaration', done: true },
  { title: 'Constat', done: true },
  { title: 'Expertise', done: true },
  { title: 'Indemnisation', done: false },
  { title: 'Clôture', done: false },
];

export default function SinistreDetailPage() {
const { id } = useParams();
const [loading, setLoading] = useState(true);
const [s, setS] = useState(null);
const [docOpen, setDocOpen] = useState(false);
const [selectedDoc, setSelectedDoc] = useState('');

useEffect(() => {
  const t = setTimeout(() => {
    const found = SINISTRES.find((x) => String(x.id) === String(id)) || SINISTRES[0];
    setS(found);
    setLoading(false);
  }, 600);
  return () => clearTimeout(t);
}, [id]);

if (loading) {
  return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
  );
}

const ch = CHAUFFEURS.find((c) => c.id === s.chauffeurId);

return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <Link to="/sinistres" className="g-btn-ghost" style={{ padding: '8px 10px', display: 'inline-flex' }}><ArrowLeft size={16} /></Link>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--c-brand)', fontSize: 12 }}>{s.ref}</div>
        </div>
        <StatusBadge statut={s.statut} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '65% 35%', gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Informations générales</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                { label: 'Chauffeur', value: s.chauffeur, icon: User },
                { label: 'Date', value: formatDate(s.date), icon: Clock },
                { label: 'Type', value: s.type, icon: FileText },
                { label: 'Gravité', value: s.gravite, icon: ShieldAlert },
                { label: 'Lieu', value: s.lieu, icon: MapPin },
                { label: 'Coût estimé', value: formatCurrency(s.cout), icon: DollarSign },
              ].map((f) => (
                <div key={f.label} style={{ background: 'var(--c-elevated)', borderRadius: 10, padding: 12, border: '1px solid var(--c-border)' }}>
                  <div style={{ fontSize: 11, color: '#475569', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}><f.icon size={12} />{f.label}</div>
                  <div style={{ fontSize: 13, color: 'var(--c-t1)', fontWeight: 600 }}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Circonstances</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[{ label: 'Conditions météo', value: 'Pluie battante, visibilité réduite' }, { label: 'État de la route', value: 'Chaussée humide + nids de poule' }, { label: 'Tiers impliqués', value: 'Oui — 1 véhicule' }, { label: 'Blessés', value: 'Non' }].map((f) => (
                <div key={f.label} style={{ fontSize: 12, color: '#94A3B8' }}>
                  <span style={{ color: 'var(--c-t3)', fontWeight: 600 }}>{f.label} :</span> {f.value}
                </div>
              ))}
            </div>
          </div>

          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Documents</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Constat_amiable.pdf', 'Photo_endommage_1.jpg', 'Police_certificat.pdf'].map((f) => (
                <button key={f} onClick={() => { setSelectedDoc(f); setDocOpen(true); }} style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)', borderRadius: 8, padding: '6px 10px', fontSize: 11, color: 'var(--c-t2)', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', transition: 'all .15s', textAlign: 'left' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--c-brand)'; e.currentTarget.style.color = 'var(--c-brand)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--c-border)'; e.currentTarget.style.color = 'var(--c-t2)'; }}
                >
                  <FileText size={12} /> {f}
                </button>
              ))}
            </div>
          </div>

          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Chronologie</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderLeft: '1px solid var(--c-border)', paddingLeft: 16 }}>
              {timelineEvents.map((ev, idx) => (
                <div key={idx} style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -21, top: 4, width: 9, height: 9, borderRadius: '50%', background: 'var(--c-brand)', border: '2px solid var(--c-card)' }} />
                  <div style={{ fontSize: 12, color: 'var(--c-t1)', fontWeight: 600 }}>{ev.label}</div>
                  <div style={{ fontSize: 11, color: '#475569' }}>{ev.value}</div>
                  <div style={{ fontSize: 10, color: 'var(--c-t3)' }}>{ev.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="g-card-ai">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span className="g-ai-tag">✦ IA</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 700, color: 'var(--c-t1)' }}>Score risque</span>
            </div>
            <RiskGauge score={s.score} size="md" />
            <div style={{ fontSize: 12, color: '#94A3B8', textAlign: 'center', marginTop: 8 }}>Probabilité de sinistre suspect : <span style={{ color: 'var(--c-t1)', fontWeight: 700 }}>{s.score}%</span></div>
          </div>

          <div className="g-card">
            <h3 style={{ fontSize: 14, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Workflow</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {workSteps.map((st) => (
                <div key={st.title} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: st.done ? 'var(--c-brand)' : 'var(--c-elevated)', border: `1px solid ${st.done ? 'var(--c-brand)' : 'var(--c-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 700 }}>{st.done ? '✓' : ''}</div>
                  <span style={{ fontSize: 12, color: st.done ? 'var(--c-t1)' : 'var(--c-t3)', fontWeight: st.done ? 600 : 400 }}>{st.title}</span>
                </div>
              ))}
            </div>
          </div>

          {ch && (
            <Link to={`/chauffeurs/${ch.id}`} style={{ textDecoration: 'none', display: 'block' }}>
              <div className="g-card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--c-elevated)', border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-brand)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14 }}>
                  {ch.prenom[0]}{ch.nom[0]}
                </div>
                <div>
                  <div style={{ fontSize: 13, color: 'var(--c-t1)', fontWeight: 600 }}>{ch.prenom} {ch.nom}</div>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>{ch.vehicule}</div>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
      </div>
      <DocumentViewer fileName={selectedDoc} isOpen={docOpen} onClose={() => setDocOpen(false)} />
    </>
  );
}
