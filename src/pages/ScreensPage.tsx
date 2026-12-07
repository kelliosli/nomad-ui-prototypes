import { Link } from 'react-router'
import { fill, useI18n } from '../i18n/context'
import { fillPath, groups, screens } from '../mocks/sitemap'

export function ScreensPage() {
  const { t } = useI18n()
  return (
    <main className="wrap screens">
      <h1 className="page-title">{t.screens.title}</h1>
      <p className="lead">{t.screens.lead}</p>
      {groups.map((group) => {
        const rows = screens.filter((screen) => screen.group === group)
        if (!rows.length) return null
        return (
          <section key={group} className="screen-group">
            <h2>{t.screens.groups[group]}</h2>
            <ul>
              {rows.map((screen) => {
                const copy = t.screens.entries[screen.id]
                const to = fillPath(screen.path, {})
                return (
                  <li key={screen.id}>
                    <Link to={to}>
                      <span className={screen.status === 'built' ? 'tag tag--on' : 'tag'}>
                        {screen.status === 'built' ? t.screens.built : t.screens.planned}
                      </span>
                      <strong>{copy.title}</strong>
                      <code>{screen.path}</code>
                      <span>{copy.purpose}</span>
                      <em>{fill(t.screens.clicks, { n: screen.clicks })}</em>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </main>
  )
}
