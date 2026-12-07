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
  const cue = !cta
  return (
    <article className={`gcard${variant === 'hero' ? ' gcard--hero' : ''}${cue ? ' gcard--cue' : ''}`}>
      <Link className="gcard__main" to={href}>
        {cue && (
          <span className="gcard__cue" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16">
              <path
                d="M3 8h8.5M8.2 4.2 12.2 8l-4 3.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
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
