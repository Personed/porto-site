import data from './data.json'
import type { GateState, TaskState, Track } from './types'
export type { GateState }

// English ships with the entry chunk; Portuguese is a lazy chunk loaded on demand
// (`import('./pt')` in App), so an English visit never downloads the PT corpus.
export { en } from './en'

export const links = {
  discord: 'https://discord.gg/moesuito',
  youtube: 'https://youtube.com/@moesuito',
  prd: 'https://moesuito-dev.github.io/victory-native-prd/',
}

export interface Task {
  id: string
  title: string
  track: Track
  stage: number
  state: TaskState
  blockedBy: string[]
  gates: string[]
  feeds: string[]
}
export interface Gate {
  id: string
  name: string
  state: GateState
}

export const tasks = data.tasks as Task[]
export const gates = data.gates as Gate[]
export const syncedAt = data.syncedAt

export interface LastMerge {
  at: string
  repo: string
  number: number
  url: string
}
export const lastMerge = (data.lastMerge ?? null) as LastMerge | null

export const stateOrder: TaskState[] = ['done', 'in-progress', 'free', 'blocked', 'needs-maintainer', 'open']
export const trackOrder: Track[] = ['bench', 'study', 'poc', 'core']

export function countBy(list: Task[]) {
  const n = Object.fromEntries(stateOrder.map((s) => [s, 0])) as Record<TaskState, number>
  for (const t of list) {
    // Data is validated at sync time; ignore unknown states at runtime instead of creating NaN.
    if (Object.hasOwn(n, t.state)) n[t.state]++
  }
  return n
}

const storedCounts = (data as { trackCounts?: Record<Track, Partial<Record<TaskState, number>>> }).trackCounts
/** The progress card's numbers: the issues of each track, by state (scripts/track-counts.mjs). Older data: the task files. */
export const trackCounts = Object.fromEntries(
  trackOrder.map((t) => [t, { ...countBy([]), ...(storedCounts?.[t] ?? countBy(tasks.filter((x) => x.track === t))) }]),
) as Record<Track, Record<TaskState, number>>
export const sum = (n: Record<TaskState, number>) => stateOrder.reduce((total, s) => total + n[s], 0)

// Contributor ranking, computed by scripts/sync.mjs (scripts/ranking.mjs). Only public logins and avatar URLs.
export interface RankedPr {
  repo: string
  number: number
  size: number
  /** null: not graded yet, only the size counts. */
  difficulty: number | null
  evidence: number | null
  total: number
}
export interface RankingRow {
  rank: number
  login: string
  avatar: string
  points: number
  prs: number
  reviews: number
  reviewPoints: number
  firstMerge: string | null
  list: RankedPr[]
}
export interface Ranking {
  generatedAt: string
  repos: string[]
  rows: RankingRow[]
}
const stored = ((data as unknown as { ranking?: Ranking }).ranking ?? null) as Ranking | null
// Data synced before the weighted ranking has no list of pull requests: show the people without it.
export const ranking: Ranking | null = stored && {
  ...stored,
  rows: stored.rows.map((r) => ({ ...r, list: r.list ?? [], reviewPoints: r.reviewPoints ?? 0 })),
}
