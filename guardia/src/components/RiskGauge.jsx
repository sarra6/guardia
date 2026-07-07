export default function RiskGauge({ score = 0, size = 'md' }) {
const radius = size === 'lg' ? 80 : size === 'md' ? 60 : 45;
const center = size === 'lg' ? 100 : size === 'md' ? 80 : 65;
const circumference = Math.PI * radius;
const offset = circumference - (score / 100) * circumference;
const color = score >= 70 ? '#EF4444' : score >= 40 ? '#F59E0B' : '#10B981';
const label = score >= 70 ? 'HAUT RISQUE' : score >= 40 ? 'RISQUE MODÉRÉ' : 'FAIBLE RISQUE';

return (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
    <svg width={center * 2} height={center * 1.1} viewBox={`0 0 ${center * 2} ${center * 1.1}`}>
      <path
        d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`}
        fill="none"
        stroke="#1E2D40"
        strokeWidth={size === 'lg' ? 12 : 10}
        strokeLinecap="round"
      />
      <path
        d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`}
        fill="none"
        stroke={color}
        strokeWidth={size === 'lg' ? 12 : 10}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.6s ease-out' }}
      />
      <text x={center} y={center + (size === 'lg' ? 8 : 5)} textAnchor="middle" fill={color} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight={800} fontSize={size === 'lg' ? 32 : size === 'md' ? 24 : 18}>
        {score}%
      </text>
    </svg>
    <span style={{ fontSize: 11, color, fontWeight: 700, letterSpacing: '.06em', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{label}</span>
  </div>
  );
}
