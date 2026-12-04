import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PARENTS, trackCounts } from './track-counts.mjs'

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

test('leaves parents out, from the task files and from the list', () => {
  const counts = trackCounts(
    [issue(1, 'track:core'), issue(2, 'track:core'), issue(PARENTS[0], 'track:core')],
    new Set([2]),
    stateOf,
  )
  assert.deepEqual(counts.core, { done: 0, free: 1 })
})
