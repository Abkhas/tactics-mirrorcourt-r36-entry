# ORDER ECHO: every order refires at T-2 — calm board, turn rail, one attack line: Mira Fireball 14 kills Hound 15 + Repeater 12, echo 18 Joss 24→6 or pay 9 HP, redirect boss 74→56; Ilya holds = dead 38−36−7; 36 battles, 16 classes, 80 skills, 60 combos, 12 bosses, 36 relics, 24 foes, 18 terrains

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-orderecho-r35-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-orderecho-r35-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

One law: **every command you give fires again exactly 2 turns later,
free, from wherever the unit then stands, aimed the same way.** Plan for
your own echo, cancel it for **9 HP**, redirect it with a relic charge —
or watch your own fireball land on your own flank for 18 HP. THE SECOND
VOICE and 11 other bosses each break that law a different way (its echoes
fire twice).

Every decision is priced on the sheet before you confirm, in large
type, on one slim panel beside a board that dominates the frame
(~72% of its width) — the board itself is one clean grid: chunky
silhouettes, nameplates, a single red dashed echo arc onto Joss
with his filled ECHO T-2 → 18 badge and filled
WET +4 STEAM → 9 / BELL RING 5 badges (3 badges total)
on the chain tiles, so where each conduct hop lands and what it
costs reads on the board; Archer/Wraith/Imp spread a full tile
apart, every class a distinct silhouette + weapon glyph; the panel itemises every priced
number and label in full — combo maths, options, chain forecast —
and one compact
footer strip under the board carries every foe's telegraphed
intent, the boss law-break and UNDO:

- **Deterministic exact forecast** — NO MISS: who dies now, who drops
  to what HP in cover, and the echo landing on your own flank in
  2 turns, one red dashed arc onto Joss inside his gold T-2 ring.
  No hidden
  RNG, no hit%.
- **Fork preview in the side rail** — the three answers to the worst
  pending echo are priced exact on numbered edge-chip cards beside
  a clean, fully visible board (no stamps over units): **1 LET IT
  FIRE — JOSS 24→6** (kill 2 now, chain 9→Archer 2, bell 5),
  **2 PAY 9 HP — JOSS 24 ✓ SAFE** (Mira 27→18 pays, chain cut, no
  conduct), **3 REDIRECT — BOSS 74→56** (1 of 3 relic charges, Joss
  safe). Every number is live from `forkPreview()` in the sim, with
  A/B outcome maths both ways on the resolved sheet.
- **Lethal forecast: echo + intent priced together** — the sheet
  sums every echo due at T-2 landing on a hero who holds their tile
  (a boss echo counts twice) plus the intents of foes who survive
  the order being priced, and flags any death before you confirm:
  **ILYA HOLDS = DEAD 38−36−7** (boss Double Toll echo 18+18, then
  the Twice-Told Knight's surviving 7 intent; the Knight lives at
  26−13). Move her — the move echoes too, and the Hush tile north
  of her fizzles the boss echo to 0 — kill the Knight first, or
  lose her permanently. Joss is not flagged: the Repeater whose
  intent targets him dies to the order itself, so its 6 is excluded.
- **PLAN: terrain prices the echo** — the tile a unit stands on in
  2 turns decides what it pays: Forest full cover halves an echo
  (9, not 18), wet Shallows steam +4 (22), a Hush tile fizzles it
  to 0, Bell Stone rings +3 (21), open ground takes the full 18.
  Tide skills push foes onto repricing tiles.
- **Chain forecast + why-line on the sheet** — an echo landing beside
  wet or bell ground conducts onward through connected wet/bell
  ground, halving each hop, every hop priced before you confirm:
  T-2 echo 18 → Joss 24→6, wet conduct 9 → Archer 11→2, bell ring
  5 → Wraith 20→15 and Imp 14→9, every hop priced in full in the
  panel and badged with its exact number on its tile. Cancelling cuts the chain. Under it, one complete
  why-line (WHY: Tolling 13→7 halved by Forest, no miss roll), every
  foe's exact intent (Repeater→Joss 6, Archer→Mira 7, Hound→Wren 5,
  Wraith→Senn 6, Knight→Ilya 7, Imp→Wren 5) and the boss law-break
  (THE SECOND VOICE: echoes fire TWICE 18+18; Toll→Senn 8 exact).
  7 echoes pending, counted in the footer.
- **The Drowned Choir — one art direction** — a flooded bell-foundry
  in bone, brass, ink-teal, vermilion and steam-cyan across units,
  terrain and panel: every unit is a bell-bodied, bone-masked
  echo-caller (antler bells, kettle hood, bell helm, stacked boss
  mouths) dragging its translucent echo-double behind it, ringed
  like a sound; great choir bells hang over the board, rain and
  steam curl off the wet tiles. Terrain calmed to a near-uniform
  bone ground (r31 de-dense: pastel patchwork, rain and decor
  thinned so the cast and priced badges read first) so silhouettes and nameplates read first, tile
  height is the terrain price: high ground stands tall, shallows
  sink, hush lies flat, bell stone rings; nameplates only — no
  text tags, aim squares or status tokens on the grid, just the
  dashed echo arc and the 3 gold chain outlines.
- **UNDO (U) free** before you confirm an order; nothing is locked
  until Enter.
- **Blind pressing is negative-EV** — spamming area skills echoes onto
  your own squad at full strength plus echo amplification, and loses.

16 classes × 5 skills = 80 priced skills (every one echoes), 60 named
status combos as formulas, 12 bosses, 36 relics drafted 1-of-3 between
battles, 24 foe kinds, 18 terrains with real move/cover/echo effects,
and a 36-battle campaign across 6 regions that ends at THE LAST WORD.
Wounds and permadeath persist; the run can be lost — often to yourself.

## Play

Open `game/index.html` in desktop Chrome (static, offline, no network).
Click a hero, click a tile to aim or move, **Enter** gives the order,
**1/2/3** decide the worst pending echo, **E** ends the round, **Q**
cycles skill, **Tab** next hero, **C** codex, **M** campaign ledger,
**Esc** back to battle.

MIT licensed. Built for the make.fun turn-based tactics bounty above.
