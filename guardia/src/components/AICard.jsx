export default function AICard({ tag, title, children }) {
return (
  <div className="g-card-ai">
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {tag && <span className="g-ai-tag">✦ {tag}</span>}
        <h3 style={{ fontSize: 15, color: 'var(--c-t1)', margin: 0 }}>{title}</h3>
      </div>
    </div>
    {children}
  </div>
  );
}
