/**
 * Форма создания новой статьи (заголовок + текст, без WYSIWYG по ТЗ).
 * После успешного сохранения — редирект на страницу созданной статьи.
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createArticle } from '../api'

export function NewArticlePage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const created = await createArticle({
        title: title.trim(),
        content: content.trim(),
      })
      navigate(`/articles/${created.id}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="stack">
      <div>
        <h2 style={{ margin: 0 }}>Новая статья</h2>
        <div className="muted">Простая форма без WYSIWYG</div>
      </div>

      <form className="card stack" onSubmit={handleSubmit}>
        <div className="field">
          <label>Заголовок</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Заголовок…"
            required
          />
        </div>
        <div className="field">
          <label>Текст</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Текст…"
            required
          />
        </div>
        {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
        <div className="row">
          <button className="btn" disabled={submitting}>
            {submitting ? 'Сохранение…' : 'Опубликовать'}
          </button>
        </div>
      </form>
    </div>
  )
}
