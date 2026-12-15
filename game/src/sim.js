// MIRROR COURT simulation. Deterministic: no hit% RNG anywhere.
// Every blow lands twice: direct damage on the target tile, then the
// damage DEALT repeated on the mirror tile across the glass axis.
// Terrain reprices the mirror strike only. The forecast is exact, and
// firing blind is negative-EV: your own mirror line kills your flank.
'use strict';

const BOARD_W = 8, BOARD_H = 6;
let uid = 1;

function unit(name, cls, side, x, y, hp, maxHp, intent) {
  return { id: uid++, name, cls, side, x, y, hp, maxHp: maxHp || hp,
           intent: intent || '', moved: false, acted: false, dead: false };
}

function terrainGrid() {
  // terrain index per tile; 0 = Open Court. Named panes are placed so
  // the cover forecast can be checked tile by tile.
  const g = Array.from({ length: BOARD_H }, () => Array(BOARD_W).fill(0));
  g[1][5] = 4;  // Prism Tile beside the Hound
  g[4][6] = 2;  // Silver Tile under the Pale Archer: mirror +4
  g[4][4] = 1;  // Cracked Glass: mirror halved
  g[5][0] = 3;  // Dark Cloth: mirror fizzles
  g[0][7] = 5;  // Frost Pane
  g[3][3] = 6;  // Ember Pane
  g[0][2] = 10; // Sun Pane
  g[5][7] = 15; // Regent Marble
  return g;
}

function coverState() {
  uid = 1;
  const st = {
    screen: 'battle', battle: 14, round: 6, axis: 'v', darkRounds: 0,
    shards: LAW.shards, selected: null, skillIdx: 0, log: [], terrain: terrainGrid(),
    units: [
      unit('Wisp', 'Moth Archer', 'hero', 0, 0, 29),
      unit('Juno', 'Mirror Thief', 'hero', 1, 1, 24),
      unit('Sable', 'Glasslancer', 'hero', 4, 2, 27),
      unit('Tov', 'Silver Warden', 'hero', 0, 3, 31),
      unit('Bryn', 'Aegis Saint', 'hero', 2, 5, 38),
      unit('GLASS REGENT', 'Boss', 'foe', 7, 0, 88, 140, 'MIRROR VOLLEY 21 → Bryn'),
      unit('Glass Hound', 'Foe', 'foe', 6, 1, 15, 15, 'BITES Sable 8'),
      unit('Vex Knight', 'Foe', 'foe', 5, 4, 26, 26, 'LANCES Bryn 17'),
      unit('Mirror Wraith', 'Foe', 'foe', 7, 3, 20, 20, 'DRAINS Tov 8'),
      unit('Pale Archer', 'Foe', 'foe', 6, 4, 11, 11, 'SHOOTS Wisp 9'),
      unit('Shard Imp', 'Foe', 'foe', 7, 5, 14, 14, 'STABS Bryn 5'),
    ],
  };
  st.selected = st.units.find(u => u.name === 'Sable').id;
  st.log.push('Battle 14/30, round 6. The mirror stands vertical.');
  st.log.push('Sable can kill the Glass Hound. Read the mirror line first.');
  return st;
}

function resolvedState() {
  // Option 2 taken: turn the mirror (pay 6), then fire. Both kills land,
  // Juno is untouched, and the sheet explains every number (why-line).
  const st = coverState();
  applyOption(st, 2);
  st.screen = 'resolved';
  return st;
}

const inBoard = (x, y) => x >= 0 && x < BOARD_W && y >= 0 && y < BOARD_H;
const byId = (st, id) => st.units.find(u => u.id === id);
const unitAt = (st, x, y) => st.units.find(u => !u.dead && u.x === x && u.y === y);
const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const terrainAt = (st, x, y) => TERRAINS[st.terrain[y][x]];

// The mirror tile: reflect across the standing axis. Vertical axis sits
// between columns 3 and 4; horizontal between rows 2 and 3.
function mirrorOf(st, x, y, axis) {
  return (axis || st.axis) === 'v'
    ? { x: BOARD_W - 1 - x, y }
    : { x, y: BOARD_H - 1 - y };
}

// Reprice a mirror strike by the tile it lands on.
function mirrorPrice(st, raw, x, y) {
  if (st.darkRounds > 0) return { dmg: 0, why: 'mirror dark: fizzles to 0' };
  const t = terrainAt(st, x, y);
  let dmg = Math.floor(raw * t.mirror) + (t.bonus || 0);
  if (t.mirror === 0) dmg = 0;
  return { dmg, why: t.name + ': ' + t.note };
}

// Exact forecast for one attack: direct + mirror, who dies, who pays.
// This is the sheet's decision maths, computed live, never hard-coded.
function forecastAttack(st, attacker, target, dmg, axis) {
  const dealt = Math.min(dmg, target.hp);
  const m = mirrorOf(st, target.x, target.y, axis);
  const priced = mirrorPrice(st, dealt, m.x, m.y);
  const mirrorUnit = unitAt(st, m.x, m.y);
  return {
    attacker: attacker.name, target: target.name, dmg,
    targetFrom: target.hp, targetTo: target.hp - dealt, targetDies: dealt >= target.hp,
    dealt, mirrorTile: m, mirrorRaw: dealt, mirrorDmg: priced.dmg,
    mirrorWhy: priced.why,
    mirrorUnit: mirrorUnit ? mirrorUnit.name : null,
    mirrorFrom: mirrorUnit ? mirrorUnit.hp : null,
    mirrorTo: mirrorUnit ? mirrorUnit.hp - priced.dmg : null,
    mirrorDies: !!mirrorUnit && priced.dmg >= mirrorUnit.hp,
    friendlyFire: !!mirrorUnit && mirrorUnit.side === attacker.side,
  };
}

// The three priced answers on the cover, all live from forecastAttack.
function pricedOptions(st) {
  const sable = st.units.find(u => u.name === 'Sable');
  const hound = st.units.find(u => u.name === 'Glass Hound');
  const boss = st.units.find(u => u.name === 'GLASS REGENT');
  const fire = forecastAttack(st, sable, hound, 16, 'v');
  const turned = forecastAttack(st, sable, hound, 16, 'h');
  return [
    { n: 1, title: 'FIRE NOW', f: fire,
      line: 'Hound 15 KILL · mirror ' + fire.mirrorDmg + ' → Juno 24→' + fire.mirrorTo },
    { n: 2, title: 'TURN MIRROR 90°', f: turned, costHp: LAW.turnCostHp,
      line: 'pay ' + LAW.turnCostHp + ' HP · mirror ' + turned.mirrorDmg + ' → Archer KILL' },
    { n: 3, title: 'SHATTER A SHARD', f: null,
      line: '88→70 · dark 2 rounds · Hound lives' },
  ];
}

// Lethal forecast: boss mirror volley + surviving foe intent, summed
// before you confirm. Bryn holds her tile = 38 - 21 - 17 = 0, dead.
function lethalForecast(st) {
  const bryn = st.units.find(u => u.name === 'Bryn');
  const volley = 21, knight = 17;
  return { name: 'Bryn', hp: bryn.hp, volley, knight,
           total: volley + knight, dies: volley + knight >= bryn.hp,
           line: 'BRYN HOLDS = DEAD 38−21−17' };
}

function hurt(st, u, dmg, why) {
  u.hp -= dmg;
  st.log.push(u.name + ' takes ' + dmg + ' (' + why + '), HP ' + Math.max(0, u.hp) + '.');
  if (u.hp <= 0 && !u.dead) { u.dead = true; st.log.push(u.name + ' dies.'); }
}

function applyOption(st, n) {
  const sable = st.units.find(u => u.name === 'Sable');
  const hound = st.units.find(u => u.name === 'Glass Hound');
  const boss = st.units.find(u => u.name === 'GLASS REGENT');
  if (n === 3) {
    if (st.shards <= 0) { st.log.push('No shards left.'); return; }
    st.shards--; st.darkRounds = LAW.darkRounds;
    hurt(st, boss, LAW.shatterDamage, 'shard burst');
    st.log.push('Mirror dark for ' + LAW.darkRounds + ' rounds. The Hound lives.');
    return;
  }
  if (n === 2) {
    hurt(st, sable, LAW.turnCostHp, 'turning the mirror');
    st.axis = st.axis === 'v' ? 'h' : 'v';
    st.log.push('The mirror turns 90°. Reflections now fall top-to-bottom.');
  }
  const f = forecastAttack(st, sable, hound, 16);
  st.log.push('Sable Prism Lance 16 → Glass Hound 15: KILL, NO MISS.');
  hurt(st, hound, f.dealt, 'Prism Lance');
  const mu = unitAt(st, f.mirrorTile.x, f.mirrorTile.y);
  st.log.push('Mirror strike ' + f.mirrorRaw + ' on (' + f.mirrorTile.x + ',' +
    f.mirrorTile.y + '): ' + f.mirrorWhy + ' = ' + f.mirrorDmg + '.');
  if (mu) hurt(st, mu, f.mirrorDmg, 'mirror strike');
  else st.log.push('Mirror tile empty: the reflection breaks on glass.');
  sable.acted = true;
}

function endRound(st) {
  // Foe intents execute exactly as telegraphed; mirror strikes apply.
  const bryn = st.units.find(u => u.name === 'Bryn');
  const tov = st.units.find(u => u.name === 'Tov');
  const wisp = st.units.find(u => u.name === 'Wisp');
  const sable = st.units.find(u => u.name === 'Sable');
  const alive = name => { const u = st.units.find(v => v.name === name); return u && !u.dead; };
  if (alive('GLASS REGENT')) hurt(st, bryn, 21, 'Regent mirror volley');
  if (alive('Vex Knight')) hurt(st, bryn, 17, 'Vex Knight lance');
  if (alive('Mirror Wraith')) hurt(st, tov, 8, 'Wraith drain');
  if (alive('Pale Archer')) hurt(st, wisp, 9, 'Pale Archer shot');
  if (alive('Glass Hound')) hurt(st, sable, 8, 'Hound bite');
  if (st.darkRounds > 0) st.darkRounds--;
  st.round++;
  st.units.forEach(u => { u.moved = false; u.acted = false; });
  st.log.push('Round ' + st.round + '. Intents were exact; so was the forecast.');
}

function turnOrder(st) {
  const order = ['Sable', 'GLASS REGENT', 'Glass Hound', 'Juno', 'Vex Knight',
                 'Wisp', 'Pale Archer', 'Tov', 'Bryn'];
  return order.map(name => st.units.find(u => u.name === name)).filter(u => u && !u.dead);
}
