import type { Action, Scenario } from './rules.ts'
export { limit } from './rules.ts'
export const id = 'loop'
export const name = 'Loop'
export const title = 'The Third Thief'
export const unit = 'Beat'
export const goal =
  'Break into the same vault three times. Time your footsteps so your earlier selves can help steal the jewel.'
export const help =
  '<h3>Three runs of six beats</h3><p>Move one square or wait each beat. Each thief begins at S. Walls block movement. Earlier thieves repeat their steps and can share your square.</p>\n <h3>Run 1 · Brass</h3><p>Finish on A. The first time you step on A records a single pulse for your second thief. Pick a beat when that thief can reach the key.</p>\n <h3>Run 2 · Silver</h3><p>Be on K at the end of the pulse beat to take the key. Finish on B. Your first touch of B sets the jewel pulse for the third run. You may touch B before getting the key.</p>\n <h3>Run 3 · Jewel</h3><p>Be on J at the end of the B pulse to steal the jewel, then finish on X. Waiting on an item works. A missed pulse cannot be repeated. The timeline and ghost rings show where earlier thieves will land on this beat.</p>'
export const lessons = [
  'Move north. Your first thief must finish on A, but arriving early will trigger the key too soon for this plan.',
  'Go east. Leave the southern row clear until you are ready to trigger A.',
  'Go east again. You are now one step above A.',
  'Wait here. We want the second thief to collect the key on beat five.',
  'Step south onto A. This first touch sends a single pulse to the next run.',
  'Wait to finish on A. The first thief will replay this whole route.',
  'Now go west. Your earlier self appears as a ring at its landing square for each beat.',
  'Go west onto K. This time the key will only unlock on beat five.',
  'Wait. We want to touch B on beat four so the third thief has time to reach the jewel.',
  'Go north to record B. You can set the jewel pulse before collecting the key.',
  'Step south. The first thief touches A now, unlocking K just as you arrive.',
  'Return north to B with the key. The third run begins back at S.',
  'Go north. This time watch the silver thief’s pulse on beat four.',
  'Move north onto X. Walk through the exit on the way to the jewel.',
  'Move west to J. The second thief will touch B on the next beat.',
  'Wait on J. The B pulse releases the jewel at the end of this beat.',
  'Move east to X. Keep the jewel with you until the clock stops.',
  'Wait on X to leave the vault. All three routes now work together.',
]
export const guide: Scenario = { start: 22, walls: [9, 7, 16], pads: [24, 15], prizes: [20, 11], exit: 12 }
export const line: Action[] = [0, 1, 1, 4, 2, 4, 3, 3, 4, 0, 2, 0, 0, 0, 3, 4, 1, 4]
// Practice starts partway through a separate scenario.
export const practice: { scenario: Scenario; prefix: Action[]; hint: string }[] = [
  {
    scenario: { start: 17, walls: [3, 15, 19], pads: [13, 20], prizes: [16, 7], exit: 1 },
    prefix: [0, 1, 0, 1, 2, 3, 3, 4, 2, 3, 1, 3, 0, 0, 0, 2],
    hint: 'You have the jewel. Find a two-step route from J to the exit at X.',
  },
  {
    scenario: { start: 13, walls: [11, 20, 2], pads: [7, 19], prizes: [23, 6], exit: 1 },
    prefix: [0, 3, 1, 0, 2, 3, 2, 2, 0, 1, 0, 2, 0, 3],
    hint: 'Check the B pulse. Plan a route to the jewel that leaves time to get back to the exit.',
  },
]
// Keep these in order. Case numbers identify local saves and playtest records.
// prettier-ignore
export const cases: Scenario[] = [
  {"start":13,"walls":[10,5,2],"pads":[12,20],"prizes":[11,6],"exit":7},
  {"start":5,"walls":[15,1,24],"pads":[6,14],"prizes":[13,18],"exit":17},
  {"start":13,"walls":[1,21,0],"pads":[7,19],"prizes":[24,16],"exit":15},
  {"start":9,"walls":[11,17],"pads":[7,0],"prizes":[6,18],"exit":23},
  {"start":14,"walls":[18,17,1],"pads":[12,9],"prizes":[8,5],"exit":10},
  {"start":6,"walls":[16,10],"pads":[5,18],"prizes":[17,13],"exit":9},
  {"start":16,"walls":[14,3,15],"pads":[11,2],"prizes":[7,19],"exit":17},
  {"start":7,"walls":[1,8,14],"pads":[5,23],"prizes":[22,0],"exit":6},
  {"start":11,"walls":[10,18,7,20],"pads":[16,19],"prizes":[13,4],"exit":3},
  {"start":23,"walls":[15,18,2],"pads":[22,6],"prizes":[7,17],"exit":16},
  {"start":17,"walls":[9,14,1],"pads":[11,5],"prizes":[10,3],"exit":13},
  {"start":12,"walls":[21,4,10,23],"pads":[11,18],"prizes":[22,8],"exit":9},
  {"start":24,"walls":[10,6,17],"pads":[23,13],"prizes":[9,12],"exit":11},
  {"start":17,"walls":[13,23,24],"pads":[21,11],"prizes":[6,9],"exit":4},
  {"start":6,"walls":[0,24,21],"pads":[1,7],"prizes":[17,3],"exit":8},
  {"start":20,"walls":[14,21,3],"pads":[23,5],"prizes":[10,6],"exit":1},
  {"start":12,"walls":[0,23,3,5],"pads":[7,4],"prizes":[9,6],"exit":1},
  {"start":9,"walls":[2,7,20,0],"pads":[14,13],"prizes":[18,6],"exit":11},
  {"start":8,"walls":[3,12,19,0,9],"pads":[13,10],"prizes":[11,24],"exit":23},
  {"start":23,"walls":[21,9,2,4,1],"pads":[24,12],"prizes":[13,11],"exit":10},
  {"start":8,"walls":[6,4,5,22,0],"pads":[7,13],"prizes":[12,14],"exit":9},
  {"start":24,"walls":[8,4,7,20,19],"pads":[23,13],"prizes":[18,11],"exit":16},
  {"start":5,"walls":[10,15,24,22],"pads":[6,13],"prizes":[12,9],"exit":14},
  {"start":6,"walls":[14,19,10,8,18],"pads":[1,21],"prizes":[16,9],"exit":4},
  // Second chapter. Preserve the original save indices.
  {"start":10,"pads":[20,15],"prizes":[17,12],"exit":2,"walls":[7,13,23,19]},
  {"start":17,"pads":[18,23],"prizes":[19,8],"exit":3,"walls":[5,15,6,13,4,2,12]},
  {"start":9,"pads":[4,8],"prizes":[14,7],"exit":17,"walls":[19,20,2,22,18,12,0]},
  {"start":10,"pads":[5,22],"prizes":[16,13],"exit":14,"walls":[7,11,20,1]},
  {"start":22,"pads":[10,23],"prizes":[24,12],"exit":18,"walls":[8,4,17,2,1,16]},
  {"start":12,"pads":[8,13],"prizes":[9,10],"exit":15,"walls":[23,1,20,16,11,3,4]},
  {"start":22,"pads":[6,16],"prizes":[11,12],"exit":7,"walls":[23,9,13,2,8,19,17]},
  {"start":17,"pads":[12,8],"prizes":[2,19],"exit":14,"walls":[18,23,0,22]},
  {"start":22,"pads":[14,13],"prizes":[8,20],"exit":10,"walls":[9,21,3,11]},
  {"start":17,"pads":[22,4],"prizes":[8,14],"exit":9,"walls":[13,2,6,19,23,0]},
  {"start":20,"pads":[16,21],"prizes":[22,10],"exit":11,"walls":[7,24,15,19,18,6,12]},
  {"start":6,"pads":[2,9],"prizes":[3,16],"exit":21,"walls":[5,8,11,15,1,22]},
]
