// Node 24. No dependencies. This file does not enter the production bundle.
import * as r from '../src/rules.ts'
import { cases, guide, practice } from '../src/content.ts'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
const { apply, initial, legal, limit } = r
const all = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i))
let seed = Number(process.argv[2]) >>> 0
assert(seed, 'Supply a positive nonzero seed')
function rand(n) {
  seed ^= seed << 13
  seed ^= seed >>> 17
  seed ^= seed << 5
  return (seed >>> 0) % n
}
function sample(n, k) {
  const bag = all(n)
  return all(k, () => bag.splice(rand(bag.length), 1)[0])
}
const choose = (arr) => arr[rand(arr.length)]
const sum = (xs) => xs.reduce((x, y) => x + y, 0)
// Find the shortest opening for a particular suffix policy. Retain one
// representative for each future-equivalent state at the same depth.
function handoff(c, policy = greedy) {
  const cache = new Map()
  function succeeds(s) {
    if (s.status !== 'live') return s.status === 'won'
    const key = s.t + '|' + signature(s)
    if (!cache.has(key)) cache.set(key, succeeds(apply(s, policy(s))))
    return cache.get(key)
  }
  let frontier = [initial(c)]
  for (let t = 0; t < limit; t++) {
    const next = new Map()
    let finish = false
    for (const s of frontier) {
      if (succeeds(s)) return t
      for (const a of legal(s)) {
        const u = apply(s, a)
        if (u.status === 'won') finish = true
        if (u.status === 'live') next.set(signature(u), u)
      }
    }
    if (finish) return t + 1
    frontier = [...next.values()]
  }
  throw Error('Unsolvable')
}
function best(s, score) {
  let top = -Infinity,
    action
  for (const a of legal(s)) {
    const v = score(s, a)
    if (v > top) {
      action = a
      top = v
    }
  }
  return action
}
const greedy = (s) => best(s, value)
function ahead(s, a) {
  const u = apply(s, a)
  if (u.status !== 'live') return u.status === 'won' ? 1e5 : -1e5
  return (
    value(s, a) +
    Math.max(
      ...legal(u).map((b) => {
        const end = apply(u, b).status
        return end === 'won' ? 1e4 : end === 'lost' ? -1e4 : value(u, b)
      }),
    )
  )
}
function route(c, policy) {
  let s = initial(c)
  while (s.status === 'live') s = apply(s, policy(s))
  return +(s.status === 'won')
}
const signature = (s) => [s.at, s.loot, ...s.trails.slice(0, 2).map((t, i) => t.indexOf(s.c.pads[i]))].join()
const keyOf = (c) => [c.start, c.pads, c.prizes, c.exit, c.walls.slice().sort()].join('|')
const floor = 10
const dist = (a, b) => Math.abs((a % 5) - (b % 5)) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5))
function value(s, a) {
  const p = r.pass(s),
    goal = !s.loot && p > 0 ? s.c.prizes[p - 1] : r.objective(s)
  return -dist(goal, r.destination(s.at, a))
}
// Follow the shortest unobstructed path and wait to synchronize with a pulse.
function distances(c, at) {
  const steps = all(25, () => Infinity),
    q = [at]
  steps[at] = 0
  for (const pos of q)
    for (const a of legal({ ...initial(c), at: pos })) {
      const u = r.destination(pos, a)
      if (steps[u] === Infinity) {
        steps[u] = steps[pos] + 1
        q.push(u)
      }
    }
  return steps
}
function tactical(s) {
  const p = r.pass(s),
    target = p && !s.loot ? s.c.prizes[p - 1] : r.objective(s)
  const steps = distances(s.c, target)
  return best(s, (s, a) => -steps[r.destination(s.at, a)])
}
function generate(i) {
  const [start, A, B, K, J, exit, ...walls] = sample(25, 10 + rand(4))
  const c = { start, pads: [A, B], prizes: [K, J], exit, walls }
  const from = distances(c, start)
  const kb = distances(c, K)[B],
    jx = distances(c, J)[exit]
  if (Math.max(from[A], from[K]) + kb > 6 || from[J] + jx > 6 || from[B] > 5) return
  // A wall must make a direct approach impossible on the final run.
  if (from[J] === dist(start, J) && jx === dist(J, exit)) return
  // Half the heists require setting B before collecting K. The rest require
  // a later pulse. Avoid solutions with the same timing in both orders.
  const before = i % 2 === 0
  if (before && from[B] + 2 * kb > 6) return
  const pulse = (s) => s.trails.slice(0, 2).map((tr, i) => tr.indexOf(c.pads[i]) + 1)
  let layer = [{ s: initial(c), path: [] }]
  const patterns = new Map()
  for (let t = 0; t < limit; t++) {
    const next = new Map()
    for (const { s, path } of layer)
      for (const a of legal(s)) {
        const u = apply(s, a)
        if (u.status === 'lost') continue
        if (u.status === 'won') {
          const [aTick, bTick] = pulse(u)
          if (bTick < aTick !== before) return
          patterns.set(aTick + ',' + bTick, [...path, a])
          continue
        }
        const k = signature(u)
        if (!next.has(k)) next.set(k, { s: u, path: [...path, a] })
      }
    layer = [...next.values()]
    if (layer.length === 0 && t < 17) return
  }
  if (!patterns.size || patterns.size > 3 || [...patterns.keys()].some((k) => Number(k[0]) <= from[A])) return
  return {
    c,
    path: choose([...patterns.values()]),
    order: before ? 'B before K' : 'K before B',
    pulses: [...patterns.keys()],
  }
}
const mode = process.argv[3] ?? 'blind'
assert(['blind', 'build'].includes(mode))
const rows = []
const seen = new Set(
  [...(mode === 'build' ? cases.slice(0, 24) : cases), guide, ...practice.map((x) => x.scenario)].map(keyOf),
)
if (mode === 'blind') {
  for (const key of ['blind', 'build']) {
    const prior = JSON.parse(readFileSync(new URL('./first/' + key + '.json', import.meta.url), 'utf8'))
    for (const x of prior.rows) seen.add(keyOf(x.c))
  }
}
const wanted = mode === 'blind' ? 24 : 12
let attempts = 0
while (rows.length < wanted) {
  if (++attempts > 700000) throw Error('Generation stalled')
  const x = generate(rows.length)
  if (!x || seen.has(keyOf(x.c))) continue
  const { c, path } = x
  assert.equal(path.reduce(apply, initial(c)).status, 'won')
  const cutoff = handoff(c)
  if (
    mode === 'build' &&
    (cutoff < floor ||
      route(c, tactical) ||
      route(c, (s) => best(s, ahead)) ||
      rows.some((y) => String(y.path) === String(path)))
  )
    continue
  seen.add(keyOf(c))
  rows.push({ ...x, cutoff })
}
// Selection is complete. All policies and suffix probes use identical cases.
for (const x of rows) {
  const { c, path } = x
  x.greedy = route(c, greedy)
  x.two = route(c, (s) => best(s, ahead))
  x.tactical = route(c, tactical)
  x.first = route(c, (s) => legal(s)[0])
  x.random = 0
  for (let i = 0; i < 100; i++) {
    const s = path.slice(0, -3).reduce(apply, initial(c))
    let u = s
    while (u.status === 'live') u = apply(u, choose(legal(u)))
    if (u.status === 'won') x.random++
  }
}
console.log({
  attempts,
  count: rows.length,
  hand: rows.map((x) => x.cutoff),
  wins: ['greedy', 'two', 'tactical', 'first', 'random'].map((k) => sum(rows.map((row) => row[k]))),
})
writeFileSync(
  new URL('./' + mode + '.json', import.meta.url),
  JSON.stringify({ seed: Number(process.argv[2]), attempts, rows }, null, 2) + '\n',
)
