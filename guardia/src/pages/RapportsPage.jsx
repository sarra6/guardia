import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/Spinner';
import { CHAUFFEURS, SINISTRES, MONTHLY_DATA } from '../data/mock';
import { formatCurrency } from '../utils/currency';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, FileText, Table } from 'lucide-react';

const tooltipStyle = {
  contentStyle: { background: '#1C2333', border: '1px solid #2D4059', borderRadius: 8, color: '#F1F5F9' },
};

const monthlyCost = MONTHLY_DATA.map((m) => ({ mois: m.mois, cout: m.cout || 0 }));

const delayed = SINISTRES.map((s) => ({
  ...s,
  delai: Math.floor(Math.random() * 12) + 1,
}));

const synth = CHAUFFEURS.map((c) => {
  const list = SINISTRES.filter((s) => s.chauffeurId === c.id);
  return {
    nom: `${c.prenom} ${c.nom}`,
    total: list.length,
    resolus: list.filter((s) => s.statut === 'RESOLU').length,
    encours: list.filter((s) => s.statut === 'EN_COURS').length,
    cout: list.reduce((a, b) => a + b.cout, 0),
    score: c.score,
  };
}).filter((s) => s.total > 0);

function escapeCSV(val) {
  const str = String(val ?? '');
  if (str.includes(';') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function downloadCSV(filename, rows, headers) {
  const bom = '\uFEFF';
  const headerLine = headers.map(escapeCSV).join(';');
  const bodyLines = rows.map((r) => headers.map((h) => escapeCSV(r[h])).join(';'));
  const csv = bom + headerLine + '\n' + bodyLines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function buildPDFReport() {
  const date = new Date().toLocaleDateString('fr-FR');
  const rows = synth.map((s) => ({
    Nom: s.nom,
    Total: String(s.total),
    Résolus: String(s.resolus),
    'En cours': String(s.encours),
    'Coût total': formatCurrency(s.cout),
    'Score IA': s.score + '%',
  }));
  const headers = Object.keys(rows[0] || {});
  const bodyRows = rows.map((r) => '<tr>' + headers.map((h) => `<td>${r[h]}</td>`).join('') + '</tr>').join('');
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Rapport GUARDIA</title>
  <style>
    body { font-family: Inter, Plus Jakarta Sans, sans-serif; color: #0F172A; padding: 24px; }
    h1 { font-size: 22px; margin-bottom: 4px; }
    p { color: #475569; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { border: 1px solid #E2E8F0; padding: 10px 12px; font-size: 13px; text-align: left; }
    th { background: #F8FAFC; color: #475569; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; font-size: 11px; }
    tr:nth-child(even) td { background: #F8FAFC; }
    .footer { margin-top: 24px; font-size: 12px; color: #94A3B8; }
  </style>
</head>
<body>
  <h1>Rapport GUARDIA — Synthèse par chauffeur</h1>
  <p>Généré le ${date}</p>
  <table>
    <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${bodyRows}</tbody>
  </table>
  <div class="footer">GUARDIA — Fleet Risk Intelligence Platform</div>
</body>
</html>`;
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.open();
  w.document.write(html);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 400);
}

export default function RapportsPage() {
  const [loading, setLoading] = useState(true);
  const [format, setFormat] = useState('pdf');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}><Spinner /></div>
    );
  }

  const handleExport = () => {
    if (format === 'excel') {
      const rows = synth.map((s) => ({
        Nom: s.nom,
        Total: s.total,
        Résolus: s.resolus,
        'En cours': s.encours,
        'Coût total': formatCurrency(s.cout),
        'Score IA': s.score + '%',
      }));
      const headers = Object.keys(rows[0] || {});
      downloadCSV('rapport_guardia.csv', rows, headers);
    } else {
      buildPDFReport();
    }
  };

  return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <PageHeader
          title="Rapports"
          action={
            <div style={{ display: 'flex', gap: 8 }}>
              <button className={format === 'pdf' ? 'g-btn-primary' : 'g-btn-ghost'} onClick={() => setFormat('pdf')}><FileText size={14} /> PDF</button>
              <button className={format === 'excel' ? 'g-btn-primary' : 'g-btn-ghost'} onClick={() => setFormat('excel')}><Table size={14} /> Excel</button>
              <button className="g-btn-primary" onClick={handleExport}><Download size={14} /> Exporter</button>
            </div>
          }
        />

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <select className="g-input" style={{ width: 160 }}><option>Janvier 2025</option><option>Juin 2025</option></select>
          <select className="g-input" style={{ width: 180 }}><option>Tous les chauffeurs</option></select>
          <select className="g-input" style={{ width: 180 }}><option>Tous les types</option></select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Coût mensuel</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyCost}>
                <CartesianGrid stroke="var(--c-border)" strokeDasharray="4 4" />
                <XAxis dataKey="mois" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="cout" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="g-card">
            <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Délai de résolution (jours)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={delayed}>
                <CartesianGrid stroke="var(--c-border)" strokeDasharray="3 3" />
                <XAxis dataKey="ref" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
                <Line type="monotone" dataKey="delai" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4, fill: '#8B5CF6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="g-card">
          <h3 style={{ fontSize: 15, color: 'var(--c-t1)', marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Synthèse par chauffeur</h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="g-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Total</th>
                  <th>Résolus</th>
                  <th>En cours</th>
                  <th>Coût total</th>
                  <th>Score IA</th>
                </tr>
              </thead>
              <tbody>
                {synth.map((r) => (
                  <tr key={r.nom}>
                    <td style={{ fontWeight: 600 }}>{r.nom}</td>
                    <td>{r.total}</td>
                    <td>{r.resolus}</td>
                    <td>{r.encours}</td>
                    <td>{formatCurrency(r.cout)}</td>
                    <td><span className={`g-badge ${r.score >= 70 ? 'g-badge-high' : r.score >= 40 ? 'g-badge-med' : 'g-badge-low'}`}>{r.score}%</span></td>
                  </tr>
                ))}
                {synth.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 30, color: 'var(--c-t3)' }}>Aucune donnée.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
  );
}
