import {
  type State,
  type Scenario,
  type Action,
  apply,
  legal,
  initial,
  moves,
  pass,
  beat,
  contact,
  beats,
  objective,
} from './rules.ts'
import { button, box, small, cap, option, between, table } from './ui.ts'

const cellName = (i: number) => 'ABCDE'[i % 5]! + (Math.floor(i / 5) + 1)
const arrows = [0, 90, 180, 270].map(
  (rotation) =>
    '<svg class="arrow" style="transform:rotate(' +
    rotation +
    'deg)" viewBox="0 0 24 24"><path d="M12 21V3M4 11l8-8 8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
)
function controls(s: State, target?: number) {
  return box(
    moves
      .map((m, a) =>
        option(
          a,
          (a < 4 ? '<b aria-hidden="true">' + arrows[a] + '</b>' : '') + m,
          target,
          !legal(s).includes(a),
          'move',
        ),
      )
      .join(''),
    'directions',
  )
}

export const labels = { unitSuffix: '', journal: 'Steps', reference: 'Plan', win: 'The perfect heist' }
export const extraRules =
  '<p>Use the arrows or the controls below the vault. Press W to wait. Once you have the loot and stand on the goal, Hold to 6 waits out this run. Restart can keep finished routes during a challenge.</p>'
export const progress = (s: State) => 'Run ' + (pass(s) + 1) + ' · Beat ' + (beat(s) + 1) + ' / ' + beats
const actionName = (_: State, a: number) => moves[a]!
const summary = (s: State, _: number, u: State) =>
  'Landed on ' + cellName(u.trails[pass(s)]![beat(s)]!) + (contact(s) ? ' · Pulse' : '')
const pulse = (s: State, p: number) => s.trails[p]!.indexOf(s.c.pads[p]!) + 1
const label = (c: Scenario, i: number) =>
  i === c.start
    ? 'S'
    : i === c.exit
      ? 'X'
      : i === c.pads[0]
        ? 'A'
        : i === c.pads[1]
          ? 'B'
          : i === c.prizes[0]
            ? 'K'
            : i === c.prizes[1]
              ? 'J'
              : ''
const legend: Record<string, string> = {
  S: 'Start',
  A: 'Brass pad',
  B: 'Silver pad',
  K: 'Key',
  J: 'Jewel',
  X: 'Exit',
}
function map(s: State) {
  const p = pass(s)
  return box(
    Array.from({ length: 25 }, (_, i) => {
      const wall = s.c.walls.includes(i),
        you = i === s.at,
        name = label(s.c, i)
      const ghosts = s.trails
        .slice(0, p)
        .map((path, j) => (path[beat(s)] === i ? j + 1 : 0))
        .filter(Boolean)
      const active = i === objective(s) || (p > 0 && i === s.c.prizes[p - 1] && !s.loot)
      const cls = ['tile', wall ? 'block' : '', you ? 'thief' : '', active ? 'active' : ''].join(' ')
      const echo = ghosts.map((j) => '<i class="ghost g' + j + '"></i>').join('')
      const title = [
        cellName(i),
        wall ? 'Wall' : legend[name],
        you ? 'You' : '',
        ghosts.length ? 'Replay ' + ghosts.join(' and ') : '',
      ]
        .filter(Boolean)
        .join(' · ')
      return (
        '<div role="img" aria-label="' +
        title +
        '" title="' +
        title +
        '" class="' +
        cls +
        '">' +
        echo +
        (you
          ? '<span class="rogue"><svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#fce8b8" d="M4 34 9 15Q11 4 20 2Q31 6 32 16L37 34 21 29Z"/><path fill="#172742" d="M10 21 20 11 30 21 26 29H14Z"/><path stroke="#93eaff" stroke-width="3" d="m14 21 4 1m4 0 4-1"/></svg></span>'
          : '') +
        '<b>' +
        name +
        '</b></div>'
      )
    }).join(''),
    'map',
  )
}
function instruction(s: State) {
  const p = pass(s),
    dest = ['A', 'B', 'X'][p]!
  if (p === 0) return 'Finish on A. First touch sets the pulse.'
  const tick = pulse(s, p - 1),
    item = p === 1 ? 'Key' : 'Jewel',
    tile = p === 1 ? 'K' : 'J'
  if (s.loot) return item + ' secured. Finish on ' + dest + '.'
  return 'Be on ' + tile + ' on beat ' + tick + '. Finish on ' + dest + '.'
}
function timeline(s: State) {
  return box(
    [0, 1]
      .map((p) =>
        box(
          '<b>' +
            (p ? 'B → J' : 'A → K') +
            '</b>' +
            Array.from({ length: 6 }, (_, i) => {
              const tick = i + 1 === pulse(s, p)
              return (
                '<span class="' +
                (tick ? 'pulse ' : '') +
                (beat(s) === i ? 'now' : '') +
                '">' +
                (i + 1) +
                (tick ? '✦' : '') +
                '</span>'
              )
            }).join(''),
          'clock',
        ),
      )
      .join(''),
    'clocks',
  )
}
export const canHold = (s: State) =>
  s.status === 'live' && beat(s) < 5 && s.at === objective(s) && (pass(s) === 0 || s.loot)
export function board(s: State, target?: Action) {
  return (
    box(
      (target === undefined && canHold(s) ? button('hold', 'Hold to 6', '', 'hold') : '') +
        '<b>' +
        (canHold(s) && target === undefined
          ? 'Ready · ' + (pass(s) === 2 ? 'Exit' : 'Pad ' + 'AB'[pass(s)])
          : instruction(s)) +
        '</b>' +
        small(
          pass(s) === 0
            ? 'Hood · You　 Gold · Goal'
            : contact(s)
              ? 'Pulse now · Land on ' + (pass(s) === 1 ? 'K' : 'J') + ' this beat.'
              : 'Ghost rings show where thieves land.',
        ),
      'callout',
    ) +
    map(s) +
    controls(s, target) +
    timeline(s)
  )
}
export function reference(s: State) {
  return (
    '<p>Each pad flashes on its first touch only. Be on the matching item on that exact beat of your next run.</p>' +
    timeline(s) +
    table(
      ['Mark', 'Meaning', 'Location'],
      Object.entries(legend).map(([l, n]) => [
        l,
        n,
        cellName(Array.from({ length: 25 }, (_, i) => i).find((i) => label(s.c, i) === l)!),
      ]),
    ) +
    '<h3>Recorded routes</h3>' +
    table(
      ['Beat', 'First', 'Second', 'Third'],
      Array.from({ length: 6 }, (_, i) => [
        i + 1,
        ...s.trails.map((path) => (path[i] === undefined ? '—' : cellName(path[i]))),
      ]),
      beat(s),
    ) +
    '<p>Columns A–E run left to right. Rows 1–5 run top to bottom. Rings mark this beat’s replay positions. Brass is gold, silver is blue.</p>'
  )
}
export function result(s: State) {
  const p = pass(s)
  const reason =
    s.status === 'won'
      ? 'Three thieves, one jewel. You walked out on the last beat.'
      : p > 0 && !s.loot
        ? 'You missed the ' +
          (p === 1 ? 'key' : 'jewel') +
          ' pulse on beat ' +
          pulse(s, p - 1) +
          '. Plan the previous thief’s first touch carefully.'
        : 'You needed to finish beat six on ' + label(s.c, objective(s)) + '.'
  return { reason, details: map(s) + timeline(s) }
}

export function history(c: Scenario, path: Action[]) {
  let s = initial(c)
  const rows = path.map((a) => {
    const next = apply(s, a)
    const entry = box(
      between(cap(progress(s)), '<b>' + actionName(s, a) + '</b>') + small(summary(s, a, next)),
    )
    s = next
    return entry
  })
  return rows.reverse().join('')
}

// The replays show their landing positions. Only the active thief travels.
export function animateMove(from: State, to: State, a: Action) {
  if (a === 4 || pass(from) !== pass(to) || to.status !== 'live') return
  const piece = document.querySelector<HTMLElement>('.thief span')
  const previous = document.querySelectorAll('.map .tile')[from.at]
  if (!piece || !previous) return
  const before = previous.getBoundingClientRect()
  const after = piece.parentElement!.getBoundingClientRect()
  piece.animate(
    [
      { transform: 'translate(' + (before.x - after.x) + 'px,' + (before.y - after.y) + 'px)' },
      { transform: 'none' },
    ],
    { duration: 165, easing: 'ease-out' },
  )
}
