/**
 * Корень приложения: маршруты и общий Layout (шапка + меню).
 */
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ArticlePage } from './pages/ArticlePage'
import { ArticlesListPage } from './pages/ArticlesListPage'
import { NewArticlePage } from './pages/NewArticlePage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ArticlesListPage />} />
        <Route path="/articles/:id" element={<ArticlePage />} />
        <Route path="/new" element={<NewArticlePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
