/**
 * Общая обёртка: шапка с логотипом/названием и навигация (Статьи, Новая статья).
 * Дочерние страницы рендерятся через <Outlet />.
 */
import { Link, Outlet, useLocation } from 'react-router-dom'

/** Ссылка в шапке с подсветкой активного пункта. */
function NavLink({ to, label }: { to: string; label: string }) {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link
      to={to}
      style={{
        padding: '8px 10px',
        borderRadius: 10,
        border: '1px solid #e2e8f0',
        background: isActive ? '#0f172a' : 'white',
        color: isActive ? 'white' : '#0f172a',
      }}
    >
      {label}
    </Link>
  )
}

export function Layout() {
  return (
    <div>
      <header style={{ background: 'white', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="row">
              <Link to="/" style={{ fontWeight: 800 }}>
                Blog
              </Link>
              <span className="muted"> / </span>
              <span className="muted">b2b.polis.online test</span>
            </div>
            <nav className="row">
              <NavLink to="/" label="Статьи" />
              <NavLink to="/new" label="Новая статья" />
            </nav>
          </div>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}
