import assert from 'node:assert/strict'
import { test } from 'node:test'
import { guide, line } from './content.ts'
import { initial, apply, legal, beat, contact, pass } from './rules.ts'
test('walls and row boundaries stop movement, waiting is always permitted', () => {
  const s = initial(guide)
  assert.deepEqual(legal(s), [0, 1, 3, 4])
  assert.deepEqual(legal({ ...s, at: 15 }), [0, 2, 4])
  assert.throws(() => apply({ ...s, at: 15 }, 3))
})
test('the clock resets and only first touch counts', () => {
  const s = line.slice(0, 6).reduce(apply, initial(guide))
  assert.equal(pass(s), 1)
  assert.equal(beat(s), 0)
  assert.equal(s.at, guide.start)
  assert.deepEqual(s.trails[0]!.slice(-2), [24, 24])
  const u = line.slice(6, 10).reduce(apply, s)
  assert.ok(contact(u))
  assert.equal(apply(u, 4).status, 'lost')
  const withKey = apply(u, 2)
  assert.ok(withKey.loot)
  assert.equal(contact(withKey), false)
})
test('waiting on the jewel counts and leaving the exit on beat six loses', () => {
  const s = line.slice(0, 15).reduce(apply, initial(guide))
  assert.ok(contact(s))
  assert.equal(apply(s, 4).loot, true)
  assert.equal([4, 1, 3].reduce(apply, s).status, 'lost')
})
