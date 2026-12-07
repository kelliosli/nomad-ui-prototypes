import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { RatingLink } from '../components/GlassCard'
import { Tx } from '../components/Tx'
import { fill, useI18n, type Lang } from '../i18n/context'
import {
  EXAMPLE_TODAY,
  addDays,
  exampleTournaments,
  hasFreeSeat,
  isPast,
  weekRange,
  type CityId,
  type ExampleTournament,
  type FormatId,
} from '../mocks/tournaments'

type Chip =
  | 'open'
  | 'today'
  | 'live'
  | 'tomorrow'
  | 'week'
  | 'seats'
  | 'single'
  | 'double'
  | 'team'
  | 'beginners'
  | 'women'
  | 'nomad'

const RATING = ['any', '300', '800', '1500'] as const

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
  const { t, lang } = useI18n()
  const copy = t.tournaments
  const [query, setQuery] = useState('')
  const [month, setMonth] = useState('2026-12')
  const [city, setCity] = useState<CityId | 'all'>('astana')
  const [format, setFormat] = useState<FormatId | 'all'>('all')
  const [rating, setRating] = useState<(typeof RATING)[number]>('any')
  const [chips, setChips] = useState<Chip[]>([])
  const [showPast, setShowPast] = useState(false)
  const [view, setView] = useState<'list' | 'calendar'>('list')

  const months = useMemo(() => {
    const keys = [...new Set(exampleTournaments.map((item) => item.date.slice(0, 7)))].sort()
    return keys
  }, [])

  const week = weekRange()
  const tomorrow = addDays(EXAMPLE_TODAY, 1)

  const passes = (item: ExampleTournament) => {
    if (!item.date.startsWith(month)) return false
    if (city !== 'all' && item.city !== city) return false
    if (format !== 'all' && item.format !== format) return false
    if (rating !== 'any') {
      const cap = Number(rating)
      if (item.levelMax == null || item.levelMax > cap) return false
    }
    const blob = [
      copy.items[item.id as keyof typeof copy.items],
      copy.clubs[item.organizer],
      copy.cities[item.city],
      copy.venues[item.venue],
      item.slug,
    ]
      .join(' ')
      .toLowerCase()
    if (query.trim() && !blob.includes(query.trim().toLowerCase())) return false
    if (chips.includes('open') && item.status !== 'registration') return false
    if (chips.includes('today') && item.date !== EXAMPLE_TODAY) return false
    if (chips.includes('live') && item.status !== 'live') return false
    if (chips.includes('tomorrow') && item.date !== tomorrow) return false
    if (chips.includes('week') && (item.date < week.start || item.date > week.end)) return false
    if (chips.includes('seats') && !hasFreeSeat(item)) return false
    if (chips.includes('single') && item.format !== 'single') return false
    if (chips.includes('double') && item.format !== 'double') return false
    if (chips.includes('team') && item.format !== 'team') return false
    if (chips.includes('beginners') && !item.beginners && !(item.levelMax != null && item.levelMax <= 300)) return false
    if (chips.includes('women') && !item.categories.some((category) => category.id === 'women')) return false
    if (chips.includes('nomad') && item.organizer !== 'nomad') return false
    return true
  }

  const matched = exampleTournaments.filter(passes).sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start))
  const past = matched.filter(isPast)
  const upcoming = matched.filter((item) => !isPast(item))
  const mine = upcoming.find((item) => item.mineToday)
  const nextOpen = upcoming.find((item) => item.status === 'registration')
  const cityLabel = city === 'all' ? copy.allCities : copy.cities[city]
  const [year, monthNumber] = month.split('-').map(Number) as [number, number]
  const monthSentence = lang === 'en' ? `${copy.months[monthNumber - 1]} ${year}` : `${copy.months[monthNumber - 1].toLocaleLowerCase(lang === 'kk' ? 'kk' : 'ru')} ${year}`
  const dirty = query !== '' || month !== '2026-12' || city !== 'astana' || format !== 'all' || rating !== 'any' || chips.length > 0

  const chipList: { id: Chip; label: string }[] = [
    { id: 'open', label: copy.chipOpen },
    { id: 'today', label: copy.chipToday },
    { id: 'live', label: copy.chipLive },
    { id: 'tomorrow', label: copy.chipTomorrow },
    { id: 'week', label: copy.chipWeek },
    { id: 'seats', label: copy.chipSeats },
    { id: 'single', label: copy.chipSingle },
    { id: 'double', label: copy.chipDouble },
    { id: 'team', label: copy.chipTeam },
    { id: 'beginners', label: copy.chipBeginners },
    { id: 'women', label: copy.chipWomen },
    { id: 'nomad', label: copy.chipNomad },
  ]

  const toggle = (id: Chip) => setChips((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  const reset = () => {
    setQuery('')
    setMonth('2026-12')
    setCity('astana')
    setFormat('all')
    setRating('any')
    setChips([])
  }

  return (
    <main className="wrap schedule">
      <div className="schedule__head">
        <div>
          <h1 className="page-title">{copy.title}</h1>
          <p className="schedule__sub">{fill(copy.subtitle, { city: cityLabel, month: monthSentence })}</p>
        </div>
        <div className="seg" role="group" aria-label={copy.title}>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            {copy.list}
          </button>
          <button type="button" aria-pressed={view === 'calendar'} onClick={() => setView('calendar')}>
            {copy.calendar}
          </button>
        </div>
      </div>

      <label className="search">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.4 10.4 13.5 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} type="search" />
      </label>

      <div className="filters">
        <select aria-label={copy.months[0]} value={month} onChange={(event) => setMonth(event.target.value)}>
          {months.map((key) => {
            const [y, m] = key.split('-').map(Number) as [number, number]
            return (
              <option key={key} value={key}>
                {copy.months[m - 1]} {y}
              </option>
            )
          })}
        </select>
        <select aria-label={copy.allCities} value={city} onChange={(event) => setCity(event.target.value as CityId | 'all')}>
          <option value="all">{copy.allCities}</option>
          {(Object.keys(copy.cities) as CityId[]).map((id) => (
            <option key={id} value={id}>
              {copy.cities[id]}
            </option>
          ))}
        </select>
        <select aria-label={copy.allFormats} value={format} onChange={(event) => setFormat(event.target.value as FormatId | 'all')}>
          <option value="all">{copy.allFormats}</option>
          <option value="single">{copy.formatSingle}</option>
          <option value="double">{copy.formatDouble}</option>
          <option value="team">{copy.formatTeam}</option>
          <option value="league">{copy.formatLeague}</option>
        </select>
        <select aria-label={copy.anyRating} value={rating} onChange={(event) => setRating(event.target.value as (typeof RATING)[number])}>
          <option value="any">{copy.anyRating}</option>
          <option value="300">{fill(copy.upTo, { n: 300 })}</option>
          <option value="800">{fill(copy.upTo, { n: 800 })}</option>
          <option value="1500">{fill(copy.upTo, { n: 1500 })}</option>
        </select>
        {dirty && (
          <button type="button" className="textbtn" onClick={reset}>
            {copy.reset}
          </button>
        )}
      </div>

      <div className="chips" role="toolbar">
        {chipList.map((chip) => (
          <button key={chip.id} type="button" className={chips.includes(chip.id) ? 'chip is-on' : 'chip'} aria-pressed={chips.includes(chip.id)} onClick={() => toggle(chip.id)}>
            {chip.label}
          </button>
        ))}
      </div>

      {mine && <MineStrip item={mine} />}

      {view === 'calendar' ? (
        <MonthGrid month={month} items={showPast ? matched : upcoming} />
      ) : upcoming.length === 0 && !(showPast && past.length) ? (
        <p className="empty">{copy.empty}</p>
      ) : (
        <div className="tlist">
          {upcoming.map((item) => (
            <TournamentCard key={item.id} item={item} nearest={nextOpen?.id === item.id} />
          ))}
        </div>
      )}

      {past.length > 0 && (
        <div className="past-block">
          <button type="button" className="textbtn textbtn--lg" aria-expanded={showPast} onClick={() => setShowPast((value) => !value)}>
            {showPast ? copy.hidePast : copy.showPast}
          </button>
          {showPast && view === 'list' && (
            <div className="tlist tlist--past">
              {past.map((item) => (
                <TournamentCard key={item.id} item={item} nearest={false} />
              ))}
            </div>
          )}
        </div>
      )}

      <p className="disclaimer">{copy.disclaimer}</p>
      <RatingLink>{t.home.ratingLink}</RatingLink>

      {nextOpen && (
        <div className="sticky-cta">
          <div>
            <strong>{copy.items[nextOpen.id as keyof typeof copy.items]}</strong>
            <span>{money(nextOpen.fee, lang)}</span>
          </div>
          <Link className="btn btn--primary" to={`/t/${nextOpen.slug}/enter`}>
            {copy.sticky}
          </Link>
        </div>
      )}
    </main>
  )
}

function MineStrip({ item }: { item: ExampleTournament }) {
  const { t } = useI18n()
  const copy = t.tournaments
  return (
    <section className="mine" aria-label={copy.myToday}>
      <div>
        <p className="mine__kicker">{copy.myToday}</p>
        <h2>{copy.items[item.id as keyof typeof copy.items]}</h2>
        <p>{fill(copy.mineMeta, { group: 3, table: 6, presence: copy.notInHall })}</p>
      </div>
      <div className="mine__actions">
        <Link className="btn btn--ghost" to={`/t/${item.slug}/checkin`}>
          {copy.imHere}
        </Link>
        <Link className="btn btn--primary" to={`/t/${item.slug}`}>
          {copy.open}
        </Link>
      </div>
    </section>
  )
}

function TournamentCard({ item, nearest }: { item: ExampleTournament; nearest: boolean }) {
  const { t, lang } = useI18n()
  const copy = t.tournaments
  const { day, month, weekday } = dayParts(item.date)
  const title = copy.items[item.id as keyof typeof copy.items]
  const seats = item.categories
    .map((category) => {
      const name = copy.cats[category.id]
      if (category.waitlist > 0) return fill(copy.seatWait, { name, taken: category.taken, max: category.max, wait: category.waitlist })
      return fill(copy.seat, { name, taken: category.taken, max: category.max })
    })
    .join(' · ')

  const badges = [
    item.status === 'live' ? copy.badgeLive : null,
    item.status === 'registration' ? copy.badgeOpen : null,
    nearest ? copy.badgeNext : null,
    item.status === 'full' ? copy.badgeFull : null,
    item.status === 'season' ? copy.badgeSeason : null,
    item.status === 'finished' ? copy.badgeDone : null,
    item.format === 'single' ? copy.formatSingle : item.format === 'double' ? copy.formatDouble : item.format === 'team' ? copy.formatTeam : copy.formatLeague,
  ].filter(Boolean) as string[]

  const action =
    item.status === 'live'
      ? { to: `/t/${item.slug}/live`, label: copy.watchLive, kind: 'primary' as const }
      : item.status === 'registration'
        ? { to: `/t/${item.slug}/enter`, label: copy.enter, kind: 'primary' as const }
        : item.status === 'season'
          ? { to: `/leagues/${item.leagueSlug ?? 'nomad-2026'}`, label: copy.toSeason, kind: 'ghost' as const }
          : item.status === 'full'
            ? { to: `/t/${item.slug}/enter`, label: copy.waitlist, kind: 'ghost' as const }
            : item.status === 'finished'
              ? { to: `/t/${item.slug}`, label: copy.results, kind: 'ghost' as const }
              : null

  return (
    <article className={`tcard${item.status === 'live' ? ' tcard--live' : ''}`} data-testid="tournament-card">
      <div className="tcard__date">
        <span className="tcard__day">{String(day).padStart(2, '0')}</span>
        <span className="tcard__wd">{copy.weekdays[weekday]}</span>
        <span className="tcard__dm">
          {day} {copy.monthsGen[month - 1]}
        </span>
      </div>
      <div className="tcard__body">
        <div className="pills">
          {badges.map((badge) => (
            <span key={badge} className={badge === copy.badgeLive ? 'pill pill--live' : 'pill'}>
              {badge}
            </span>
          ))}
        </div>
        <Link className="tcard__title" to={`/t/${item.slug}`}>
          {title}
        </Link>
        <p className="tcard__meta">
          {item.start}–{item.end} · {copy.clubs[item.organizer]} · {copy.cities[item.city]}
        </p>
        <p className="tcard__meta">{copy.venues[item.venue]}</p>
        <p className="tcard__seats">{seats}</p>
      </div>
      <div className="tcard__side">
        <p className="tcard__fee">{money(item.fee, lang)}</p>
        {action ? (
          <Link className={`btn btn--${action.kind}`} to={action.to}>
            <Tx text={action.label} />
          </Link>
        ) : (
          <span className="btn btn--ghost is-disabled">{copy.closed}</span>
        )}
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
              <Link key={item.id} to={`/t/${item.slug}`} title={copy.items[item.id as keyof typeof copy.items]}>
                {copy.items[item.id as keyof typeof copy.items]}
              </Link>
            ))}
          </div>
        )
      })}
    </div>
  )
}
