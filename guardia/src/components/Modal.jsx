export default function Modal({ isOpen, onClose, title, children, size = 'md', footer }) {
if (!isOpen) return null;

const widths = { sm: 400, md: 560, lg: 720 };
 const width = widths[size] || 560;

return (
  <div
    onClick={onClose}
    style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,.65)', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh'
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        width: width ? `${width}px` : '90%', maxWidth: '90%',
        background: 'var(--c-card)', borderRadius: 14, boxShadow: '0 20px 60px rgba(0,0,0,.6)',
        maxHeight: '90vh', display: 'flex', flexDirection: 'column'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--c-border)' }}>
        <h3 style={{ margin: 0, fontSize: 16, color: 'var(--c-t1)' }}>{title}</h3>
        <button
          onClick={onClose}
          style={{
            background: 'transparent', border: 'none', color: 'var(--c-t3)',
            cursor: 'pointer', fontSize: 18, lineHeight: 1
          }}
        >
          ✕
        </button>
      </div>

      <div style={{ padding: 22, overflowY: 'auto' }}>{children}</div>

      {footer && (
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--c-border)', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          {footer}
        </div>
      )}
    </div>
  </div>
  );
}
