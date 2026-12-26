import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { cases } from './content.ts'
import { initial, legal, apply, type State, type Scenario } from './rules.ts'

const chapter = cases.slice(24)

test('chapter and independent sample stay distinct and solvable', () => {
  const rows = (name: string) =>
    (
      JSON.parse(readFileSync(new URL('../audit/' + name + '.json', import.meta.url), 'utf8')) as {
        rows: { c: Scenario; path: number[] }[]
      }
    ).rows
  const shipped = rows('build')
  const audit = rows('blind')
  assert.deepEqual(
    shipped.map((x) => x.c),
    chapter,
  )
  assert.equal(audit.length, 24)
  const all = cases.concat(audit.map((x) => x.c))
  assert.equal(new Set(all.map((x) => JSON.stringify(x))).size, all.length)
  for (const { c, path } of audit) assert.equal(path.reduce(apply, initial(c)).status, 'won')
})

import { canHold } from './board.ts'
test('holding never advances an unfinished objective or misses a pending pulse', () => {
  const start = initial(cases[0]!)
  assert.equal(canHold(start), false)
  assert.equal(canHold(apply(start, 3)), true)
  const silver = [3, 4, 4, 4, 4, 4].reduce(apply, start)
  assert.equal(canHold({ ...silver, at: silver.c.pads[1]! }), false)
})
test('the order of the key and silver pad alternates in the new vaults', () => {
  for (const [i, c] of chapter.entries()) {
    let layer = [initial(c)]
    function pulses(s: State) {
      return s.trails.slice(0, 2).map((tr, j) => tr.indexOf(c.pads[j]!))
    }
    let wins = 0
    for (let t = 0; t < 18; t++) {
      const next = new Map<string, State>()
      for (const s of layer)
        for (const a of legal(s)) {
          const u = apply(s, a)
          if (u.status === 'won') {
            wins++
            const [brass, silver] = pulses(u)
            assert.equal(silver! < brass!, i % 2 === 0)
          }
          if (u.status === 'live') next.set([u.at, u.loot, ...pulses(u)].join(), u)
        }
      layer = [...next.values()]
    }
    assert.ok(wins > 0)
  }
})
