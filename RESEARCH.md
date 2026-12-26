# Loop · First experiments

[Read the design brief](DESIGN.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Station | Ring layout | — | Determines exits | Available loads | — |
| Track | Spur | End of leg | Grants reach | Time cost | Use a temporary spur |
| Train | Initial cab | — | Shared origin | Wagon load | — |
| Bag | Bell | Delivery | Stamp, address | Postage | Complete route |
| Platform | Refill | Load | Waiting mail | Free space | Pickup |
| Wagon | Unload frees slot | Loading fills it | Carries stamps | Three slots | Load |
| Timetable | 24 ticks | Travel | Bell position | Remaining ticks | Cross-line |
| Coal | Bell | Dispatch | Signals reach | Surcharge | Play a dispatch |
| Postage | Deliver | — | Score lead | Payout choice | — |

Stations and train are coordinates. Look for nontrivial uses of empty wagon space before adding more track types.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Porters + Surveyors | Empty the handed-off station, then open a route back. |
| Porters + Clerks | Double-load different addresses and swap them to share a destination. |
| Porters + Express | Fill two wagons before a two-stop delivery. |
| Surveyors + Clerks | Create a profitable route only after the opponent has passed a junction. |
| Surveyors + Express | Leave the cab on a long edge just before a bell. |
| Clerks + Express | Redirect the expensive bag into the first stop on a double run. |

## Questions before writing the engine

Does a single space per platform make unloading too rare? Can a two-edge journey overrun the bell? Does one firm always get the profitable end of the ring?

## Test the defining restriction

Give each firm a separate location marker. Keep platforms and the wagon manifest shared. Compare sacrifices of immediate postage to constrain the rival’s next departure and check how often a route is effectively forced.

Replay the same timetables with and without the shared endpoint. Record empty journeys, repeated two-stop shuttles and the value handed to the next driver. If shuttling dominates, test one change to platform refills.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “There is one train. Every dispatch starts where the other player left it.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | Where would you least like Nell to start, and which bag makes that true? |
