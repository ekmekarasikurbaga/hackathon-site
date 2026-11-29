import { useEffect, useState } from 'react'

export default function EventComments({ eventId }) {
  const storageKey = `kampus_comments_${eventId}`
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
      setComments(saved)
    } catch {
      setComments([])
    }
  }, [storageKey])

  const saveComments = (next) => {
    setComments(next)
    localStorage.setItem(storageKey, JSON.stringify(next))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (text.trim().length < 2) {
      setError('Yorum en az 2 karakter olmalıdır.')
      return
    }
    const profile = JSON.parse(localStorage.getItem('kampus_student_profile') || 'null')
    const author = profile ? `${profile.firstName} ${profile.lastName}` : 'Öğrenci Katılımcı'

    const newComment = {
      id: Date.now().toString(),
      author,
      text: text.trim(),
      createdAt: new Date().toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }),
      likes: 0,
      likedByMe: false,
      isMine: true,
    }
    saveComments([newComment, ...comments])
    setText('')
    setError('')
  }

  const handleToggleLike = (id) => {
    const next = comments.map((c) => {
      if (c.id !== id) return c
      const liked = !c.likedByMe
      return { ...c, likedByMe: liked, likes: liked ? c.likes + 1 : Math.max(0, c.likes - 1) }
    })
    saveComments(next)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Bu yorumu silmek istediğine emin misin?')) return
    saveComments(comments.filter((c) => c.id !== id))
  }

  return (
    <section style={{ marginTop: '2rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
      <h3 style={{ margin: '0 0 1rem', fontSize: '1.15rem' }}>Yorumlar ({comments.length})</h3>

      <form onSubmit={handleAdd} style={{ marginBottom: '1.25rem' }}>
        <textarea
          rows={3}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setError('')
          }}
          placeholder="Etkinlik hakkında düşüncelerini veya sorularını yaz..."
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            fontFamily: 'inherit',
            fontSize: '0.95rem',
            resize: 'vertical',
          }}
        />
        {error && <p style={{ color: '#dc2626', fontSize: '0.82rem', margin: '0.25rem 0 0' }}>{error}</p>}
        <button
          type="submit"
          style={{
            marginTop: '0.5rem',
            background: '#0f172a',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '0.55rem 1.1rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Yorum Yap
        </button>
      </form>

      {comments.length === 0 ? (
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Henüz yorum yapılmamış. İlk yorumu sen yaz!</p>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {comments.map((c) => (
            <div
              key={c.id}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '0.85rem 1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '0.92rem' }}>{c.author}</strong>
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.78rem', color: '#64748b' }}>{c.createdAt}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => handleToggleLike(c.id)}
                    style={{
                      background: c.likedByMe ? '#ffe4e6' : '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '999px',
                      padding: '0.2rem 0.6rem',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    {c.likedByMe ? '❤️' : '🤍'} {c.likes > 0 ? c.likes : ''}
                  </button>
                  {c.isMine && (
                    <button
                      type="button"
                      onClick={() => handleDelete(c.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#dc2626',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                      }}
                    >
                      Sil
                    </button>
                  )}
                </div>
              </div>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.92rem', color: '#334155', whiteSpace: 'pre-line' }}>
                {c.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}