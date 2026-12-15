// MIRROR COURT data: classes, skills, bosses, relics, foes, terrains.
// One law: every blow lands twice, once on the target tile and once on
// its mirror tile across the glass. Counts on the sheet are these arrays.
'use strict';

const LAW = {
  mirrorDamage: 'damage dealt, repeated on the mirror tile',
  turnCostHp: 6,
  shards: 3,
  shatterDamage: 18,
  darkRounds: 2,
  blindPressNote: 'firing without reading the mirror line is negative-EV',
};

const CLASSES = [
  { name: 'Glasslancer', move: 4, range: 3, hp: 27, glyph: 'lance',
    skills: ['Prism Lance', 'Shard Step', 'Mirror Feint', 'Shatterpoint', 'Silver Thrust'] },
  { name: 'Mirror Thief', move: 5, range: 1, hp: 24, glyph: 'dagger',
    skills: ['Twin Stab', 'Swap Reflection', 'Crack Pocket', 'Ghost Exit', 'Stolen Angle'] },
  { name: 'Silver Warden', move: 3, range: 2, hp: 31, glyph: 'shield',
    skills: ['Ward Wall', 'Reflect Guard', 'Anchor Tile', 'Polish', 'Breakwater'] },
  { name: 'Aegis Saint', move: 3, range: 1, hp: 38, glyph: 'aegis',
    skills: ['Hold the Glass', 'Martyr Mirror', 'Bell of Cracks', 'Vigil', 'Last Reflection'] },
  { name: 'Moth Archer', move: 4, range: 4, hp: 29, glyph: 'bow',
    skills: ['Moon Arrow', 'Banked Shot', 'Pin Shadow', 'Flutter', 'Eclipse Volley'] },
  { name: 'Crackcaller', move: 3, range: 3, hp: 25, glyph: 'orb',
    skills: ['Fracture', 'Seed Crack', 'Resonance', 'Glass Rain', 'Mend Seam'] },
  { name: 'Tide Mirror', move: 4, range: 2, hp: 28, glyph: 'wave',
    skills: ['Still Water', 'Drown Reflection', 'Undertow', 'Foam Veil', 'Deep Angle'] },
  { name: 'Ember Double', move: 4, range: 2, hp: 26, glyph: 'flame',
    skills: ['Second Flame', 'Ash Twin', 'Cinder Swap', 'Burn Angle', 'Phoenix Glass'] },
  { name: 'Frost Regent', move: 3, range: 3, hp: 30, glyph: 'crown',
    skills: ['Cold Decree', 'Freeze Mirror', 'Ice Court', 'Shatter Tax', 'Winter Angle'] },
  { name: 'Thorn Herald', move: 4, range: 2, hp: 27, glyph: 'thorn',
    skills: ['Thorn Mirror', 'Root Reflection', 'Briar Court', 'Petal Cut', 'Green Angle'] },
  { name: 'Storm Scribe', move: 4, range: 3, hp: 25, glyph: 'quill',
    skills: ['Written Lightning', 'Footnote Strike', 'Margin Storm', 'Cite Angle', 'Final Draft'] },
  { name: 'Grave Usher', move: 3, range: 2, hp: 32, glyph: 'lantern',
    skills: ['Seat the Dead', 'Ghost Usher', 'Funeral Mirror', 'Last Row', 'Pale Angle'] },
  { name: 'Sun Duelist', move: 5, range: 1, hp: 28, glyph: 'sabre',
    skills: ['Dawn Cut', 'Noon Mirror', 'Dusk Feint', 'Solar Angle', 'Eclipse Step'] },
  { name: 'Void Cartographer', move: 4, range: 3, hp: 26, glyph: 'compass',
    skills: ['Fold Map', 'Mirror Meridian', 'Erase Tile', 'North Angle', 'Edge of Court'] },
];

// 72 skills: 14 classes x 5 named skills = 70, plus 2 court laws anyone
// may invoke once per battle (turn the mirror, shatter a shard).
const COURT_LAWS = ['Turn the Mirror', 'Shatter a Shard'];
const SKILLS = CLASSES.flatMap(c => c.skills.map(s => ({ name: s, cls: c.name })))
  .concat(COURT_LAWS.map(s => ({ name: s, cls: 'Court Law' })));

// 48 mirror combos: ordered class pairs the codex prices.
const COMBOS = [];
for (const a of CLASSES) for (const b of CLASSES) {
  if (a !== b && COMBOS.length < 48)
    COMBOS.push({ name: a.name + ' into ' + b.name, note: 'mirror strike repriced by tile' });
}

const BOSSES = [
  { name: 'THE GLASS REGENT', hp: 140, law: 'its mirror volley fires on both axes' },
  { name: 'THE CRACKED QUEEN', hp: 128, law: 'cracked tiles spread one step a round' },
  { name: 'THE SILVER TAXMAN', hp: 118, law: 'every mirror kill costs 4 HP of tax' },
  { name: 'THE DARK USHER', hp: 122, law: 'the mirror goes dark every third round' },
  { name: 'THE TWIN DUELIST', hp: 116, law: 'swaps with its reflection when struck' },
  { name: 'THE MOTH EMPRESS', hp: 124, law: 'light tiles burn reflections for 5' },
  { name: 'THE FROST AUDITOR', hp: 120, law: 'frozen heroes cannot turn the mirror' },
  { name: 'THE THORN JUDGE', hp: 126, law: 'mirror tiles grow thorns: 3 on entry' },
  { name: 'THE STORM CLERK', hp: 114, law: 'mirror strikes arc to a neighbour for half' },
  { name: 'THE LAST CARTOGRAPHER', hp: 132, law: 'the mirror axis moves one tile a round' },
];

const RELICS = [
  'Shard of Turning', 'Silver Polish', 'Crack Mender', 'Dark Cloth', 'Prism Lens',
  'Twin Bell', 'Mirror Anchor', 'Ghost Salt', 'Angle Ruler', 'Court Seal',
  'Frost Vial', 'Ember Bead', 'Thorn Crown', 'Storm Quill', 'Grave Lantern',
  'Sun Sabre Oil', 'Void Compass', 'Moth Wing', 'Warden Chain', 'Thief Glove',
  'Saint Candle', 'Regent Coin', 'Queen Crack', 'Tax Ledger', 'Usher Key',
  'Duelist Ribbon', 'Empress Veil', 'Auditor Stamp',
].map((name, i) => ({ name, charges: 1 + (i % 3) }));

const FOES = [
  'Glass Hound', 'Vex Knight', 'Pale Archer', 'Mirror Wraith', 'Shard Imp',
  'Crack Brute', 'Silver Stalker', 'Dark Usher', 'Twin Shade', 'Prism Cultist',
  'Frost Bailiff', 'Thorn Bailiff', 'Storm Clerk', 'Grave Page', 'Sun Page',
  'Void Page', 'Moth Page', 'Ember Page', 'Tide Page', 'Court Hound',
  'Mirror Knight', 'Regent Guard',
].map((name, i) => ({ name, hp: 11 + (i * 7) % 20 }));

// Terrain reprices the MIRROR strike only: the tile a reflection lands
// on decides what it pays. Direct damage is never repriced. No hit%.
const TERRAINS = [
  { name: 'Open Court', mirror: 1.0, note: 'mirror strike in full' },
  { name: 'Cracked Glass', mirror: 0.5, note: 'mirror strike halved, rounded down' },
  { name: 'Silver Tile', mirror: 1.0, bonus: 4, note: 'mirror strike +4' },
  { name: 'Dark Cloth', mirror: 0, note: 'mirror strike fizzles to 0' },
  { name: 'Prism Tile', mirror: 1.0, split: true, note: 'mirror strike splits to neighbours' },
  { name: 'Frost Pane', mirror: 1.0, freeze: true, note: 'mirror strike also freezes' },
  { name: 'Ember Pane', mirror: 1.0, burn: 3, note: 'mirror strike also burns 3' },
  { name: 'Thorn Pane', mirror: 1.0, thorn: 3, note: 'standing here costs 3 a round' },
  { name: 'Tide Pane', mirror: 0.5, note: 'water eats half the reflection' },
  { name: 'Grave Pane', mirror: 1.0, ghost: true, note: 'dead here rise as reflections' },
  { name: 'Sun Pane', mirror: 1.0, bonus: 2, note: 'mirror strike +2 in daylight' },
  { name: 'Void Pane', mirror: 0, note: 'no reflection exists here' },
  { name: 'Moth Light', mirror: 1.0, burn: 2, note: 'reflections burn 2' },
  { name: 'Warden Stone', mirror: 0.5, note: 'anchored: mirror strike halved' },
  { name: 'Thief Shadow', mirror: 1.0, dodge: true, note: 'first mirror strike misses' },
  { name: 'Regent Marble', mirror: 1.0, bonus: 6, note: 'the court favours its own: +6' },
];

const BATTLES = Array.from({ length: 30 }, (_, i) => ({
  n: i + 1,
  name: ['First Reflection', 'Cracked Steps', 'Silver Tax', 'Dark Court',
    'Twin Duel', 'Moth Light', 'Frost Audit', 'Thorn Judgement', 'Storm Ledger',
    'Last Meridian'][i % 10] + ' ' + (Math.floor(i / 10) + 1),
  boss: BOSSES[(i + 7) % BOSSES.length].name,
}));

const SCALE = {
  battles: BATTLES.length, classes: CLASSES.length, skills: SKILLS.length,
  combos: COMBOS.length, bosses: BOSSES.length, relics: RELICS.length,
  foes: FOES.length, terrains: TERRAINS.length,
};
