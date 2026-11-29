import { useEffect, useState } from 'react'

const DEPARTMENTS = [
  'Bilgisayar Mühendisliği',
  'Elektrik-Elektronik Mühendisliği',
  'Endüstri Mühendisliği',
  'Makine Mühendisliği',
  'İşletme',
  'İktisat',
  'Psikoloji',
  'Mimarlık',
]

export default function JoinDialog({ event, open, onClose, onConfirm }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    studentNo: '',
    department: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) return
    try {
      const saved = JSON.parse(localStorage.getItem('kampus_student_profile') || 'null')
      if (saved) setForm(saved)
    } catch {
      // yoksay
    }
    setErrors({})
  }, [open])

  if (!open || !event) return null

  const validate = () => {
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'Ad zorunludur.'
    if (!form.lastName.trim()) next.lastName = 'Soyad zorunludur.'
    if (!/^\d{8,11}$/.test(form.studentNo.trim())) {
      next.studentNo = 'Geçerli bir öğrenci numarası girin (8-11 rakam).'
    }
    if (!form.department.trim()) next.department = 'Bölüm zorunludur.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    const trimmed = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      studentNo: form.studentNo.trim(),
      department: form.department.trim(),
    }
    localStorage.setItem('kampus_student_profile', JSON.stringify(trimmed))
    onConfirm(trimmed)
    onClose()
  }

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
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Etkinliğe Katıl</h2>
        <p style={{ margin: '0.35rem 0 1rem', color: '#475569', fontSize: '0.9rem' }}>
          <strong>{event.title}</strong> için bilgilerini onayla
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Ad
            </label>
            <input
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              placeholder="Örn: Rana"
              style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            {errors.firstName && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.firstName}</span>}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Soyad
            </label>
            <input
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="Örn: Batur"
              style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            {errors.lastName && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.lastName}</span>}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Öğrenci Numarası
            </label>
            <input
              value={form.studentNo}
              onChange={(e) => setForm({ ...form, studentNo: e.target.value })}
              placeholder="2025XXXXXX"
              inputMode="numeric"
              style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            {errors.studentNo && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.studentNo}</span>}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              Bölüm
            </label>
            <input
              list="dept-list"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              placeholder="Bölüm seçin veya yazın"
              style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <datalist id="dept-list">
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
            {errors.department && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.department}</span>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              Vazgeç
            </button>
            <button
              type="submit"
              style={{
                padding: '0.55rem 1.1rem',
                borderRadius: '8px',
                border: 'none',
                background: '#2563eb',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Katılımı Onayla
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}