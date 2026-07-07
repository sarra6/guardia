export default function PageHeader({ title, action }) {
return (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
    <h2 style={{ fontSize: 20, color: 'var(--c-t1)', margin: 0 }}>{title}</h2>
    {action && <div>{action}</div>}
  </div>
  );
}
