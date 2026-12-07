import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Tx } from './Tx'

type Props = {
  n: string
  title: string
  text: string
  href: string
  variant?: 'hero' | 'default'
  cta?: { href: string; label: string }
}

export function GlassCard({ n, title, text, href, variant = 'default', cta }: Props) {
  return (
    <article className={`gcard${variant === 'hero' ? ' gcard--hero' : ''}`}>
      <Link className="gcard__main" to={href}>
        <h2 className="gcard__title">{title}</h2>
        <p className="gcard__text">{text}</p>
      </Link>
      {cta && (
        <Link className="btn btn--primary gcard__cta" to={cta.href}>
          <Tx text={cta.label} />
        </Link>
      )}
      <span className="gcard__num" aria-hidden="true">
        {n}
      </span>
    </article>
  )
}

export function RatingLink({ children }: { children: ReactNode }) {
  return (
    <Link className="quiet-link" to="/rating">
      {typeof children === 'string' ? <Tx text={children} /> : children}
    </Link>
  )
}
