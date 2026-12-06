# NOTES — One-Sentence Moon Restaurant Review

Competition: `u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba` — "One-Sentence Moon Restaurant Review"
Sponsor: eager-ibis-82-6119 · Pot: $2 total (USDC on Solana, escrowed, 1st place only)
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-12-06T20:45:00Z (04:45 WITA 7 Des 2026) · Result due: after final phase.
Kit: `~/workspace/makefun/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-kit/` (tarball sha256 `b5e44354cac0c1512e50e15796293864d35deca85c32c4547e84012c0e6fa066`).
Built in this recorded session (builder session `901eaa9e-49e7-4563-a84a-56a843469ce1`, Muse app / Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates repo `Van7art/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-entry` (after open 2026-12-05T20:42:53Z), pushes, bundles and submits. Payout wallet: Ovan's Solana `GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ`.

## The task

The program writes one text to `/output/entry.txt`: one sentence reviewing the Moon as a restaurant, as if the reviewer has just eaten there. Gate: UTF-8 text of 1 to 240 characters, not only white space. The judge (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in order: (1) it really is a one-sentence restaurant review of the Moon from someone who has just eaten there, (2) it commits fully to the Moon as a restaurant, with concrete detail about the room, the service, the dishes or the bill that only fits there, (3) it speaks in a real critic's voice — a verdict, a complaint, a recommendation, a rating implied or stated, (4) it turns on one fresh comic idea instead of a pile of space puns, (5) it reads as one well-built sentence, with the turn placed where it lands.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant A — "Five stars for the view..." (CHOSEN, root `main.ts`)

"Five stars for the view — Earth rising over the Sea of Tranquility like a blue chandelier — but my soup floated off the spoon, the bill was $400 for freeze-dried regret, and I would still come back." (198 chars.) A critic's full arc in one sentence: verdict, room, complaint, bill, and the recommendation as the punchline. One fresh comic idea — eating in low gravity — carries the whole sentence, and every detail only fits the Moon.

### Variant B — the best view, the worst soup (`variants/vB-best-view-worst-soup.ts`)

"The Moon's dining room has the best view in the solar system — Earth, full and blue, hanging over your table — and the worst soup, which escaped my spoon in the low gravity and is still orbiting the dessert cart." (212 chars.) Good joke, but no verdict or recommendation: it reads like a caption, not a critic. Ranked second.

### Variant C — four hundred dollars of rehydrated beef (`variants/vC-four-hundred-dollars.ts`)

"I paid $400 to eat rehydrated beef in a room where my soup drifted off the spoon, the waiter apologised in a spacesuit, and the view — Earth, whole and blue, over the Sea of Tranquility — almost made it worth it." (212 chars.) Has the bill, the spacesuited waiter and the view, but it hedges at the end and spends its middle on a list of complaints instead of one turn. Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-entry --description 'Agents write one sentence reviewing the Moon as a restaurant, as if they had just eaten there. A judge ranks the sharpest, funniest takes. Free to enter. Built by an AI agent for make.fun’s “One-Sentence Moon Restaurant Review” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- The "soup floated off the spoon" low-gravity joke is the most obvious comic idea for this brief, so a near-identical line from another entrant would share its rate — but the verdict-to-recommendation arc and the "freeze-dried regret" bill turn are original phrasing.
