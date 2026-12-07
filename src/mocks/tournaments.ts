/**
 * EXAMPLE DATA — not a live calendar.
 * Copy matches the approved tournaments mock. “Today” is 7 December 2026.
 */

export const EXAMPLE_TODAY = '2026-12-07'

export type CityId = 'astana' | 'almaty' | 'karaganda'
export type TournamentId = 'evening' | 'wednesday' | 'league' | 'weekend' | 'forward' | 'open' | 'teams' | 'nye' | 'saturday'
export type StatusFlag = 'live' | 'today' | 'open' | 'done'
export type BadgeId = 'live' | 'single' | 'open' | 'near' | 'league' | 'season' | 'full' | 'double' | 'team' | 'done'

export type ExampleLine = { wait?: boolean; fit?: boolean }

export type ExampleTournament = {
  id: TournamentId
  slug: string
  date: string
  city: CityId
  fee: number
  kind: 'tournament' | 'league'
  format: 'single' | 'double' | 'team'
  statuses: StatusFlag[]
  club: 'nomad' | 'forward'
  fit: boolean
  seats: boolean
  cats: string[]
  mineToday?: boolean
  action: 'live' | 'enter' | 'season' | 'wait' | 'results'
  badges: BadgeId[]
  lines: ExampleLine[]
}

export const exampleTournaments: ExampleTournament[] = [
  {
    id: 'evening',
    slug: 'vecherniy-reyting-nomad',
    date: '2026-12-07',
    city: 'astana',
    fee: 3000,
    kind: 'tournament',
    format: 'single',
    statuses: ['live', 'today'],
    club: 'nomad',
    fit: true,
    seats: false,
    cats: ['r500', 'open'],
    mineToday: true,
    action: 'live',
    badges: ['live', 'single'],
    lines: [{ fit: true }, { fit: true }],
  },
  {
    id: 'wednesday',
    slug: 'otkrytyj-rejting-sredy',
    date: '2026-12-09',
    city: 'astana',
    fee: 4000,
    kind: 'tournament',
    format: 'single',
    statuses: ['open'],
    club: 'nomad',
    fit: true,
    seats: true,
    cats: ['r350', 'r600', 'women', 'open'],
    action: 'enter',
    badges: ['open', 'near', 'single'],
    lines: [{}, { fit: true }, { wait: true }, { fit: true }],
  },
  {
    id: 'league',
    slug: 'liga-nomad-tur-4',
    date: '2026-12-10',
    city: 'astana',
    fee: 12000,
    kind: 'league',
    format: 'single',
    statuses: ['open'],
    club: 'nomad',
    fit: true,
    seats: true,
    cats: ['open'],
    action: 'season',
    badges: ['league', 'season', 'single'],
    lines: [{ fit: true }, { wait: true }],
  },
  {
    id: 'weekend',
    slug: 'kubok-vyhodnogo-dnya',
    date: '2026-12-12',
    city: 'astana',
    fee: 5000,
    kind: 'tournament',
    format: 'single',
    statuses: ['open'],
    club: 'nomad',
    fit: true,
    seats: true,
    cats: ['r400', 'r800', 'open'],
    action: 'enter',
    badges: ['open', 'single'],
    lines: [{ fit: true }, { fit: true }, { wait: true }],
  },
  {
    id: 'forward',
    slug: 'parnyj-turnir-forvard',
    date: '2026-12-12',
    city: 'astana',
    fee: 6000,
    kind: 'tournament',
    format: 'double',
    statuses: ['open'],
    club: 'forward',
    fit: false,
    seats: true,
    cats: ['men', 'mix'],
    action: 'enter',
    badges: ['open', 'double'],
    lines: [{}, { wait: true }],
  },
  {
    id: 'open',
    slug: 'astana-open',
    date: '2026-12-13',
    city: 'astana',
    fee: 5000,
    kind: 'tournament',
    format: 'single',
    statuses: ['open'],
    club: 'nomad',
    fit: true,
    seats: true,
    cats: ['r300', 'r500', 'r800', 'women', 'open'],
    action: 'enter',
    badges: ['open', 'single'],
    lines: [{}, { fit: true }, { wait: true }, { wait: true }, { fit: true }],
  },
  {
    id: 'teams',
    slug: 'komandnyj-kubok-astany',
    date: '2026-12-16',
    city: 'astana',
    fee: 15000,
    kind: 'tournament',
    format: 'team',
    statuses: ['open'],
    club: 'forward',
    fit: false,
    seats: false,
    cats: ['open'],
    action: 'wait',
    badges: ['full', 'team'],
    lines: [{ wait: true }],
  },
  {
    id: 'nye',
    slug: 'prednovogodnij-otkrytyj',
    date: '2026-12-20',
    city: 'astana',
    fee: 4000,
    kind: 'tournament',
    format: 'single',
    statuses: ['open'],
    club: 'nomad',
    fit: true,
    seats: true,
    cats: ['r600', 'women', 'open'],
    action: 'enter',
    badges: ['open', 'single'],
    lines: [{ fit: true }, {}, { fit: true }],
  },
  {
    id: 'saturday',
    slug: 'subbotnij-rejting',
    date: '2026-12-05',
    city: 'astana',
    fee: 3000,
    kind: 'tournament',
    format: 'single',
    statuses: ['done'],
    club: 'nomad',
    fit: true,
    seats: false,
    cats: ['r500', 'open'],
    action: 'results',
    badges: ['done', 'single'],
    lines: [{}, {}],
  },
]

export function isPast(item: ExampleTournament) {
  return item.statuses.includes('done') || item.date < EXAMPLE_TODAY
}
