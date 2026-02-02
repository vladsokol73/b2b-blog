/**
 * Клиент REST API блога.
 * Все запросы идут на тот же хост (в dev — прокси Vite на backend).
 */

// --- Типы ответов API ---

/** Ответ со списком (пагинация Laravel). */
export type ApiListResponse<T> = {
  data: T[]
  links?: { first?: string; last?: string; next?: string | null; prev?: string | null }
  meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number }
}

/** Ответ с одним объектом (data: {...}). */
export type ApiItemResponse<T> = {
  data: T
}

// --- Типы сущностей ---

/** Статья в списке (заголовок, отрывок, дата). */
export type ArticleListItem = {
  id: number
  title: string
  excerpt: string
  created_at: string | null
}

/** Комментарий. */
export type Comment = {
  id: number
  author_name: string
  content: string
  created_at: string | null
}

/** Полная статья на странице просмотра (с комментариями). */
export type ArticleDetail = {
  id: number
  title: string
  content: string
  created_at: string | null
  comments: Comment[]
}

// --- Вспомогательные функции ---

/** GET/POST и т.д. с JSON; при ошибке — throw Error с текстом. */
async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`)
  }

  return (await res.json()) as T
}

/** Достаём data из ответа Laravel (иногда приходит { data: ... }, иногда сам объект). */
function unwrapData<T>(payload: unknown): T {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as { data: T }).data
  }
  return payload as T
}

// --- Публичные методы API ---

/** Список статей (при pageUrl — следующая страница пагинации). */
export async function fetchArticles(pageUrl?: string): Promise<ApiListResponse<ArticleListItem>> {
  return requestJson<ApiListResponse<ArticleListItem>>(pageUrl ?? '/api/articles')
}

/** Одна статья по id (с комментариями). */
export async function fetchArticle(id: number): Promise<ArticleDetail> {
  const payload = await requestJson<ApiItemResponse<ArticleDetail> | ArticleDetail>(`/api/articles/${id}`)
  return unwrapData<ArticleDetail>(payload)
}

/** Создать статью. После успеха возвращается созданная статья. */
export async function createArticle(input: { title: string; content: string }): Promise<ArticleDetail> {
  const payload = await requestJson<ApiItemResponse<ArticleDetail> | ArticleDetail>('/api/articles', {
    method: 'POST',
    body: JSON.stringify(input),
  })
  return unwrapData<ArticleDetail>(payload)
}

/** Добавить комментарий к статье. Возвращается созданный комментарий. */
export async function createComment(
  articleId: number,
  input: { author_name: string; content: string }
): Promise<Comment> {
  const payload = await requestJson<ApiItemResponse<Comment> | Comment>(
    `/api/articles/${articleId}/comments`,
    {
      method: 'POST',
      body: JSON.stringify(input),
    }
  )
  return unwrapData<Comment>(payload)
}
