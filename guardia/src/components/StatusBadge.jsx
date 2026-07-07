const STATUS_MAP = {
  NOUVEAU:   { cls: 'g-badge-ai',     label: 'Nouveau' },
  EN_COURS:  { cls: 'g-badge-med',    label: 'En cours' },
  RESOLU:    { cls: 'g-badge-low',    label: 'Résolu' },
  REJETE:    { cls: 'g-badge-high',   label: 'Rejeté' },
  CLOTURE:   { cls: 'g-badge-info',   label: 'Clôturé' },
};

export default function StatusBadge({ statut }) {
const cfg = STATUS_MAP[statut] || STATUS_MAP.NOUVEAU;
return <span className={`g-badge ${cfg.cls}`}>{cfg.label}</span>;
}
