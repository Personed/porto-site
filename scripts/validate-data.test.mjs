import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { assertPublic, validateData } from './validate-data.mjs'

const task = (overrides = {}) => ({
  id: 'M1',
  track: 'bench',
  stage: 0,
  state: 'done',
  blockedBy: [],
  gates: [],
  feeds: [],
  ...overrides,
})

const gate = (overrides = {}) => ({ id: 'G1', state: 'green', ...overrides })

test('accepts valid tasks, gates and references', () => {
  const data = [
    task(),
    task({ id: 'V1', track: 'poc', stage: 2, state: 'in-progress', blockedBy: ['M1'], gates: ['G1'], feeds: ['G1'] }),
  ]
  assert.equal(validateData(data, [gate()]), true)
})

test('accepts the current generated data.json', () => {
  const data = JSON.parse(readFileSync(new URL('../src/content/data.json', import.meta.url), 'utf8'))
  assert.equal(validateData(data.tasks, data.gates), true)
})

test('rejects empty ids', () => {
  assert.throws(() => validateData([task({ id: '' })], [gate()]), /id must be a non-empty string/)
})

test('rejects duplicate task ids', () => {
  assert.throws(() => validateData([task(), task({ stage: 1 })], [gate()]), /duplicate task id "M1"/)
})

test('refuses to publish private titles, names and links', () => {
  const data = (extra = {}) => ({ tasks: [task()], gates: [gate()], lastMerge: { repo: 'moesuito-dev/porto', number: 1 }, ...extra })
  assert.equal(assertPublic(data()), true)
  assert.throws(() => assertPublic(data({ tasks: [task({ title: 'X' })] })), /not published/)
  assert.throws(() => assertPublic(data({ gates: [gate({ name: 'X' })] })), /not published/)
  assert.throws(() => assertPublic(data({ lastMerge: { url: 'https://github.com/moesuito-dev/porto/pull/1' } })), /private repository/)
})

test('rejects unknown tracks', () => {
  assert.throws(() => validateData([task({ track: 'gpu' })], [gate()]), /unknown track "gpu"/)
})

test('rejects unknown task states', () => {
  assert.throws(() => validateData([task({ state: 'wip' })], [gate()]), /unknown state "wip"/)
})

test('rejects non-integer stages', () => {
  assert.throws(() => validateData([task({ stage: 1.5 })], [gate()]), /stage must be an integer/)
  assert.throws(() => validateData([task({ stage: '2' })], [gate()]), /stage must be an integer/)
  assert.throws(() => validateData([task({ stage: undefined })], [gate()]), /stage must be an integer/)
})

test('rejects unknown blockedBy references', () => {
  assert.throws(() => validateData([task({ blockedBy: ['N9'] })], [gate()]), /blockedBy references unknown task "N9"/)
})

test('rejects unknown gates and feeds references', () => {
  assert.throws(() => validateData([task({ gates: ['G99'] })], [gate()]), /gates references unknown gate "G99"/)
  assert.throws(() => validateData([task({ feeds: ['G99'] })], [gate()]), /feeds references unknown gate "G99"/)
})

test('rejects duplicate and empty gate ids and unknown gate states', () => {
  assert.throws(() => validateData([task()], [gate(), gate()]), /duplicate gate id "G1"/)
  assert.throws(() => validateData([task()], [gate({ id: '' })]), /id must be a non-empty string/)
  assert.throws(() => validateData([task()], [gate({ state: 'yellow' })]), /unknown gate state "yellow"/)
})

test('rejects malformed reference lists and accepts empty data', () => {
  assert.throws(() => validateData([task({ blockedBy: 'M2' })], [gate()]), /blockedBy must be an array/)
  assert.doesNotThrow(() => validateData([], []))
})
