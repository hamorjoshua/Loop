export type Action = number
export type Status = 'live' | 'won' | 'lost'

export const beats = 6,
  limit = beats * 3
export type Scenario = { start: number; walls: number[]; pads: number[]; prizes: number[]; exit: number }
export type State = { c: Scenario; t: number; at: number; trails: number[][]; loot: boolean; status: Status }
export const moves = ['North', 'East', 'South', 'West', 'Wait']
export const pass = (s: State) => Math.floor((s.t - 1) / beats)
export const beat = (s: State) => (s.t - 1) % beats
export const objective = (s: State) => s.c.pads[pass(s)] ?? s.c.exit
export const contact = (s: State) =>
  pass(s) > 0 && s.trails[pass(s) - 1]!.indexOf(s.c.pads[pass(s) - 1]!) === beat(s)
export function initial(c: Scenario): State {
  return { c, t: 1, at: c.start, trails: [[], [], []], loot: false, status: 'live' }
}
export const destination = (at: number, a: Action) => at + [-5, 1, 5, -1, 0][a]!
export const legal = (s: State) =>
  s.status !== 'live'
    ? []
    : [0, 1, 2, 3, 4].filter((a) => {
        const to = destination(s.at, a)
        return to >= 0 && to < 25 && Math.abs((to % 5) - (s.at % 5)) <= 1 && !s.c.walls.includes(to)
      })
export function apply(s: State, a: Action): State {
  if (!legal(s).includes(a)) throw Error('Invalid move')
  const at = destination(s.at, a),
    p = pass(s)
  const trails = s.trails.map((path, i) => (i === p ? [...path, at] : path))
  const loot = s.loot || (contact(s) && at === s.c.prizes[p - 1])
  const end = beat(s) === beats - 1
  if ((contact(s) && !loot) || (end && at !== objective(s))) return { ...s, at, loot, trails, status: 'lost' }
  if (s.t === limit) return { ...s, at, loot, trails, status: 'won' }
  return { ...s, t: s.t + 1, trails, at: end ? s.c.start : at, loot: end ? false : loot }
}
