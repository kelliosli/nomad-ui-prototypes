/**
 * EXAMPLE DATA — not a live calendar.
 * “Today” is pinned to 7 December 2026 so the approved December mock stays stable.
 * Copy for titles, venues and category names lives in the locale files.
 */

export const EXAMPLE_TODAY = '2026-12-07'

export type CityId = 'astana' | 'almaty' | 'karaganda'
export type FormatId = 'single' | 'double' | 'team' | 'league'
export type OrganizerId = 'nomad' | 'forward' | 'open'
export type StatusId = 'live' | 'registration' | 'season' | 'full' | 'finished' | 'closed'
export type CategoryId = 'men' | 'women' | 'u800' | 'beginners' | 'pairsMen' | 'mixed' | 'teams' | 'top' | 'first'
export type VenueId = 'academy' | 'forward' | 'knus'

export type ExampleCategory = {
  id: CategoryId
  taken: number
  max: number
  waitlist: number
}

export type ExampleTournament = {
  id: string
  slug: string
  date: string
  start: string
  end: string
  city: CityId
  fee: number
  format: FormatId
  levelMax: number | null
  status: StatusId
  organizer: OrganizerId
  venue: VenueId
  beginners?: boolean
  mineToday?: boolean
  leagueSlug?: string
  categories: ExampleCategory[]
}

export const exampleTournaments: ExampleTournament[] = [
  {
    id: 'evening',
    slug: 'vecherniy-reyting-nomad',
    date: '2026-12-07',
    start: '18:00',
    end: '22:00',
    city: 'astana',
    fee: 3000,
    format: 'single',
    levelMax: 800,
    status: 'live',
    organizer: 'nomad',
    venue: 'academy',
    mineToday: true,
    categories: [
      { id: 'men', taken: 18, max: 32, waitlist: 0 },
      { id: 'women', taken: 9, max: 16, waitlist: 0 },
      { id: 'u800', taken: 11, max: 20, waitlist: 0 },
    ],
  },
  {
    id: 'wednesday',
    slug: 'otkrytyj-rejting-sredy',
    date: '2026-12-09',
    start: '19:00',
    end: '22:30',
    city: 'astana',
    fee: 4000,
    format: 'single',
    levelMax: null,
    status: 'registration',
    organizer: 'nomad',
    venue: 'academy',
    categories: [
      { id: 'men', taken: 14, max: 24, waitlist: 0 },
      { id: 'women', taken: 6, max: 16, waitlist: 0 },
      { id: 'u800', taken: 4, max: 16, waitlist: 0 },
    ],
  },
  {
    id: 'league',
    slug: 'liga-nomad-tur-4',
    date: '2026-12-10',
    start: '18:00',
    end: '21:00',
    city: 'astana',
    fee: 12000,
    format: 'league',
    levelMax: null,
    status: 'season',
    organizer: 'nomad',
    venue: 'knus',
    leagueSlug: 'nomad-2026',
    categories: [
      { id: 'top', taken: 6, max: 8, waitlist: 0 },
      { id: 'first', taken: 8, max: 8, waitlist: 2 },
    ],
  },
  {
    id: 'weekend',
    slug: 'kubok-vyhodnogo-dnya',
    date: '2026-12-12',
    start: '10:00',
    end: '18:00',
    city: 'astana',
    fee: 5000,
    format: 'single',
    levelMax: 300,
    status: 'registration',
    organizer: 'nomad',
    venue: 'academy',
    beginners: true,
    categories: [
      { id: 'beginners', taken: 8, max: 24, waitlist: 0 },
      { id: 'men', taken: 20, max: 32, waitlist: 0 },
      { id: 'women', taken: 6, max: 16, waitlist: 0 },
    ],
  },
  {
    id: 'forward',
    slug: 'parnyj-turnir-forvard',
    date: '2026-12-12',
    start: '11:00',
    end: '16:00',
    city: 'astana',
    fee: 6000,
    format: 'double',
    levelMax: null,
    status: 'registration',
    organizer: 'forward',
    venue: 'forward',
    categories: [
      { id: 'pairsMen', taken: 10, max: 16, waitlist: 0 },
      { id: 'mixed', taken: 4, max: 8, waitlist: 0 },
    ],
  },
  {
    id: 'open',
    slug: 'astana-open',
    date: '2026-12-13',
    start: '09:00',
    end: '20:00',
    city: 'astana',
    fee: 5000,
    format: 'single',
    levelMax: null,
    status: 'registration',
    organizer: 'open',
    venue: 'knus',
    categories: [
      { id: 'men', taken: 40, max: 64, waitlist: 0 },
      { id: 'women', taken: 18, max: 32, waitlist: 0 },
      { id: 'u800', taken: 12, max: 24, waitlist: 0 },
    ],
  },
  {
    id: 'teams',
    slug: 'komandnyj-kubok-astany',
    date: '2026-12-16',
    start: '10:00',
    end: '19:00',
    city: 'astana',
    fee: 15000,
    format: 'team',
    levelMax: null,
    status: 'full',
    organizer: 'nomad',
    venue: 'knus',
    categories: [{ id: 'teams', taken: 8, max: 8, waitlist: 3 }],
  },
  {
    id: 'nye',
    slug: 'prednovogodnij-otkrytyj',
    date: '2026-12-20',
    start: '11:00',
    end: '18:00',
    city: 'astana',
    fee: 4000,
    format: 'single',
    levelMax: null,
    status: 'registration',
    organizer: 'nomad',
    venue: 'academy',
    categories: [
      { id: 'men', taken: 4, max: 32, waitlist: 0 },
      { id: 'women', taken: 2, max: 16, waitlist: 0 },
    ],
  },
  {
    id: 'pastEvening',
    slug: 'vecherniy-reyting-2-dekabrya',
    date: '2026-12-02',
    start: '18:00',
    end: '22:00',
    city: 'astana',
    fee: 3000,
    format: 'single',
    levelMax: 800,
    status: 'finished',
    organizer: 'nomad',
    venue: 'academy',
    categories: [
      { id: 'men', taken: 28, max: 32, waitlist: 0 },
      { id: 'women', taken: 14, max: 16, waitlist: 0 },
    ],
  },
  {
    id: 'pastCup',
    slug: 'kubok-nachala-dekabrya',
    date: '2026-12-05',
    start: '10:00',
    end: '18:00',
    city: 'astana',
    fee: 4000,
    format: 'single',
    levelMax: null,
    status: 'finished',
    organizer: 'nomad',
    venue: 'academy',
    categories: [
      { id: 'men', taken: 32, max: 32, waitlist: 4 },
      { id: 'women', taken: 16, max: 16, waitlist: 1 },
    ],
  },
  {
    id: 'almaty',
    slug: 'otkrytyj-rejting-almaty',
    date: '2026-12-14',
    start: '19:00',
    end: '22:00',
    city: 'almaty',
    fee: 3500,
    format: 'single',
    levelMax: 800,
    status: 'registration',
    organizer: 'nomad',
    venue: 'academy',
    categories: [
      { id: 'men', taken: 8, max: 24, waitlist: 0 },
      { id: 'women', taken: 3, max: 12, waitlist: 0 },
    ],
  },
  {
    id: 'karaganda',
    slug: 'vecherniy-karaganda',
    date: '2026-12-18',
    start: '18:30',
    end: '21:30',
    city: 'karaganda',
    fee: 2500,
    format: 'single',
    levelMax: 300,
    status: 'registration',
    organizer: 'forward',
    venue: 'forward',
    beginners: true,
    categories: [
      { id: 'beginners', taken: 5, max: 16, waitlist: 0 },
      { id: 'men', taken: 6, max: 16, waitlist: 0 },
    ],
  },
  {
    id: 'november',
    slug: 'noyabrskij-kubok',
    date: '2026-11-28',
    start: '11:00',
    end: '17:00',
    city: 'astana',
    fee: 4000,
    format: 'single',
    levelMax: null,
    status: 'finished',
    organizer: 'nomad',
    venue: 'academy',
    categories: [
      { id: 'men', taken: 24, max: 24, waitlist: 0 },
      { id: 'women', taken: 12, max: 16, waitlist: 0 },
    ],
  },
]

export function hasFreeSeat(item: ExampleTournament) {
  return item.categories.some((category) => category.taken < category.max)
}

export function isPast(item: ExampleTournament) {
  return item.status === 'finished' || item.status === 'closed' || item.date < EXAMPLE_TODAY
}

export function weekRange(today = EXAMPLE_TODAY) {
  const [year, month, day] = today.split('-').map(Number) as [number, number, number]
  const date = new Date(Date.UTC(year, month - 1, day))
  const mondayOffset = (date.getUTCDay() + 6) % 7
  const start = new Date(date)
  start.setUTCDate(date.getUTCDate() - mondayOffset)
  const end = new Date(start)
  end.setUTCDate(start.getUTCDate() + 6)
  const iso = (value: Date) => value.toISOString().slice(0, 10)
  return { start: iso(start), end: iso(end) }
}

export function addDays(iso: string, days: number) {
  const [year, month, day] = iso.split('-').map(Number) as [number, number, number]
  const date = new Date(Date.UTC(year, month - 1, day + days))
  return date.toISOString().slice(0, 10)
}
