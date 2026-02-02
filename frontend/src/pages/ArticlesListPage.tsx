/**
 * Главная: список статей (заголовок, дата, краткое содержание).
 * Поддержка пагинации «Показать ещё».
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ApiListResponse, ArticleListItem } from '../api'
import { fetchArticles } from '../api'

/** Форматируем дату из ISO-строки для отображения. */
function formatDate(iso: string | null): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleString()
}

export function ArticlesListPage() {
  const [articles, setArticles] = useState<ArticleListItem[]>([])
  const [nextPageUrl, setNextPageUrl] = useState<string | null | undefined>(undefined)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasMorePages = useMemo(() => Boolean(nextPageUrl), [nextPageUrl])

  async function loadArticles(pageUrl?: string) {
    setLoading(true)
    setError(null)
    try {
      const response: ApiListResponse<ArticleListItem> = await fetchArticles(pageUrl)
      setArticles((prev) =>
        pageUrl ? [...prev, ...response.data] : response.data
      )
      setNextPageUrl(response.links?.next ?? null)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadArticles()
  }, [])

  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0 }}>Статьи</h2>
          <div className="muted">Заголовок, дата, краткое содержание</div>
        </div>
        <Link className="btn" to="/new">
          Добавить статью
        </Link>
      </div>

      {error && (
        <div className="card" style={{ borderColor: '#fecaca', background: '#fff1f2' }}>
          <b>Ошибка</b>
          <div style={{ whiteSpace: 'pre-wrap' }}>{error}</div>
        </div>
      )}

      {articles.length === 0 && !loading && !error && (
        <div className="card">
          Пока нет статей. Нажми «Добавить статью».
        </div>
      )}

      <div className="stack">
        {articles.map((article) => (
          <Link
            key={article.id}
            to={`/articles/${article.id}`}
            className="card stack"
            style={{ display: 'block' }}
          >
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0 }}>{article.title}</h3>
              <span className="muted">{formatDate(article.created_at)}</span>
            </div>
            <div className="muted" style={{ whiteSpace: 'pre-wrap' }}>
              {article.excerpt}
            </div>
          </Link>
        ))}
      </div>

      <div className="row">
        <button
          className="btn secondary"
          disabled={loading || !hasMorePages}
          onClick={() => void loadArticles(nextPageUrl ?? undefined)}
        >
          {loading ? 'Загрузка…' : hasMorePages ? 'Показать ещё' : 'Больше нет'}
        </button>
      </div>
    </div>
  )
}
