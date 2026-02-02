/**
 * Страница одной статьи: заголовок, текст, список комментариев и форма добавления комментария.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { ArticleDetail, Comment } from '../api'
import { createComment, fetchArticle } from '../api'

/** Форматируем дату из ISO-строки для отображения. */
function formatDate(iso: string | null): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleString()
}

export function ArticlePage() {
  const params = useParams()
  const articleId = useMemo(() => Number(params.id), [params.id])

  const [article, setArticle] = useState<ArticleDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [authorName, setAuthorName] = useState('')
  const [commentText, setCommentText] = useState('')
  const [commentSubmitting, setCommentSubmitting] = useState(false)
  const [commentError, setCommentError] = useState<string | null>(null)

  async function loadArticle() {
    if (!Number.isFinite(articleId) || articleId <= 0) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchArticle(articleId)
      setArticle(data)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadArticle()
  }, [articleId])

  async function handleSubmitComment(e: React.FormEvent) {
    e.preventDefault()
    if (!article) return
    setCommentSubmitting(true)
    setCommentError(null)
    try {
      const newComment: Comment = await createComment(article.id, {
        author_name: authorName.trim(),
        content: commentText.trim(),
      })
      setArticle((prev) =>
        prev ? { ...prev, comments: [newComment, ...prev.comments] } : prev
      )
      setAuthorName('')
      setCommentText('')
    } catch (err: unknown) {
      setCommentError(err instanceof Error ? err.message : String(err))
    } finally {
      setCommentSubmitting(false)
    }
  }

  if (!Number.isFinite(articleId) || articleId <= 0) {
    return (
      <div className="card">
        Некорректный id статьи. <Link to="/">На главную</Link>
      </div>
    )
  }

  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <Link className="btn secondary" to="/">
          ← К списку
        </Link>
        <div className="muted">{article ? formatDate(article.created_at) : ''}</div>
      </div>

      {error && (
        <div className="card" style={{ borderColor: '#fecaca', background: '#fff1f2' }}>
          <b>Ошибка</b>
          <div style={{ whiteSpace: 'pre-wrap' }}>{error}</div>
        </div>
      )}

      {loading && <div className="card">Загрузка…</div>}

      {article && (
        <>
          <article className="card stack">
            <h2 style={{ margin: 0 }}>{article.title}</h2>
            <div style={{ whiteSpace: 'pre-wrap' }}>{article.content}</div>
          </article>

          <section className="card stack">
            <h3 style={{ margin: 0 }}>Комментарии</h3>

            <form className="stack" onSubmit={handleSubmitComment}>
              <div className="row">
                <div className="field" style={{ flex: 1, minWidth: 220 }}>
                  <label>Имя</label>
                  <input
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Иван"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label>Комментарий</label>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Ваш комментарий…"
                  required
                />
              </div>
              {commentError && (
                <div style={{ color: '#b91c1c' }}>{commentError}</div>
              )}
              <div className="row">
                <button className="btn" disabled={commentSubmitting}>
                  {commentSubmitting ? 'Отправка…' : 'Добавить комментарий'}
                </button>
              </div>
            </form>

            {article.comments.length === 0 ? (
              <div className="muted">Пока нет комментариев.</div>
            ) : (
              <div className="stack">
                {article.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="card"
                    style={{ background: '#f8fafc' }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <b>{comment.author_name}</b>
                      <span className="muted">{formatDate(comment.created_at)}</span>
                    </div>
                    <div style={{ whiteSpace: 'pre-wrap' }}>{comment.content}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
