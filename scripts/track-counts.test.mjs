import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DONE_WITHOUT_ISSUE, trackCounts } from './track-counts.mjs'

const issue = (number, label, extra = {}) => ({ number, state: 'open', state_reason: null, labels: label ? [{ name: label }] : [], ...extra })
const closed = (state_reason) => ({ state: 'closed', state_reason })
const stateOf = (i) => (i.state === 'closed' ? 'done' : 'free')

test('counts each track issue once, and only completed ones as done', () => {
  const counts = trackCounts(
    [
      issue(1, 'track:bench', closed('completed')),
      issue(2, 'track:bench'),
      issue(3, 'track:bench', closed('not_planned')),
      issue(4, 'track:bench', closed('duplicate')),
      issue(5, 'track:study'),
      issue(6, null),
    ],
    new Set(),
    stateOf,
  )
  assert.deepEqual(counts.bench, { done: 1, free: 1 })
  assert.deepEqual(counts.study, { done: 0, free: 1 })
})

test('leaves parents out, by task file or by sub-issues, and adds the pieces without an issue', () => {
  const counts = trackCounts(
    [issue(1, 'track:core'), issue(2, 'track:core'), issue(3, 'track:core', { sub_issues_summary: { total: 2 } })],
    new Set([2]),
    stateOf,
  )
  assert.deepEqual(counts.core, { done: DONE_WITHOUT_ISSUE.core, free: 1 })
})
