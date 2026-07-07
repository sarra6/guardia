import { useState, useMemo, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { SINISTRES } from '../data/mock';
import { useTheme } from '../context/ThemeContext';
import PageHeader from '../components/PageHeader';
import { ShieldAlert } from 'lucide-react';

const COLORS = {
  Critique: { fill: '#EF4444', border: '#FCA5A5', glow: 'rgba(239,68,68,0.4)' },
  Grave:    { fill: '#F59E0B', border: '#FCD34D', glow: 'rgba(245,158,11,0.4)' },
  Modérée:  { fill: '#3B82F6', border: '#93C5FD', glow: 'rgba(59,130,246,0.4)' },
  Faible:   { fill: '#10B981', border: '#6EE7B7', glow: 'rgba(16,185,129,0.4)' },
};

function FitTunisia() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds([
      [30.2, 7.5],
      [37.5, 11.6],
    ], { padding: [20, 20] });
  }, [map]);
  return null;
}

export default function CartePage() {
  const { theme } = useTheme();
  const [periode, setPeriode] = useState('30j');
  const [type, setType] = useState('all');
  const [gravite, setGravite] = useState('all');
  const [mode, setMode] = useState('points');

  const tileUrl = theme === 'dark'
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  const periodeDays = useMemo(() => {
    if (periode === '7j') return 7;
    if (periode === '3m') return 90;
    return 30;
  }, [periode]);

  const today = useMemo(() => {
    const dates = SINISTRES.map((s) => new Date(s.date).getTime());
    const maxDate = dates.length ? new Date(Math.max(...dates)) : new Date();
    return new Date(maxDate.getTime() + 1 * 24 * 60 * 60 * 1000);
  }, []);

  const filtered = SINISTRES.filter((s) => {
    const date = new Date(s.date);
    const diffDays = (today - date) / (1000 * 60 * 60 * 24);
    if (diffDays < 0 || diffDays > periodeDays) return false;
    if (type !== 'all' && s.type !== type) return false;
    if (gravite !== 'all' && s.gravite !== gravite) return false;
    return true;
  });

  return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: 'calc(100vh - 180px)' }}>
        <PageHeader
          title="Cartographie"
          action={
            <div style={{ display: 'flex', gap: 8 }}>
              <select className="g-input" value={periode} onChange={(e) => setPeriode(e.target.value)} style={{ width: 130, padding: '8px 10px' }}>
                <option value="7j">7 derniers jours</option>
                <option value="30j">30 derniers jours</option>
                <option value="3m">3 mois</option>
              </select>
              <select className="g-input" value={type} onChange={(e) => setType(e.target.value)} style={{ width: 150, padding: '8px 10px' }}>
                <option value="all">Tous types</option>
                <option value="Collision">Collision</option>
                <option value="Vol partiel">Vol partiel</option>
                <option value="Bris glace">Bris de glace</option>
                <option value="Dommage tiers">Dommage tiers</option>
              </select>
              <select className="g-input" value={gravite} onChange={(e) => setGravite(e.target.value)} style={{ width: 150, padding: '8px 10px' }}>
                <option value="all">Toutes gravités</option>
                <option value="Critique">Critique</option>
                <option value="Grave">Grave</option>
                <option value="Modérée">Modérée</option>
                <option value="Faible">Faible</option>
              </select>
              <button
                className={mode === 'points' ? 'g-btn-primary' : 'g-btn-ghost'}
                onClick={() => setMode('points')}
                style={{ padding: '9px 14px', fontSize: 12 }}
              >
                Points
              </button>
              <button
                className={mode === 'heatmap' ? 'g-btn-primary' : 'g-btn-ghost'}
                onClick={() => setMode('heatmap')}
                style={{ padding: '9px 14px', fontSize: 12 }}
              >
                Heatmap
              </button>
            </div>
          }
        />

        <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
          <div style={{ flex: 1, borderRadius: 14, overflow: 'hidden', border: '1px solid var(--c-border)', position: 'relative', background: '#E2E8F0', minHeight: '500px' }}>
            <MapContainer
              center={[34.0, 9.5]}
              zoom={8}
              style={{ height: '100%', width: '100%' }}
              zoomControl={true}
              scrollWheelZoom={true}
              maxBounds={[[26.0, 5.0], [37.5, 12.5]]}
              minZoom={7}
              maxZoom={18}
            >
              <TileLayer
                url={tileUrl}
                attribution='&copy; <a href="https://carto.com">CartoDB</a>'
              />
              <FitTunisia />
              {filtered.map((s) => {
                const c = COLORS[s.gravite] || COLORS.Faible;
                const weight = mode === 'heatmap' ? 0 : 3;
                const opacity = mode === 'heatmap' ? 0.25 : 0.9;
                return (
                  <CircleMarker
                    key={String(s.id)}
                    center={[s.lat, s.lng]}
                    radius={mode === 'heatmap' ? 35 : (s.gravite === 'Critique' ? 14 : s.gravite === 'Grave' ? 10 : s.gravite === 'Modérée' ? 8 : 6)}
                    pathOptions={{
                      fillColor: c.fill,
                      color: c.border,
                      weight: weight,
                      fillOpacity: opacity,
                    }}
                  >
                    <Popup>
                      <div style={{ background: theme === 'dark' ? '#1C2333' : '#FFFFFF', color: theme === 'dark' ? '#F1F5F9' : '#0F172A', padding: '16px 20px', borderRadius: 12, fontSize: 12, minWidth: 220, border: `2px solid ${c.fill}`, boxShadow: `0 0 24px ${c.glow}` }}>
                        <p style={{ fontWeight: 700, marginBottom: 6, color: c.fill, fontSize: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.ref} — {s.type}</p>
                        <p style={{ color: theme === 'dark' ? '#94A3B8' : '#475569', marginBottom: 4 }}>{s.chauffeur} · {s.date}</p>
                        <p style={{ color: theme === 'dark' ? '#94A3B8' : '#475569', marginBottom: 8 }}>{s.lieu}, {s.ville}</p>
                        <button onClick={() => alert('Ouverture du sinistre ' + s.ref)} style={{ color: c.fill, fontSize: 11, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'Inter, sans-serif' }}>Voir le sinistre →</button>
                      </div>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>

          <div style={{ width: 280, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
            <div className="g-card-ai">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span className="g-ai-tag">✦ IA</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, color: 'var(--c-t1)' }}>Zones à risque</span>
              </div>
              {[
                { zone: 'Tunis & banlieue', score: 72, color: '#EF4444' },
                { zone: 'Sfax centre', score: 68, color: '#F59E0B' },
                { zone: 'Autoroute A1', score: 61, color: '#3B82F6' },
              ].map((z) => (
                <div key={z.zone} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderBottom: '1px solid var(--c-border)', borderLeft: `3px solid ${z.color}`, borderRadius: 8, marginBottom: 8, background: 'var(--c-elevated)' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--c-t1)', fontWeight: 600 }}>{z.zone}</div>
                    <div style={{ fontSize: 11, color: 'var(--c-t3)' }}>Score IA</div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: z.color }}>{z.score}%</span>
                </div>
              ))}
            </div>

            <div className="g-card" style={{ borderLeft: '3px solid #EF4444' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <ShieldAlert size={16} color="#EF4444" />
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--c-t1)' }}>Statistiques</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                  <span>Points affichés</span>
                  <span style={{ color: 'var(--c-t1)', fontWeight: 600 }}>{filtered.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                  <span>Critiques</span>
                  <span style={{ color: '#EF4444', fontWeight: 700 }}>{filtered.filter((s) => s.gravite === 'Critique').length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                  <span>Graves</span>
                  <span style={{ color: '#F59E0B', fontWeight: 700 }}>{filtered.filter((s) => s.gravite === 'Grave').length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
                  <span>Suspects</span>
                  <span style={{ color: '#EF4444', fontWeight: 700 }}>{filtered.filter((s) => s.suspect).length}</span>
                </div>
              </div>
            </div>

            <div className="g-card">
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--c-t1)', marginBottom: 10 }}>Légende</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12, color: '#94A3B8' }}>
                {[
                  { label: 'Critique', color: '#EF4444', r: 12 },
                  { label: 'Grave', color: '#F59E0B', r: 9 },
                  { label: 'Modérée', color: '#3B82F6', r: 7 },
                  { label: 'Faible', color: '#10B981', r: 5 },
                ].map((l) => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <svg width={l.r * 2} height={l.r * 2} style={{ flexShrink: 0 }}>
                      <circle cx={l.r} cy={l.r} r={l.r - 1} fill={l.color} opacity={0.9} />
                    </svg>
                    <span>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
