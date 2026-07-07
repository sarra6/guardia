import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { CHAUFFEURS, SINISTRES } from '../data/mock';
import { sinistresApi } from '../api/sinistres.api';
import { formatCurrency } from '../utils/currency';
import { formatDate } from '../utils/date';
import { User, Car, Calendar, Clock, FileText, MapPin, AlertTriangle, CloudRain, Shield, Upload as UploadIcon, X } from 'lucide-react';

const TYPES = ['Collision', 'Vol partiel', 'Bris glace', 'Dommage tiers'];
const GRAVITES = ['Faible', 'Modérée', 'Grave', 'Critique'];
const STEPS = [
  { title: 'Identification', icon: User },
  { title: 'Circonstances', icon: FileText },
  { title: 'Confirmation', icon: Shield },
];

export default function SinistreCreatePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [ref, setRef] = useState('');
  const [createdId, setCreatedId] = useState(null);
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  const [form, setForm] = useState({
    chauffeurId: '',
    chauffeur: '',
    vehicule: '',
    date: new Date().toISOString().split('T')[0],
    heure: new Date().toTimeString().slice(0, 5),
    type: 'Collision',
    gravite: 'Modérée',
    lieu: '',
    ville: 'Tunis',
    description: '',
    meteo: 'Clair',
    route: 'Normale',
    tiers: false,
    blesses: false,
    cout: 0,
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

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const onChauffeurChange = (id) => {
    const c = CHAUFFEURS.find((c) => String(c.id) === String(id));
    if (!c) return;
    set('chauffeurId', id);
    set('chauffeur', `${c.prenom} ${c.nom}`);
    set('vehicule', c.vehicule);
  };

  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList).map((f) => ({
      file: f,
      name: f.name,
      size: f.size,
      type: f.type || 'application/octet-stream',
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const onFileChange = (e) => {
    handleFiles(e.target.files);
    e.target.value = '';
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const validateStep = () => {
    if (step === 0) {
      if (!form.chauffeurId || !form.lieu || !form.ville) {
        alert('Veuillez remplir les champs obligatoires (chauffeur, lieu, ville).');
        return false;
      }
    }
    if (step === 1) {
      if (!form.description.trim()) {
        alert('Veuillez remplir la description.');
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    setStep((s) => s + 1);
  };

  const submit = async () => {
    if (!validateStep()) return;
    setSubmitting(true);
    try {
      const res = await sinistresApi.create({
        ...form,
        lat: 36.8,
        lng: 10.2,
      });
      setRef(res.ref);
      setCreatedId(res.id);
      setConfirmOpen(true);
    } catch (e) {
      alert('Erreur lors de la création.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <PageHeader title="Nouveau sinistre" />

        <div className="g-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '16px 22px', borderBottom: '1px solid var(--c-border)' }}>
            {STEPS.map((st, idx) => {
              const S = st.icon;
              return (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: idx <= step ? 'var(--c-brand)' : 'var(--c-elevated)',
                      border: `1px solid ${idx <= step ? 'var(--c-brand)' : 'var(--c-border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: idx <= step ? '#fff' : 'var(--c-t3)', fontSize: 12
                    }}>
                      <S size={14} />
                    </div>
                    <span style={{ fontSize: 12, color: idx <= step ? 'var(--c-t1)' : 'var(--c-t3)', fontWeight: idx <= step ? 600 : 400 }}>{st.title}</span>
                  </div>
                  {idx < STEPS.length - 1 && <div style={{ width: 60, height: 2, background: idx < step ? 'var(--c-brand)' : 'var(--c-border)', margin: '0 8px' }} />}
                </div>
              );
            })}
          </div>

          <div style={{ padding: 24 }}>
            {step === 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label className="g-label">Chauffeur *</label>
                  <select className="g-input" value={form.chauffeurId} onChange={(e) => onChauffeurChange(e.target.value)}>
                    <option value="">Sélectionner...</option>
                    {CHAUFFEURS.filter((c) => c.actif).map((c) => (
                      <option key={c.id} value={c.id}>{c.prenom} {c.nom}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="g-label">Véhicule</label>
                  <input className="g-input" value={form.vehicule} readOnly />
                </div>
                <div>
                  <label className="g-label">Date *</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={14} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--c-t3)' }} />
                    <input className="g-input" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} style={{ paddingLeft: 32 }} />
                  </div>
                </div>
                <div>
                  <label className="g-label">Heure</label>
                  <div style={{ position: 'relative' }}>
                    <Clock size={14} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--c-t3)' }} />
                    <input className="g-input" type="time" value={form.heure} onChange={(e) => set('heure', e.target.value)} style={{ paddingLeft: 32 }} />
                  </div>
                </div>
                <div>
                  <label className="g-label">Type</label>
                  <select className="g-input" value={form.type} onChange={(e) => set('type', e.target.value)}>
                    {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="g-label">Gravité</label>
                  <select className="g-input" value={form.gravite} onChange={(e) => set('gravite', e.target.value)}>
                    {GRAVITES.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="g-label">Lieu *</label>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={14} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--c-t3)' }} />
                    <input className="g-input" value={form.lieu} onChange={(e) => set('lieu', e.target.value)} placeholder="Route / Parking..." style={{ paddingLeft: 32 }} />
                  </div>
                </div>
                <div>
                  <label className="g-label">Ville *</label>
                  <input className="g-input" value={form.ville} onChange={(e) => set('ville', e.target.value)} />
                </div>
              </div>
            )}

            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label className="g-label">Description *</label>
                  <textarea className="g-input" rows={5} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Décrivez le déroulement..." style={{ resize: 'vertical' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                  <div>
                    <label className="g-label">Météo</label>
                    <select className="g-input" value={form.meteo} onChange={(e) => set('meteo', e.target.value)}>
                      <option>Clair</option><option>Pluie</option><option>Brouillard</option><option>Vent</option>
                    </select>
                  </div>
                  <div>
                    <label className="g-label">Route</label>
                    <select className="g-input" value={form.route} onChange={(e) => set('route', e.target.value)}>
                      <option>Normale</option><option>Humide</option><option>En travaux</option>
                    </select>
                  </div>
                  <div>
                    <label className="g-label">Tiers impliqués</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 38, padding: '0 10px', background: 'var(--c-elevated)', border: '1px solid var(--c-border)', borderRadius: 9 }}>
                      <input type="checkbox" checked={form.tiers} onChange={(e) => set('tiers', e.target.checked)} />
                      <span style={{ fontSize: 13, color: 'var(--c-t2)' }}>Oui</span>
                    </div>
                  </div>
                  <div>
                    <label className="g-label">Blessés</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 38, padding: '0 10px', background: 'var(--c-elevated)', border: '1px solid var(--c-border)', borderRadius: 9 }}>
                      <input type="checkbox" checked={form.blesses} onChange={(e) => set('blesses', e.target.checked)} />
                      <span style={{ fontSize: 13, color: 'var(--c-t2)' }}>Oui</span>
                    </div>
                  </div>
                  <div>
                    <label className="g-label">Coût estimé (DT)</label>
                    <input className="g-input" type="number" value={form.cout} onChange={(e) => set('cout', Number(e.target.value))} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label className="g-label">Photos et documents</label>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={onDrop}
                    onClick={() => document.getElementById('sinistre-file-input').click()}
                    style={{
                      border: `1px dashed ${dragOver ? 'var(--c-brand)' : 'var(--c-border-s)'}`,
                      borderRadius: 12,
                      padding: '36px 20px',
                      textAlign: 'center',
                      background: dragOver ? 'var(--c-brand-glow)' : 'var(--c-elevated)',
                      color: dragOver ? 'var(--c-brand)' : 'var(--c-t3)',
                      cursor: 'pointer',
                      transition: 'all 0.18s',
                    }}
                  >
                    <UploadIcon size={28} style={{ marginBottom: 10 }} />
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                      {dragOver ? 'Déposez vos fichiers ici' : 'Glissez vos fichiers ici ou cliquez pour parcourir'}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--c-t3)' }}>PDF, JPG, PNG — max 10 Mo par fichier</div>
                    <input
                      id="sinistre-file-input"
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      onChange={onFileChange}
                      style={{ display: 'none' }}
                    />
                  </div>
                  {files.length > 0 && (
                    <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {files.map((f, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--c-card)', border: '1px solid var(--c-border)', borderRadius: 10, padding: '10px 14px' }}>
                          <FileText size={16} color="var(--c-brand)" />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--c-t1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--c-t3)' }}>{formatSize(f.size)}</div>
                          </div>
                          <button onClick={() => removeFile(idx)} style={{ background: 'transparent', border: 'none', color: 'var(--c-t3)', cursor: 'pointer', display: 'flex', padding: 4 }}>
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <label className="g-label">Notes additionnelles</label>
                  <textarea className="g-input" rows={3} placeholder="Informations complémentaires" />
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 22px', borderTop: '1px solid var(--c-border)' }}>
            <button className="g-btn-ghost" style={{ visibility: step > 0 ? 'visible' : 'hidden' }} onClick={() => setStep((s) => s - 1)}>
              ← Précédent
            </button>
            {step < STEPS.length - 1 ? (
              <button className="g-btn-primary" onClick={next}>Suivant →</button>
            ) : (
              <button className="g-btn-primary" onClick={submit} disabled={submitting}>{submitting ? 'Envoi...' : 'Soumettre le dossier'}</button>
            )}
          </div>
        </div>

        <Modal isOpen={confirmOpen} onClose={() => { setConfirmOpen(false); navigate('/sinistres'); }} title="Sinistre enregistré" size="sm" footer={
          <>
            <button className="g-btn-ghost" onClick={() => { setConfirmOpen(false); navigate('/sinistres'); }}>Fermer</button>
            <button className="g-btn-primary" onClick={() => { setConfirmOpen(false); navigate(createdId ? `/sinistres/${createdId}` : '/sinistres'); }}>Voir le sinistre</button>
          </>
        }>
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(16,185,129,.12)', border: '1px solid rgba(16,185,129,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', color: '#10B981' }}>✓</div>
            <div style={{ fontSize: 16, color: 'var(--c-t1)', fontWeight: 700, marginBottom: 6 }}>Référence créée</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: 'var(--c-brand)', marginBottom: 8 }}>{ref || 'GRD-001'}</div>
            <div style={{ fontSize: 12, color: 'var(--c-t3)' }}>Vous pouvez suivre l'état de votre dossier depuis votre tableau de bord.</div>
          </div>
        </Modal>
      </div>
  );
}
