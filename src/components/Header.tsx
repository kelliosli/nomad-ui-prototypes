import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useI18n } from '../i18n/context'
import { LangSwitch } from './LangSwitch'

function HouseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M2.5 7.2 8 2.8l5.5 4.4V13a1 1 0 0 1-1 1h-3.2V9.6H6.7V14H3.5a1 1 0 0 1-1-1V7.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const { t } = useI18n()
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    setMenu(false)
  }, [pathname])

  const links = [
    { to: '/tournaments', label: t.header.navTournaments },
    { to: '/rating', label: t.header.navRating },
    { to: '/clubs', label: t.header.navClubs },
  ]

  return (
    <header className="top">
      <div className="top__row wrap">
        <Link className="brand" to="/" aria-label="Nomad Table Tennis Academy">
          <img src="/logo-horizontal.webp" alt="" />
        </Link>
        {!home && (
          <nav className="top__nav" aria-label={t.header.sections}>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
        <div className="top__actions">
          {!home && (
            <button
              type="button"
              className="iconbtn top__burger"
              aria-expanded={menu}
              aria-label={menu ? t.header.close : t.header.menu}
              onClick={() => setMenu((value) => !value)}
            >
              {menu ? (
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              )}
            </button>
          )}
          <LangSwitch />
          <Link className="btn btn--ghost btn--quiet" to="/login/club">
            <HouseIcon />
            <span className="btn__full">{t.header.clubLogin}</span>
            <span className="btn__short">{t.header.clubLoginShort}</span>
          </Link>
          <Link className="btn btn--primary" to="/login">
            {t.header.login}
          </Link>
        </div>
      </div>
      {!home && menu && (
        <nav className="top__drawer wrap" aria-label={t.header.sections}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setMenu(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
