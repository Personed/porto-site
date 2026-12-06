// Contributor ranking, computed at sync time (the page never calls the GitHub API).
//
// Rule (also written on the page). Each merged pull request is worth 1 to 20 points:
//   - size 0-6, computed here: (added lines of code + half the added lines of Markdown) / 250;
//   - difficulty 0-10 and tests and evidence 0-4, graded by AI without seeing the author.
// Paperwork (difficulty 0 or 1): all of a person's paperwork merged in one week (Monday to Sunday, UTC) is worth 1 point.
// Reviews of someone else's merged pull request are worth 0, 1 or 3 points, once per pull request.
// One-point reviews of difficulty 0/1 pull requests share one point per reviewer and week. Reviews
// graded as correctness, or worth 3 points, are exempt from that cap.
// Ties: whoever had a pull request merged first. Excluded: moesuito (the maintainer; the agents also
// open pull requests with that account) and bots.
//
// The grades live outside every repository (their reasons may describe private work):
//   scores.csv   repo,number,difficulty,evidence,reason
//   reviews.csv  repo,number,reviewer,points,reason[,category] — category `correctness` exempts a review
//   from the paperwork-review cap; older rows without it follow the conservative capped default.
// in $RANKING_DIR, or in `ranking/` next to the porto checkout. Only the numbers are read. Without the
// files, the grades already published in data.json are reused.
//
// Only the public login and the public avatar URL are kept, never the profile name.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ORG = 'moesuito-dev'
const REPOS = ['porto', 'victory-native', 'porto-site', 'victory-native-prd', 'larp']
export const RANKING_REPOS = REPOS.map((r) => `${ORG}/${r}`)
const EXCLUDED = new Set(['moesuito'])
const NOT_COUNTED = /\.(json|csv|txt|svg|png|lock|jpe?g|gif|webp|ico)$|(^|\/)(pnpm-lock\.yaml|yarn\.lock)$|(^|\/)(dist|node_modules|vendor)\/|\.min\.(js|css)$/i

function excluded(author) {
  const login = (author?.login ?? '').toLowerCase()
  return !login || EXCLUDED.has(login) || author.is_bot === true || login.includes('[bot]') || login.includes('dependabot')
}
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0) // ordinal, not locale: the same order on every machine
const round1 = (n) => Math.round((n + Number.EPSILON) * 10) / 10
/** The Monday (UTC) of the week of a merge date, as YYYY-MM-DD. */
export const weekOf = (iso) => {
  const d = new Date(iso)
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7))
  return d.toISOString().slice(0, 10)
}
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

/** Pure: the changed files of a pull request (`filename, additions`) -> its size points (0 to 6). */
export function sizePoints(files) {
  let lines = 0
  for (const f of files) {
    if (NOT_COUNTED.test(f.filename)) continue
    lines += /\.md$/i.test(f.filename) ? f.additions / 2 : f.additions
  }
  return round1(Math.min(6, lines / 250))
}

/** Pure: CSV text (quoted fields allowed) -> array of objects keyed by the header. */
export function parseCsv(text) {
  const rows = [[]]
  let field = ''
  let quoted = false
  const src = text.replace(/^\uFEFF/, '')
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { field += '"'; i++ } else if (ch === '"') quoted = false
      else field += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') { rows.at(-1).push(field); field = '' }
    else if (ch === '\n') { rows.at(-1).push(field); field = ''; rows.push([]) }
    else if (ch !== '\r') field += ch
  }
  if (field || rows.at(-1).length) rows.at(-1).push(field)
  const [head, ...body] = rows.filter((r) => r.length && r.some(Boolean))
  return (body ?? []).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])))
}

/**
 * Pure. `prs`: merged pull requests with `repo` (short name), number, author, mergedAt, reviews.
 * `sizes`, `grades`, `reviewPoints`: Maps keyed by `repo#number` (and `repo#number login` for reviews).
 * `reviewSums`: each person's published sum, used instead of `reviewPoints` when the review grades are not at hand.
 */
export function rank(prs, { sizes, grades, reviewPoints, reviewSums = null }) {
  const people = new Map()
  const reviewCredits = []
  const parseReviewCredit = (value) =>
    typeof value === 'number'
      ? { points: value, correctness: false } // tests and older callers have no category
      : { points: value?.points ?? 0, correctness: value?.correctness === true }
  const person = (login) => {
    if (!people.has(login)) people.set(login, { login, first: null, list: [], reviews: 0, reviewPoints: 0 })
    return people.get(login)
  }
  for (const pr of prs) {
    const id = `${pr.repo}#${pr.number}`
    const authorLogin = pr.author?.login ?? ''
    const grade = grades.get(id)
    if (!excluded(pr.author)) {
      const p = person(authorLogin)
      const merged = pr.mergedAt ?? ''
      if (merged && (p.first === null || merged < p.first)) p.first = merged
      const size = sizes.get(id) ?? 0
      p.list.push({
        repo: pr.repo,
        number: pr.number,
        size,
        difficulty: grade?.difficulty ?? null, // null: not graded yet, only the size counts
        evidence: grade?.evidence ?? null,
        total: round1(clamp(size + (grade?.difficulty ?? 0) + (grade?.evidence ?? 0), 1, 20)),
        merged: pr.mergedAt ?? '', // used below, not published
      })
    }
    const reviewers = new Set()
    for (const rv of pr.reviews ?? []) {
      if (!excluded(rv.author) && rv.author.login !== authorLogin) reviewers.add(rv.author.login)
    }
    for (const login of reviewers) {
      const p = person(login)
      p.reviews++
      reviewCredits.push({
        login,
        id,
        merged: pr.mergedAt ?? '',
        difficulty: grade?.difficulty ?? null,
        ...parseReviewCredit(reviewPoints.get(`${id} ${login}`)),
      })
    }
  }
  // Paperwork counts once per person and week: the first one merged takes the point, the others are worth 0.
  for (const p of people.values()) {
    const weeks = new Set()
    for (const x of [...p.list].sort((a, b) => cmp(a.merged, b.merged) || cmp(a.repo, b.repo) || a.number - b.number)) {
      if (x.difficulty !== null && x.difficulty <= 1) {
        const week = weekOf(x.merged)
        x.total = weeks.has(week) ? 0 : 1
        weeks.add(week)
      }
      delete x.merged
    }
  }
  // One-point reviews of paperwork share one point per reviewer and week. Correctness reviews and
  // reviews worth more than one point are exempt: they are the behavior the incentive is meant to keep.
  const paperworkReviewWeeks = new Map()
  for (const credit of reviewCredits.sort((a, b) => cmp(a.merged, b.merged) || cmp(a.id, b.id))) {
    let counted = credit.points
    if (!credit.correctness && credit.points > 0 && credit.points <= 1 && credit.difficulty !== null && credit.difficulty <= 1) {
      const key = `${credit.login} ${weekOf(credit.merged)}`
      const used = paperworkReviewWeeks.get(key) ?? 0
      counted = Math.min(credit.points, Math.max(0, 1 - used))
      paperworkReviewWeeks.set(key, used + counted)
    }
    person(credit.login).reviewPoints += counted
  }
  if (reviewSums) for (const p of people.values()) p.reviewPoints = reviewSums.get(p.login) ?? 0
  const rows = [...people.values()]
    .map((p) => ({
      login: p.login,
      avatar: `https://github.com/${p.login}.png?size=96`,
      points: round1(p.list.reduce((n, x) => n + x.total, 0) + p.reviewPoints),
      prs: p.list.length,
      reviews: p.reviews,
      reviewPoints: p.reviewPoints,
      firstMerge: p.first,
      list: p.list.sort((a, b) => b.total - a.total || cmp(a.repo, b.repo) || a.number - b.number),
    }))
    .filter((r) => r.points > 0)
    .sort(
      (a, b) =>
        b.points - a.points ||
        cmp(a.firstMerge ?? '9999', b.firstMerge ?? '9999') ||
        cmp(a.login.toLowerCase(), b.login.toLowerCase()),
    )
  return rows.map((r, i) => ({ rank: i + 1, ...r }))
}

function gh(...args) {
  return execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] })
}

/**
 * Fetches the merged pull requests with `gh`, joins them with the grades and ranks people. Throws if a call fails.
 * `previous`: the ranking already in data.json (its sizes never change, so they are not fetched again).
 */
export function contributorRanking({ previous = null, porto }) {
  const prs = REPOS.flatMap((repo) =>
    JSON.parse(
      gh('pr', 'list', '--repo', `${ORG}/${repo}`, '--state', 'merged', '--limit', '5000', '--json', 'number,author,mergedAt,reviews') || '[]',
    ).map((pr) => ({ ...pr, repo })),
  )

  const old = new Map()
  for (const row of previous?.rows ?? []) for (const x of row.list ?? []) old.set(`${x.repo}#${x.number}`, x)
  const sizes = new Map()
  for (const pr of prs) {
    if (excluded(pr.author)) continue
    const id = `${pr.repo}#${pr.number}`
    const known = old.get(id)?.size
    sizes.set(
      id,
      known ??
        sizePoints(JSON.parse(gh('api', '--paginate', '--slurp', `repos/${ORG}/${pr.repo}/pulls/${pr.number}/files?per_page=100`)).flat()),
    )
  }

  const dir = resolve(process.env.RANKING_DIR ?? join(porto, '..', 'ranking'))
  const grades = new Map()
  const reviewPoints = new Map()
  if (existsSync(join(dir, 'scores.csv'))) {
    for (const r of parseCsv(readFileSync(join(dir, 'scores.csv'), 'utf8'))) {
      grades.set(`${r.repo}#${r.number}`, { difficulty: clamp(Number(r.difficulty), 0, 10), evidence: clamp(Number(r.evidence), 0, 4) })
    }
  } else {
    for (const [id, x] of old) if (x.difficulty !== null) grades.set(id, { difficulty: x.difficulty, evidence: x.evidence })
  }
  const reviewFile = join(dir, 'reviews.csv')
  if (existsSync(reviewFile)) {
    for (const r of parseCsv(readFileSync(reviewFile, 'utf8'))) {
      reviewPoints.set(`${r.repo}#${r.number} ${r.reviewer}`, {
        points: clamp(Number(r.points), 0, 3),
        correctness: (r.category ?? '').trim().toLowerCase() === 'correctness',
      })
    }
  }
  // Review grades are not listed one by one in data.json: without the file, keep each person's published sum.
  const reviewSums = existsSync(reviewFile) ? null : new Map((previous?.rows ?? []).map((r) => [r.login, r.reviewPoints ?? 0]))
  const rows = rank(prs, { sizes, grades, reviewPoints, reviewSums })
  return { generatedAt: new Date().toISOString(), repos: RANKING_REPOS, rows }
}
