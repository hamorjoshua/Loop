# Loop

The Third Thief

Break into the same vault three times. Time your footsteps so your earlier selves can help steal the jewel.

## Playing

### Three runs of six beats

Move one square or wait each beat. Each thief begins at S. Walls block movement. Earlier thieves repeat their steps and can share your square.

### Run 1 · Brass

Finish on A. The first time you step on A records a single pulse for your second thief. Pick a beat when that thief can reach the key.

### Run 2 · Silver

Be on K at the end of the pulse beat to take the key. Finish on B. Your first touch of B sets the jewel pulse for the third run. You may touch B before getting the key.

### Run 3 · Jewel

Be on J at the end of the B pulse to steal the jewel, then finish on X. Waiting on an item works. A missed pulse cannot be repeated. The timeline and ghost rings show where earlier thieves will land on this beat.

Use the arrow keys to move and W to wait.

Start with **Guided game** for a complete worked example. **Practice endings** gives you two shorter positions with undo. **Choose a case** opens 36 challenges with separate saves. Challenge moves commit immediately and cannot be undone. Retrying keeps earlier wins.

The game records progress under `loop:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

## The Midnight Vaults

Reach your goal after collecting any required loot and use **Hold to 6** to wait out the run. Each wait is recorded as a beat. **Restart** during a later run can preserve the routes of completed thieves. A failed run also offers **Retry a thief**. Restarting a live challenge counts as an abandoned attempt.

The casebook recommends twelve introductory cases, then twelve new challenges numbered 25–36. **More cases** keeps the rest of the original puzzles. Existing challenge numbers, saved moves, ratings and wins carry forward.

[Balance trials and reproduction instructions](audit/README.md) include solutions. To share a first playtest, send only the game.

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Loop/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
