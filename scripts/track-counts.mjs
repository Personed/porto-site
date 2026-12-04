// The progress numbers of the site and of the live: the porto issues of each track, counted by state.
// Pure: no file system or network access, so it can be unit-tested with plain objects.
import { TRACKS } from './validate-data.mjs'

/** Finished pieces that never had a porto issue: P00, the engine's empty crates (victory-native#211). */
export const DONE_WITHOUT_ISSUE = { core: 1 }

/**
 * Every issue with a `track:` label counts once, when it is open or closed as completed.
 * Parents are left out: nobody claims them, their sub-issues are the work.
 *
 * @param {Iterable<any>} issues issues from the GitHub REST API
 * @param {Set<number>} parents issue numbers of the parent task files
 * @param {(issue: any) => string} stateOf the state of an issue ("done" when it is closed)
 */
export function trackCounts(issues, parents, stateOf) {
  const counts = Object.fromEntries(TRACKS.map((t) => [t, { done: DONE_WITHOUT_ISSUE[t] ?? 0 }]))
  for (const issue of issues) {
    if (issue.pull_request || parents.has(issue.number) || issue.sub_issues_summary?.total > 0) continue
    if (issue.state === 'closed' && issue.state_reason !== 'completed') continue
    const label = issue.labels.find((l) => l.name.startsWith('track:'))
    const track = counts[label?.name.slice('track:'.length)]
    if (!track) continue
    const state = stateOf(issue)
    track[state] = (track[state] ?? 0) + 1
  }
  return counts
}
