import { Link, useLocation } from 'react-router'
import { fill, useI18n } from '../i18n/context'
import { childScreens, fillPath, matchScreen } from '../mocks/sitemap'

export function PlaceholderPage() {
  const { pathname } = useLocation()
  const { t } = useI18n()
  const found = matchScreen(pathname)
  const screen = found?.screen
  const params = found?.params ?? {}
  const copy = screen ? t.screens.entries[screen.id] : null
  const next = screen
    ? childScreens(screen.id).map((child) => ({
        to: fillPath(child.path, params),
        label: t.screens.entries[child.id].title,
        purpose: t.screens.entries[child.id].purpose,
      }))
    : []

  return (
    <main className="wrap placeholder">
      <p className="kicker">{t.placeholder.kicker}</p>
      <h1 className="page-title">{t.placeholder.title}</h1>
      <p className="lead">{copy?.purpose ?? t.placeholder.unknown}</p>
      <p className="route-code">
        <span>{t.placeholder.route}</span> {pathname}
      </p>
      {copy && <p className="placeholder__name">{copy.title}</p>}
      {next.length > 0 && (
        <>
          <h2 className="placeholder__next">{t.placeholder.next}</h2>
          <ul className="next-list">
            {next.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>
                  <strong>{item.label}</strong>
                  <span>{item.purpose}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="placeholder__back">
        <Link to="/">{t.placeholder.home}</Link>
        <Link to="/_screens">{t.placeholder.all}</Link>
      </p>
      {screen && <p className="disclaimer">{fill(t.screens.clicks, { n: screen.clicks })}</p>}
    </main>
  )
}
