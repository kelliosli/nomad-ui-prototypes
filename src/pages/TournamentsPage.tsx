import { useState } from 'react'
import { Link } from 'react-router'
import { RatingLink } from '../components/GlassCard'
import { Tx } from '../components/Tx'
import { useI18n, type Lang } from '../i18n/context'
import {
  EXAMPLE_TODAY,
  exampleTournaments,
  isPast,
  type BadgeId,
  type CityId,
  type ExampleTournament,
} from '../mocks/tournaments'

type When = 'all' | 'upcoming' | 'live' | 'finished'

function money(value: number, lang: Lang) {
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ru-RU').format(value)
  return `${formatted}\u00a0₸`
}

function dayParts(iso: string) {
  const [year, month, day] = iso.split('-').map(Number) as [number, number, number]
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  return { year, month, day, weekday }
}

export function TournamentsPage() {
  const { t } = useI18n()
  const copy = t.tournaments
  const [query, setQuery] = useState('')
  const [city, setCity] = useState<CityId | 'all'>('all')
  const [kind, setKind] = useState<'all' | 'leagues'>('all')
  const [when, setWhen] = useState<When>('all')
  const [seatsOnly, setSeatsOnly] = useState(false)
  const [view, setView] = useState<'list' | 'calendar'>('list')

  const passes = (item: ExampleTournament) => {
    if (city !== 'all' && item.city !== city) return false
    if (kind === 'leagues' && item.kind !== 'league') return false
    if (seatsOnly && !item.seats) return false
    const detail = copy.items[item.id]
    const blob = [detail.title, detail.when, detail.where, ...detail.lines].join(' ').toLowerCase()
    if (query.trim() && !blob.includes(query.trim().toLowerCase())) return false
    if (when === 'finished') return isPast(item)
    if (isPast(item)) return false
    if (when === 'live') return item.statuses.includes('live')
    if (when === 'upcoming') return item.statuses.includes('open') && !item.statuses.includes('live')
    return true
  }

  const visible = exampleTournaments.filter(passes).sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
  const mine = visible.find((item) => item.mineToday)
  const nextOpen = visible.find((item) => item.action === 'enter')

  const groups = new Map<string, ExampleTournament[]>()
  for (const item of visible) {
    groups.set(item.date, [...(groups.get(item.date) ?? []), item])
  }

  return (
    <main className="wrap schedule">
      <div className="schedule__head">
        <h1 className="page-title">{copy.title}</h1>
      </div>

      <label className="search">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.4 10.4 13.5 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} type="search" />
      </label>

      <div className="filterbar">
        <div className="seg seg--bar" role="group" aria-label={copy.whenAll}>
          {(
            [
              ['all', copy.whenAll],
              ['upcoming', copy.whenUpcoming],
              ['live', copy.whenLive],
              ['finished', copy.whenDone],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={when === id} onClick={() => setWhen(id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="seg seg--bar" role="group" aria-label={copy.list}>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            {copy.list}
          </button>
          <button type="button" aria-pressed={view === 'calendar'} onClick={() => setView('calendar')}>
            {copy.viewMonth}
          </button>
        </div>
        <div className="seg seg--bar" role="group" aria-label={copy.kindEvents}>
          <button type="button" aria-pressed={kind === 'all'} onClick={() => setKind('all')}>
            {copy.kindEvents}
          </button>
          <button type="button" aria-pressed={kind === 'leagues'} onClick={() => setKind('leagues')}>
            {copy.kindLeagues}
          </button>
        </div>
        <select className="filterbar__select" aria-label={copy.allCities} value={city} onChange={(event) => setCity(event.target.value as CityId | 'all')}>
          <option value="all">{copy.allCities}</option>
          {(Object.keys(copy.cities) as CityId[]).map((id) => (
            <option key={id} value={id}>
              {copy.cities[id]}
            </option>
          ))}
        </select>
        <label className="check-pill">
          <input type="checkbox" checked={seatsOnly} onChange={(event) => setSeatsOnly(event.target.checked)} />
          {copy.chipSeats}
        </label>
      </div>

      {mine && <MineStrip item={mine} />}

      {view === 'calendar' ? (
        <MonthGrid month="2026-12" items={visible} />
      ) : visible.length === 0 ? (
        <p className="empty">{copy.empty}</p>
      ) : (
        <div className="days">
          {[...groups.entries()].map(([date, items]) => (
            <DayGroup key={date} date={date} items={items} />
          ))}
        </div>
      )}

      <p className="disclaimer">{copy.disclaimer}</p>
      <RatingLink>{t.home.ratingLink}</RatingLink>

      {nextOpen && (
        <div className="sticky-cta">
          <div>
            <strong>{copy.items[nextOpen.id].title}</strong>
            <span>{copy.stickyDetail}</span>
          </div>
          <Link className="btn btn--primary" to={`/t/${nextOpen.slug}/enter`}>
            <Tx text={copy.sticky} />
          </Link>
        </div>
      )}
    </main>
  )
}

function MineStrip({ item }: { item: ExampleTournament }) {
  const { t } = useI18n()
  const copy = t.tournaments
  const detail = copy.items[item.id]
  return (
    <section className="mine" aria-label={copy.myToday}>
      <div>
        <p className="mine__kicker">{copy.myToday}</p>
        <h2>{detail.title}</h2>
        <p>{copy.mineMeta}</p>
      </div>
      <div className="mine__actions">
        <Link className="btn btn--ghost" to={`/t/${item.slug}/checkin`}>
          {copy.imHere}
        </Link>
        <Link className="btn btn--primary" to={`/t/${item.slug}`}>
          <Tx text={`${copy.open} →`} />
        </Link>
      </div>
    </section>
  )
}

function badgeLabel(copy: ReturnType<typeof useI18n>['t']['tournaments'], badge: BadgeId) {
  switch (badge) {
    case 'live':
      return copy.badgeLive
    case 'single':
      return copy.formatSingle
    case 'open':
      return copy.badgeOpen
    case 'near':
      return copy.badgeNext
    case 'league':
      return copy.badgeLeague
    case 'season':
      return copy.badgeSeason
    case 'full':
      return copy.badgeFull
    case 'double':
      return copy.formatDouble
    case 'team':
      return copy.formatTeam
    case 'done':
      return copy.badgeDone
  }
}

function DayGroup({ date, items }: { date: string; items: ExampleTournament[] }) {
  const { t } = useI18n()
  const copy = t.tournaments
  const { day, month, weekday } = dayParts(date)
  const dow = date === EXAMPLE_TODAY ? copy.todayDow : copy.weekdays[weekday]
  return (
    <section className="day">
      <header className="day__head">
        <span className="day__num">{String(day).padStart(2, '0')}</span>
        <div>
          <div className="day__dow">{dow}</div>
          <div className="day__label">
            {day} {copy.monthsGen[month - 1]}
          </div>
        </div>
      </header>
      <div className="tlist">
        {items.map((item) => (
          <TournamentCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

function TournamentCard({ item }: { item: ExampleTournament }) {
  const { t, lang } = useI18n()
  const copy = t.tournaments
  const detail = copy.items[item.id]
  const action =
    item.action === 'live'
      ? { to: `/t/${item.slug}/live`, label: `${copy.watchLive} →`, kind: 'primary' as const }
      : item.action === 'enter'
        ? { to: `/t/${item.slug}/enter`, label: copy.enter, kind: 'primary' as const }
        : item.action === 'season'
          ? { to: '/leagues/nomad-2026', label: `${copy.toSeason} →`, kind: 'primary' as const }
          : item.action === 'wait'
            ? { to: `/t/${item.slug}/enter`, label: copy.waitlist, kind: 'ghost' as const }
            : { to: `/t/${item.slug}`, label: copy.results, kind: 'ghost' as const }

  return (
    <article className={`tcard${item.statuses.includes('live') ? ' tcard--live' : ''}`} data-testid="tournament-card">
      <div className="tcard__body">
        <div className="pills">
          {item.badges.map((badge) => (
            <span key={badge} className={badge === 'live' ? 'pill pill--live' : 'pill'}>
              {badgeLabel(copy, badge)}
            </span>
          ))}
        </div>
        <Link className="tcard__title" to={`/t/${item.slug}`}>
          {detail.title}
        </Link>
        <p className="tcard__meta">{detail.when}</p>
        <p className="tcard__meta">{detail.where}</p>
        <div className="cats">
          {detail.lines.map((line, index) => {
            const flag = item.lines[index]
            return (
              <p key={line} className={flag?.wait ? 'cat cat--wait' : 'cat'}>
                {line}
                {flag?.fit && <span className="fit">{copy.fits}</span>}
              </p>
            )
          })}
        </div>
      </div>
      <div className="tcard__side">
        <p className="tcard__fee">{money(item.fee, lang)}</p>
        <p className="fee-hint">{detail.hint}</p>
        <Link className={`btn btn--${action.kind}`} to={action.to}>
          <Tx text={action.label} />
        </Link>
      </div>
    </article>
  )
}

function MonthGrid({ month, items }: { month: string; items: ExampleTournament[] }) {
  const { t } = useI18n()
  const copy = t.tournaments
  const [year, monthNumber] = month.split('-').map(Number) as [number, number]
  const days = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate()
  const lead = (new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay() + 6) % 7
  const byDay = new Map<number, ExampleTournament[]>()
  for (const item of items) {
    if (!item.date.startsWith(month)) continue
    const day = Number(item.date.slice(8))
    byDay.set(day, [...(byDay.get(day) ?? []), item])
  }
  const heads = [1, 2, 3, 4, 5, 6, 0].map((index) => copy.weekdays[index])
  return (
    <div className="month">
      {heads.map((label) => (
        <span key={label} className="month__wd">
          {label}
        </span>
      ))}
      {Array.from({ length: lead }, (_, index) => (
        <span key={`e${index}`} />
      ))}
      {Array.from({ length: days }, (_, index) => {
        const list = byDay.get(index + 1) ?? []
        const iso = `${month}-${String(index + 1).padStart(2, '0')}`
        return (
          <div key={iso} className={`month__cell${iso === EXAMPLE_TODAY ? ' is-today' : ''}${list.length ? ' has' : ''}`}>
            <span>{index + 1}</span>
            {list.map((item) => (
              <Link key={item.id} to={`/t/${item.slug}`} title={copy.items[item.id].title}>
                {copy.items[item.id].title}
              </Link>
            ))}
          </div>
        )
      })}
    </div>
  )
}
