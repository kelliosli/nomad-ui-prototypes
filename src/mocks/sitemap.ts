/** Prototype sitemap. Any screen is at most four clicks from the home role card. */

export const groups = ['player', 'train', 'book', 'organize', 'coach', 'club', 'account', 'system'] as const
export type GroupId = (typeof groups)[number]

export const screens = [
  { id: 'home', path: '/', status: 'built', group: 'player', clicks: 0 },
  { id: 'play', path: '/play', status: 'planned', group: 'player', clicks: 1, parent: 'home' },
  { id: 'tournaments', path: '/tournaments', status: 'built', group: 'player', clicks: 1, parent: 'play' },
  { id: 'tournament', path: '/t/:tournamentSlug', status: 'planned', group: 'player', clicks: 2, parent: 'tournaments' },
  { id: 'enter', path: '/t/:tournamentSlug/enter', status: 'planned', group: 'player', clicks: 2, parent: 'tournament' },
  { id: 'live', path: '/t/:tournamentSlug/live', status: 'planned', group: 'player', clicks: 2, parent: 'tournament' },
  { id: 'checkin', path: '/t/:tournamentSlug/checkin', status: 'planned', group: 'player', clicks: 2, parent: 'tournament' },
  { id: 'rating', path: '/rating', status: 'planned', group: 'player', clicks: 1, parent: 'play' },
  { id: 'ratingHow', path: '/rating/how', status: 'planned', group: 'player', clicks: 2, parent: 'rating' },
  { id: 'player', path: '/players/:playerId', status: 'planned', group: 'player', clicks: 2, parent: 'rating' },
  { id: 'me', path: '/me', status: 'planned', group: 'player', clicks: 2, parent: 'play' },
  { id: 'entries', path: '/me/entries', status: 'planned', group: 'player', clicks: 3, parent: 'me' },
  { id: 'train', path: '/train', status: 'planned', group: 'train', clicks: 1, parent: 'home' },
  { id: 'coaches', path: '/train/coaches', status: 'planned', group: 'train', clicks: 2, parent: 'train' },
  { id: 'groups', path: '/train/groups', status: 'planned', group: 'train', clicks: 2, parent: 'train' },
  { id: 'clubs', path: '/clubs', status: 'planned', group: 'train', clicks: 2, parent: 'train' },
  { id: 'club', path: '/club/:clubSlug', status: 'planned', group: 'train', clicks: 3, parent: 'clubs' },
  { id: 'booking', path: '/booking', status: 'planned', group: 'book', clicks: 1, parent: 'home' },
  { id: 'slots', path: '/club/:clubSlug/booking', status: 'planned', group: 'book', clicks: 2, parent: 'booking' },
  { id: 'bookingDone', path: '/booking/done', status: 'planned', group: 'book', clicks: 3, parent: 'slots' },
  { id: 'organize', path: '/organize', status: 'planned', group: 'organize', clicks: 1, parent: 'home' },
  { id: 'newTournament', path: '/manage/tournaments/new', status: 'planned', group: 'organize', clicks: 2, parent: 'organize' },
  { id: 'leagues', path: '/leagues', status: 'planned', group: 'organize', clicks: 2, parent: 'organize' },
  { id: 'league', path: '/leagues/:leagueSlug', status: 'planned', group: 'organize', clicks: 2, parent: 'leagues' },
  { id: 'manageTournament', path: '/manage/tournaments/:tournamentId', status: 'planned', group: 'organize', clicks: 2, parent: 'organize' },
  { id: 'conduct', path: '/manage/tournaments/:tournamentId/conduct', status: 'planned', group: 'organize', clicks: 3, parent: 'manageTournament' },
  { id: 'coach', path: '/coach', status: 'planned', group: 'coach', clicks: 1, parent: 'home' },
  { id: 'students', path: '/manage/players', status: 'planned', group: 'coach', clicks: 2, parent: 'coach' },
  { id: 'sessions', path: '/coach/sessions', status: 'planned', group: 'coach', clicks: 2, parent: 'coach' },
  { id: 'clubAdmin', path: '/club-admin', status: 'planned', group: 'club', clicks: 1, parent: 'home' },
  { id: 'manage', path: '/manage', status: 'planned', group: 'club', clicks: 2, parent: 'clubAdmin' },
  { id: 'today', path: '/manage/today', status: 'planned', group: 'club', clicks: 3, parent: 'manage' },
  { id: 'desk', path: '/manage/bookings', status: 'planned', group: 'club', clicks: 3, parent: 'manage' },
  { id: 'hall', path: '/manage/settings', status: 'planned', group: 'club', clicks: 3, parent: 'manage' },
  { id: 'newClub', path: '/clubs/new', status: 'planned', group: 'club', clicks: 2, parent: 'clubAdmin' },
  { id: 'login', path: '/login', status: 'planned', group: 'account', clicks: 1, parent: 'home' },
  { id: 'loginClub', path: '/login/club', status: 'planned', group: 'account', clicks: 1, parent: 'home' },
  { id: 'register', path: '/register', status: 'planned', group: 'account', clicks: 2, parent: 'login' },
  { id: 'index', path: '/_screens', status: 'built', group: 'system', clicks: 0 },
] as const

export type Screen = (typeof screens)[number]
export type ScreenId = Screen['id']

const samples: Record<string, string> = {
  tournamentSlug: 'vecherniy-reyting-nomad',
  clubSlug: 'nomad-tta',
  leagueSlug: 'nomad-2026',
  playerId: '1042',
  tournamentId: '1',
}

export function fillPath(path: string, params: Record<string, string>) {
  return path.replace(/:([A-Za-z]+)/g, (_, name: string) => params[name] ?? samples[name] ?? name)
}

export function matchScreen(pathname: string): { screen: Screen; params: Record<string, string> } | null {
  const ordered = [...screens].sort((a, b) => b.path.split('/').length - a.path.split('/').length)
  for (const screen of ordered) {
    const names: string[] = []
    const pattern = screen.path.replace(/:([A-Za-z]+)/g, (_, name: string) => {
      names.push(name)
      return '([^/]+)'
    })
    const match = pathname.match(new RegExp(`^${pattern}$`))
    if (!match) continue
    const params: Record<string, string> = {}
    names.forEach((name, index) => {
      params[name] = decodeURIComponent(match[index + 1] ?? '')
    })
    return { screen, params }
  }
  return null
}

export function childScreens(id: ScreenId) {
  return screens.filter((screen) => 'parent' in screen && screen.parent === id)
}
