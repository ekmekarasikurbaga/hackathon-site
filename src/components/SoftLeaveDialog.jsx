export default function SoftLeaveDialog({ open, eventTitle, demoSeconds, onImmediate, onHold, onClose }) {
  if (!open) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: '16px',
          padding: '1.5rem',
          width: '100%',
          maxWidth: '440px',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Katılımdan Ayrılma Seçeneği</h2>
        <p style={{ margin: '0.5rem 0 1rem', color: '#475569', fontSize: '0.92rem' }}>
          <strong>{eventTitle}</strong> etkinliğinden nasıl ayrılmak istersin?
        </p>

        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={() => {
              onHold()
              onClose()
            }}
            style={{
              textAlign: 'left',
              padding: '0.85rem 1rem',
              borderRadius: '10px',
              border: '2px solid #2563eb',
              background: '#eff6ff',
              cursor: 'pointer',
            }}
          >
            <strong style={{ display: 'block', color: '#1d4ed8', fontSize: '0.95rem' }}>
              ⏳ {demoSeconds} sn Beklet (Geri Dönüş Hakkını Koru)
            </strong>
            <span style={{ fontSize: '0.82rem', color: '#334155' }}>
              Yerini {demoSeconds} saniye boyunca senin için rezerve tutar. Süre dolmadan tek tıkla geri dönebilirsin.
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onImmediate()
              onClose()
            }}
            style={{
              textAlign: 'left',
              padding: '0.85rem 1rem',
              borderRadius: '10px',
              border: '1px solid #fecaca',
              background: '#fef2f2',
              cursor: 'pointer',
            }}
          >
            <strong style={{ display: 'block', color: '#b91c1c', fontSize: '0.95rem' }}>
              🗑️ Hemen Sil (Yeri Anında Devret)
            </strong>
            <span style={{ fontSize: '0.82rem', color: '#334155' }}>
              Kaydını hemen siler ve boşalan kontenjanı bekleme listesindeki ilk kişiye aktarır.
            </span>
          </button>
        </div>

        <div style={{ marginTop: '1rem', textAlign: 'right' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            Vazgeç
          </button>
        </div>
      </div>
    </div>
  )
}