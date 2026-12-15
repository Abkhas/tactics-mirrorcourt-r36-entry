# MIRROR COURT: every blow lands twice — Prism Lance 16 kills Glass Hound 15 but mirror strike 15 hits Juno 24→9, turn the mirror 90° for 6 HP so it kills Pale Archer 11 instead, or shatter a shard Regent 88→70; Bryn holds = dead 38−21−17; 30 battles, 14 classes, 72 skills, 48 mirror combos, 10 bosses, 28 relics, 22 foes, 16 terrains

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-mirrorcourt-r36-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-mirrorcourt-r36-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

One law: **every blow lands twice** — direct damage on the target tile,
then the damage dealt repeated on its **mirror tile** across the
standing glass. Plan where your reflection falls, turn the mirror
**90° for 6 HP**, shatter one of **3 shards** to darken it for 2 rounds
— or watch your own killing blow land on your own flank for 15 HP.
THE GLASS REGENT and 9 other bosses each break that law a different
way (its mirror volley fires on both axes, 21+21).

Every decision is priced on the sheet before you confirm, in large
type, on one calm panel beside a board that dominates the frame: the
headline law and its loss, a turn rail with foe intents as verbs
(REGENT VOLLEY 21→BRYN, KNIGHT 17), one attack line, a giant mirror
number, a lethal strip, a move-level PLAN, and three numbered priced
options. The board is one clean extruded grid with the glass mirror
standing down its centre, ghost reflections on the mirror tiles, and
terrain labels that price the reflection (SILVER +4, CRACKED ½,
DARK 0, PRISM, EMBER +3):

- **Deterministic exact forecast** — NO MISS: Prism Lance 16 kills the
  Glass Hound 15, and because damage dealt is 15, the mirror strike
  is 15 onto Juno 24→9. No hidden RNG, no hit%.
- **Three priced answers, live from `pricedOptions()` in the sim** —
  **1 FIRE NOW** (Hound 15 KILL, mirror 15 → Juno 24→9),
  **2 TURN MIRROR 90°** (pay 6 HP Sable 27→21; the mirror now falls
  on the Pale Archer's Silver Tile, 15+4=19 → Archer 11 KILL, Juno
  safe), **3 SHATTER A SHARD** (Regent 88→70, mirror dark 2 rounds,
  Hound lives). Firing blind is negative-EV by design.
- **Lethal forecast** — the sheet sums the Regent's mirror volley
  and surviving foe intents before you confirm:
  **BRYN HOLDS = DEAD 38−21−17**. Move her, turn the mirror, kill
  the Knight first, or lose her permanently.
- **Terrain prices the reflection** — the tile a mirror strike lands
  on decides what it pays: Cracked Glass halves it, Silver adds 4,
  Dark Cloth fizzles it to 0, Prism splits it to neighbours, Frost
  freezes, Ember burns 3, Regent Marble adds 6. Direct damage is
  never repriced.
- **Why-line resolution sheet** — after the turn, the game itemises
  every number (turn cost, damage dealt, Silver +4, both kills) and
  what firing blind would have cost, so the maths is taught in-game.

30 battles, 14 classes, 72 skills, 48 mirror combos, 10 bosses,
28 relics, 22 foes, 16 terrains — every count is a real table in
`game/src/data.js`. Play: click a hero, click a tile to move,
**1/2/3** take the priced option, **E** ends the round (intents
execute exactly as telegraphed), **Tab** next hero, **U** undo,
**C** codex, **M** campaign ledger, **Esc** battle. Static files
under `game/`, no network request, keyboard and mouse.
