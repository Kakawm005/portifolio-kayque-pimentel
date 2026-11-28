import { profile } from '../data/profile.js'
import type { ContributionDay, GitHubActivity } from '../types/index.js'

const api = 'https://api.github.com'
const github = 'https://github.com'
const ttl = 15 * 60 * 1000
const staleLimit = 24 * 60 * 60 * 1000

type Repo = { language: string | null }
type Event = { type: string; repo: { name: string }; created_at: string }
type SearchResult = { total_count: number; incomplete_results: boolean }
type GraphResult = { data?: { user?: { contributionsCollection?: {
  totalCommitContributions: number
  contributionCalendar: {
    totalContributions: number
    weeks: { contributionDays: { date: string; weekday: number; contributionCount: number; contributionLevel: string }[] }[]
  }
} } } }

const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']
let cached: GitHubActivity | undefined
let expiresAt = 0
let pending: Promise<GitHubActivity> | undefined

async function get<T>(url: string, token?: string) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Kayque-Portfolio', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    signal: AbortSignal.timeout(6500),
  })
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status)
  return response.json() as Promise<T>
}

function calendarFromProfile(html: string) {
  const countById = new Map<string, number>()
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>\s*(No|[\d,]+) contributions? on\b/gi)) {
    const id = match[1].match(/\bfor="([^"]+)"/)?.[1]
    if (id) countById.set(id, match[2].toLowerCase() === 'no' ? 0 : Number(match[2].replaceAll(',', '')))
  }
  const days: ContributionDay[] = []
  for (const match of html.matchAll(/<td\b([^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*)>/g)) {
    const [, attrs] = match
    const date = attrs.match(/data-date="([^"]+)"/)?.[1]
    const id = attrs.match(/\bid="([^"]+)"/)?.[1]
    const level = attrs.match(/data-level="([0-4])"/)?.[1]
    const count = id ? countById.get(id) : undefined
    if (!date || level === undefined || count === undefined) continue
    days.push({ date, count, level: Number(level), weekday: new Date(date + 'T00:00:00Z').getUTCDay() })
  }
  if (days.length < 350) throw new Error('Calendário incompleto')
  days.sort((a, b) => a.date.localeCompare(b.date))
  const weeks: ContributionDay[][] = []
  for (const day of days) {
    if (!weeks.length || day.weekday === 0) weeks.push([])
    weeks[weeks.length - 1].push(day)
  }
  return { weeks, contributions: days.reduce((sum, day) => sum + day.count, 0) }
}

async function publicCalendar() {
  const response = await fetch(github + '/users/' + profile.username + '/contributions', {
    headers: { 'Accept-Language': 'en-US,en;q=0.9' }, signal: AbortSignal.timeout(6500),
  })
  if (!response.ok) throw new Error('Calendário indisponível')
  return calendarFromProfile(await response.text())
}

async function graphqlCalendar(token: string) {
  const response = await fetch(api + '/graphql', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', 'User-Agent': 'Kayque-Portfolio' },
    body: JSON.stringify({ query: 'query($login: String!) { user(login: $login) { contributionsCollection { totalCommitContributions contributionCalendar { totalContributions weeks { contributionDays { date weekday contributionCount contributionLevel } } } } } }', variables: { login: profile.username } }),
    signal: AbortSignal.timeout(6500),
  })
  if (!response.ok) throw new Error('GitHub GraphQL indisponível')
  const result: GraphResult = await response.json()
  const collection = result.data?.user?.contributionsCollection
  if (!collection) throw new Error('Calendário indisponível')
  return {
    commits: collection.totalCommitContributions,
    contributions: collection.contributionCalendar.totalContributions,
    weeks: collection.contributionCalendar.weeks.map((week) => week.contributionDays.map((day) => ({
      date: day.date, weekday: day.weekday, count: day.contributionCount, level: levels.indexOf(day.contributionLevel),
    }))),
  }
}

async function indexedCommits(token?: string) {
  const since = new Date()
  since.setUTCDate(since.getUTCDate() - 365)
  const query = encodeURIComponent('author:' + profile.username + ' author-date:>=' + since.toISOString().slice(0, 10) + ' is:public')
  const result = await get<SearchResult>(api + '/search/commits?q=' + query + '&per_page=1', token)
  if (result.incomplete_results) throw new Error('Resultados de busca incompletos')
  return result.total_count
}

async function repositoryLanguages(token?: string) {
  const counts = new Map<string, number>()
  let page = 1
  while (true) {
    const repos = await get<Repo[]>(api + '/users/' + profile.username + '/repos?type=owner&per_page=100&page=' + page, token)
    for (const { language } of repos) if (language) counts.set(language, (counts.get(language) ?? 0) + 1)
    if (repos.length < 100) break
    page++
  }
  return [...counts].map(([name, repositories]) => ({ name, repositories })).sort((a, b) => b.repositories - a.repositories)
}

const fallback = <T,>(request: Promise<T>) => request.catch(() => null)

async function collect(token?: string): Promise<GitHubActivity> {
  const userApi = api + '/users/' + profile.username
  const graph = token ? fallback(graphqlCalendar(token)) : Promise.resolve(null)
  const [user, languages, events, calendar, commits] = await Promise.all([
    fallback(get<{ public_repos: number }>(userApi, token)),
    fallback(repositoryLanguages(token)),
    fallback(get<Event[]>(userApi + '/events/public?per_page=30', token)),
    graph.then((result) => result ?? fallback(publicCalendar())),
    graph.then((result) => result?.commits ?? fallback(indexedCommits(token))),
  ])
  if (!user && !languages && !events && !calendar && commits === null) throw new Error('GitHub indisponível')
  const event = events?.reduce<Event | null>((latest, current) => !latest || current.created_at > latest.created_at ? current : latest, null)
  return {
    repositories: user?.public_repos ?? null,
    contributions: calendar?.contributions ?? null,
    commits,
    weeks: calendar?.weeks ?? null,
    languages,
    latest: event ? { type: event.type, repository: event.repo.name, date: event.created_at, url: github + '/' + event.repo.name } : null,
    updatedAt: new Date().toISOString(),
  }
}

export async function getGitHubActivity(token?: string) {
  if (cached && Date.now() < expiresAt) return cached
  if (!pending) {
    pending = collect(token).then((data) => {
      cached = data
      expiresAt = Date.now() + ttl
      return data
    }).finally(() => { pending = undefined })
  }
  try {
    return await pending
  } catch (error) {
    if (cached && Date.now() - Date.parse(cached.updatedAt) < staleLimit) return cached
    throw error
  }
}

export async function githubResponse(token?: string) {
  try {
    const activity = await getGitHubActivity(token)
    return {
      status: 200,
      cache: Date.now() - Date.parse(activity.updatedAt) < ttl ? 'public, s-maxage=900, stale-while-revalidate=3600' : 'no-store',
      body: activity,
    }
  } catch {
    return { status: 503, cache: 'no-store', body: { error: 'Atividade do GitHub temporariamente indisponível.' } }
  }
}
