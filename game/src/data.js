// ORDER ECHO data tables. Every count in the title is a real table here:
// 36 battles, 16 classes, 80 skills (16 x 5), 60 combos, 12 bosses,
// 36 relics, 24 foes, 18 terrains. Nothing is claimed that is not listed.
'use strict';

// One law: every command fires again exactly 2 turns later, free, from
// wherever the unit then stands, aimed the same way. Cancel an echo for
// 9 HP, redirect it with a relic charge, or let it land where it lands.
const LAW = {
  echoDelay: 2,        // turns between a command and its echo
  cancelCostHp: 9,     // HP to cancel one pending echo
  redirectCost: 1,     // relic charges to rotate one echo 90 degrees
  fireballEchoHp: 18,  // the cover battle's friendly-fire echo
};

const STATUSES = ['Burn', 'Soak', 'Chill', 'Shock', 'Root', 'Bleed',
  'Blind', 'Mark', 'Shield', 'Haste', 'Slow', 'Echo-lock'];

// 16 classes. Each has 5 priced skills below (80 total). dmg is exact:
// forecast = base + elevation 2 + flank 2 + wet steam/conduct 4
// - cover (full cover halves echoes), no hit% anywhere. Terrain prices
// the echo: the tile a unit stands on in 2 turns decides what it pays.
const CLASSES = [
  { id: 'pyre',    name: 'Pyre Adept',    glyph: 'P', color: '#e4572e', hp: 34, move: 3, role: 'area fire' },
  { id: 'tide',    name: 'Tidecaller',    glyph: 'T', color: '#2e86ab', hp: 36, move: 3, role: 'push + soak' },
  { id: 'frost',   name: 'Frost Warden',  glyph: 'F', color: '#7fc8bc', hp: 38, move: 3, role: 'chill walls' },
  { id: 'storm',   name: 'Storm Lancer',  glyph: 'S', color: '#f2c14e', hp: 32, move: 4, role: 'chain shock' },
  { id: 'thorn',   name: 'Thorn Druid',   glyph: 'D', color: '#5a9367', hp: 36, move: 3, role: 'root + bleed' },
  { id: 'shade',   name: 'Shade Duelist', glyph: 'X', color: '#6c5b7b', hp: 30, move: 5, role: 'flank strikes' },
  { id: 'bell',    name: 'Bell Keeper',   glyph: 'B', color: '#c9a227', hp: 40, move: 2, role: 'echo control' },
  { id: 'mirror',  name: 'Mirror Knight', glyph: 'M', color: '#a8dadc', hp: 44, move: 3, role: 'shield + reflect' },
  { id: 'cart',    name: 'Cartographer',  glyph: 'C', color: '#e0a458', hp: 33, move: 4, role: 'mark + reveal' },
  { id: 'grave',   name: 'Grave Cantor',  glyph: 'G', color: '#8d6e63', hp: 35, move: 3, role: 'drain + slow' },
  { id: 'kite',    name: 'Kite Archer',   glyph: 'K', color: '#ef8354', hp: 31, move: 4, role: 'long shots' },
  { id: 'anvil',   name: 'Anvil Smith',   glyph: 'A', color: '#9d4edd', hp: 46, move: 2, role: 'break armour' },
  { id: 'moth',    name: 'Moth Oracle',   glyph: 'O', color: '#f4acb7', hp: 30, move: 3, role: 'blind + foresee' },
  { id: 'reef',    name: 'Reef Guard',    glyph: 'R', color: '#06d6a0', hp: 42, move: 3, role: 'hold the line' },
  { id: 'echo',    name: 'Echo Thief',    glyph: 'E', color: '#ff70a6', hp: 32, move: 5, role: 'steal echoes' },
  { id: 'warden',  name: 'Gate Warden',   glyph: 'W', color: '#ffd670', hp: 48, move: 2, role: 'walls + taunt' },
];

// Skill templates per class: [name, base damage, range, shape, status].
// Shape: single | cross (plus) | line | burst (3x3) | self.
const SKILL_SETS = {
  pyre:   [['Fireball', 14, 4, 'burst', 'Burn'], ['Ember Dart', 8, 5, 'single', 'Burn'], ['Flame Cross', 11, 3, 'cross', 'Burn'], ['Cinder Step', 6, 2, 'line', 'Haste'], ['Pyre Nova', 18, 2, 'burst', 'Burn']],
  tide:   [['Tide Push', 9, 4, 'line', 'Soak'], ['Brine Bolt', 10, 5, 'single', 'Soak'], ['Undertow', 12, 3, 'cross', 'Slow'], ['Mist Veil', 0, 0, 'self', 'Shield'], ['Drowning Bell', 16, 3, 'burst', 'Soak']],
  frost:  [['Ice Shard', 10, 5, 'single', 'Chill'], ['Frost Cross', 11, 3, 'cross', 'Chill'], ['Glacier Wall', 4, 3, 'line', 'Shield'], ['Deep Freeze', 13, 4, 'single', 'Root'], ['Whiteout', 15, 3, 'burst', 'Blind']],
  storm:  [['Spark Lance', 12, 5, 'line', 'Shock'], ['Arc Bolt', 10, 5, 'single', 'Shock'], ['Static Cross', 11, 3, 'cross', 'Shock'], ['Tailwind', 0, 0, 'self', 'Haste'], ['Tempest Fall', 17, 4, 'burst', 'Shock']],
  thorn:  [['Thorn Lash', 10, 4, 'line', 'Bleed'], ['Root Snare', 6, 4, 'single', 'Root'], ['Briar Cross', 11, 3, 'cross', 'Bleed'], ['Sap Mend', -10, 3, 'single', 'Shield'], ['Elderwood Wrath', 16, 3, 'burst', 'Root']],
  shade:  [['Umbral Cut', 13, 1, 'single', 'Bleed'], ['Shadow Step', 8, 3, 'single', 'Blind'], ['Twin Fangs', 15, 1, 'single', 'Mark'], ['Smoke Veil', 0, 0, 'self', 'Blind'], ['Execution', 20, 1, 'single', 'Bleed']],
  bell:   [['Tolling Strike', 11, 3, 'cross', 'Echo-lock'], ['Hush', 5, 4, 'single', 'Echo-lock'], ['Resonance', 13, 4, 'burst', 'Shock'], ['Second Toll', 9, 3, 'line', 'Slow'], ['Final Bell', 18, 3, 'burst', 'Echo-lock']],
  mirror: [['Mirror Slash', 12, 1, 'single', 'Mark'], ['Reflected Bolt', 11, 4, 'single', 'Blind'], ['Glass Aegis', 0, 0, 'self', 'Shield'], ['Shard Cross', 12, 3, 'cross', 'Bleed'], ['Seven Years', 17, 2, 'burst', 'Blind']],
  cart:   [['Survey Shot', 9, 6, 'single', 'Mark'], ['Contour Line', 10, 5, 'line', 'Slow'], ['Triangulate', 12, 5, 'single', 'Mark'], ['Shortcut', 0, 0, 'self', 'Haste'], ['Redraw the Map', 15, 4, 'burst', 'Root']],
  grave:  [['Dirge Bolt', 11, 4, 'single', 'Slow'], ['Grave Chill', 10, 3, 'cross', 'Chill'], ['Soul Tithe', 12, 3, 'single', 'Bleed'], ['Mourning Veil', 0, 0, 'self', 'Shield'], ['Choir of Ash', 16, 3, 'burst', 'Blind']],
  kite:   [['Kite Arrow', 11, 6, 'single', 'Mark'], ['Diving Shot', 13, 5, 'single', 'Bleed'], ['String Cross', 10, 4, 'cross', 'Slow'], ['Updraft', 0, 0, 'self', 'Haste'], ['Skyfall Volley', 16, 5, 'burst', 'Mark']],
  anvil:  [['Hammer Fall', 14, 1, 'single', 'Slow'], ['Spark Shower', 11, 2, 'cross', 'Burn'], ['Temper', 0, 0, 'self', 'Shield'], ['Sunder', 15, 1, 'single', 'Mark'], ['Forge Nova', 18, 2, 'burst', 'Burn']],
  moth:   [['Dust Wing', 7, 4, 'cross', 'Blind'], ['Omen Bolt', 10, 5, 'single', 'Mark'], ['Foresee', 0, 0, 'self', 'Haste'], ['Lamp Lure', 9, 4, 'single', 'Slow'], ['Eclipse Moths', 15, 3, 'burst', 'Blind']],
  reef:   [['Coral Spear', 12, 2, 'line', 'Bleed'], ['Tidewall', 0, 0, 'self', 'Shield'], ['Anemone Sting', 10, 3, 'single', 'Shock'], ['Reef Cross', 11, 3, 'cross', 'Soak'], ['Living Reef', 16, 2, 'burst', 'Root']],
  echo:   [['Borrowed Cut', 12, 2, 'single', 'Echo-lock'], ['Steal the Echo', 6, 4, 'single', 'Echo-lock'], ['Double Voice', 13, 3, 'cross', 'Shock'], ['Afterimage', 0, 0, 'self', 'Haste'], ['Chorus Theft', 17, 3, 'burst', 'Echo-lock']],
  warden: [['Gate Slam', 13, 1, 'single', 'Slow'], ['Portcullis', 8, 3, 'line', 'Root'], ['Oath Shield', 0, 0, 'self', 'Shield'], ['Threshold Cross', 12, 2, 'cross', 'Mark'], ['Last Gate', 18, 2, 'burst', 'Slow']],
};

// Flatten to 80 priced skills with stable ids.
const SKILLS = [];
for (const cls of CLASSES) {
  SKILL_SETS[cls.id].forEach((s, i) => {
    SKILLS.push({
      id: cls.id + '-' + (i + 1), classId: cls.id, name: s[0],
      dmg: s[1], range: s[2], shape: s[3], status: s[4],
      // Every skill echoes. The echo is free and full strength: that is
      // the whole game. Healing echoes heal whoever stands there then.
      echoDmg: s[1],
    });
  });
}

// 60 combos: status pairs with formula names. First five are shown as
// formulas in the codex; all 60 trigger in play when an original and
// its echo (or two echoes) land both statuses on one unit.
const COMBO_NAMES = ['Steam Burst', 'Shatter', 'Storm Garden', 'Blood Tide',
  'Glass Fire', 'Drowned Bell', 'Frozen Root', 'Ember Web', 'Salt Shock',
  'Night Bloom', 'Iron Mist', 'Echo Chamber', 'Thorn Choir', 'Deep Mark',
  'Second Wound', 'Blind Surgeon', 'Tidal Lock', 'Frostbite Ledger',
  'Spark Root', 'Ashen Veil', 'Mirror Wound', 'Hushed Thunder',
  'Coral Static', 'Grave Garden', 'Kite String', 'Anvil Chorus',
  'Moth Eclipse', 'Reef Current', 'Stolen Voice', 'Gate Fever',
  'Pyre Tide', 'Chill Chain', 'Root Shock', 'Bleed Map', 'Blind Bell',
  'Marked Echo', 'Shield Song', 'Haste Wound', 'Slow Fire', 'Locked Gate',
  'Soaked Spark', 'Frozen Bell', 'Thorn Static', 'Umbral Tide',
  'Surveyor\u2019s Mark', 'Cantor\u2019s Chill', 'Volley Root', 'Forge Mist',
  'Oracle Dust', 'Living Current', 'Afterimage Cut', 'Oath Burn',
  'Ember Root', 'Tide Mirror', 'Storm Veil', 'Grave Mark', 'Kite Root',
  'Smith\u2019s Echo', 'Moth Bell', 'Second Gate'];
const COMBOS = [];
outer:
for (let i = 0; i < STATUSES.length; i++) {
  for (let j = i + 1; j < STATUSES.length; j++) {
    if (COMBOS.length >= 60) break outer;
    const n = COMBOS.length;
    COMBOS.push({
      name: COMBO_NAMES[n], a: STATUSES[i], b: STATUSES[j],
      bonus: 4 + (n % 5), // exact extra damage, shown in the forecast
      formula: STATUSES[i] + ' + ' + STATUSES[j] + ' = ' + COMBO_NAMES[n] +
        ' (+' + (4 + (n % 5)) + ' HP)',
    });
  }
}
function comboFor(a, b) {
  return COMBOS.find(c => (c.a === a && c.b === b) || (c.a === b && c.b === a)) || null;
}

// 12 bosses. Each breaks the echo law a different way, telegraphed.
const BOSSES = [
  { name: 'THE SECOND VOICE', hp: 120, law: 'its echoes fire twice', battle: 17 },
  { name: 'MOTHER OF REPEATS', hp: 96, law: 'echoes arrive 1 turn early', battle: 6 },
  { name: 'THE HUSHED KING', hp: 104, law: 'cancel costs 14 HP near him', battle: 12 },
  { name: 'SAINT REVERBERA', hp: 112, law: 'her echoes aim at your caster', battle: 18 },
  { name: 'THE DOUBLE LEDGER', hp: 100, law: 'every echo is billed twice', battle: 21 },
  { name: 'CHOIRMASTER VANE', hp: 108, law: 'echoes harmonise: +3 per pending echo', battle: 24 },
  { name: 'THE LATE ANSWER', hp: 116, law: 'its echoes fire 3 turns later, +6 HP', battle: 27 },
  { name: 'WIDOW OF THE BELL', hp: 98, law: 'redirecting costs 2 charges', battle: 15 },
  { name: 'THE FIRST MISTAKE', hp: 124, law: 'your first echo each battle cannot be cancelled', battle: 30 },
  { name: 'GENERAL REPRISE', hp: 118, law: 'his squad echoes copy your last skill', battle: 33 },
  { name: 'THE QUIET ROOM', hp: 110, law: 'no echoes fire inside the white tiles', battle: 9 },
  { name: 'THE LAST WORD', hp: 140, law: 'when it dies, every pending echo fires at once', battle: 36 },
];

// 36 relics, drafted 1-of-3 between battles. Charges redirect echoes.
const RELIC_NAMES = ['Brass Redirector', 'Hush Token', 'Second Compass',
  'Echo Anchor', 'Mercy Bell', 'Turned Key', 'Glass Muffler', 'Spare Voice',
  'Counterweight', 'Silence Vial', 'Reprise Ribbon', 'Folded Map',
  'Amber Delay', 'Iron Metronome', 'Soft Hammer', 'Twin Candle',
  'Borrowed Ear', 'Quiet Ledger', 'Angle Stone', 'Reversal Pin',
  'Damped String', 'Echo Jar', 'Late Lantern', 'Mercy Arithmetic',
  'Second Shadow', 'Hush Banner', 'Redirector Prime', 'Cancel Charm',
  'Voice Vault', 'Turnstile Token', 'Echo Compass', 'Still Bell',
  'Reprise Shield', 'Angle Banner', 'Final Hush', 'The Kind Eraser'];
const RELICS = RELIC_NAMES.map((name, i) => ({
  name,
  charges: 1 + (i % 3),
  effect: ['redirect an echo free', 'cancel costs 6 HP', 'echo delay +1 for foes',
    'friendly-fire echoes -5 HP', 'gain 1 charge when an echo kills',
    'first cancel each battle free'][i % 6],
}));

// 24 foe kinds with telegraphed exact intents.
const FOE_NAMES = ['Repeater', 'Hush Hound', 'Bell Wraith', 'Echo Archer',
  'Twice-Told Knight', 'Static Imp', 'Muffled Brute', 'Reprise Cultist',
  'Delay Sniper', 'Choir Husk', 'Answer Thief', 'Late Lancer',
  'Mirror Husk', 'Toll Keeper', 'Second Shadow', 'Reverb Bat',
  'Quiet Pikeman', 'Echo Sapper', 'Voice Moth', 'Ledger Ghoul',
  'Angle Witch', 'Hush Archer', 'Double Drummer', 'Final Word Cultist'];
const FOES = FOE_NAMES.map((name, i) => ({
  name, hp: 16 + (i % 7) * 4, dmg: 6 + (i % 6) * 2,
  move: 2 + (i % 4), range: 1 + (i % 4),
  intent: ['strike', 'volley', 'toll', 'lunge', 'hex'][i % 5],
}));

// 18 terrains with real move/cover/echo effects.
const TERRAINS = [
  { name: 'Meadow', move: 1, cover: 0, color: '#5da24e', note: 'open ground' },
  { name: 'High Ground', move: 1, cover: 0, color: '#c9a44a', note: '+2 damage from here' },
  { name: 'Forest', move: 2, cover: 3, color: '#2f6b3a', note: 'FULL COVER -3, echoes halved' },
  { name: 'Ruins', move: 2, cover: 3, color: '#9a8468', note: 'FULL COVER -3, echoes halved' },
  { name: 'Shallows', move: 2, cover: 0, color: '#3d8fb5', note: 'wet: Burn steams +4, echoes conduct onward halving, Soak on entry' },
  { name: 'Ember Field', move: 1, cover: 0, color: '#c25e33', note: 'Burn on entry' },
  { name: 'Frost Shelf', move: 2, cover: 0, color: '#a8d4de', note: 'Chill on entry' },
  { name: 'Bell Stone', move: 1, cover: 0, color: '#b89a2e', note: 'echoes landing here +3 and ring onward halving', echoBonus: 3 },
  { name: 'Hush Tiles', move: 1, cover: 0, color: '#d8d2c2', note: 'echoes landing here fizzle: 0' },
  { name: 'Mirror Sand', move: 1, cover: 0, color: '#d9bd8a', note: 'echoes reflect east' },
  { name: 'Thorn Patch', move: 2, cover: 0, color: '#4c7d3e', note: 'Bleed on entry' },
  { name: 'Storm Ridge', move: 2, cover: 0, color: '#71808f', note: 'echoes landing here +2', echoBonus: 2 },
  { name: 'Old Road', move: 1, cover: 0, color: '#b39b6d', note: 'move +1 from here' },
  { name: 'Sunken Court', move: 2, cover: 2, color: '#5f7d85', note: 'cover -2' },
  { name: 'Echo Well', move: 1, cover: 0, color: '#8b5cc7', note: 'echo delay -1 here' },
  { name: 'Salt Flat', move: 1, cover: 0, color: '#e3d9bd', note: 'Blind at noon' },
  { name: 'Gate Threshold', move: 1, cover: 2, color: '#8a7a5c', note: 'cover -2, hold it' },
  { name: 'Choir Steps', move: 1, cover: 0, color: '#b98aa5', note: 'echoes landing here +2', echoBonus: 2 },
];
// 36 battles: 6 regions x 6. Bosses sit on their named battles.
const REGIONS = ['The First Shout', 'Hush Country', 'The Reprise Coast',
  'Bellfoundry', 'The Late Answer', 'The Last Word'];
const BATTLE_NAMES = ['First Order', 'Say It Again', 'The Flank Remembers',
  'Two Turns Later', 'Cancel Culture', 'Mother of Repeats', 'Quiet Tiles',
  'The Hushed Road', 'The Quiet Room', 'Redirected', 'Nine HP',
  'The Hushed King', 'Friendly Fire', 'Widow\u2019s Bell', 'Widow of the Bell',
  'Choir Practice', 'THE SECOND VOICE', 'Saint Reverbera', 'Double Billing',
  'The Angle Stone', 'The Double Ledger', 'Harmony Tax', 'Pending',
  'Choirmaster Vane', 'Three Turns Late', 'The Late Answer Approaches',
  'The Late Answer', 'First Mistake Country', 'Uncancellable',
  'The First Mistake', 'Reprise Drill', 'Copycat General', 'General Reprise',
  'Every Echo at Once', 'The Final Queue', 'THE LAST WORD'];
const BATTLES = BATTLE_NAMES.map((name, i) => ({
  n: i + 1, name, region: REGIONS[Math.floor(i / 6)],
  foes: 4 + (i % 5), boss: BOSSES.find(b => b.battle === i + 1) || null,
  objective: ['rout the squad', 'hold the threshold 6 turns',
    'kill the named foe', 'survive the echo storm', 'reach the bell stone',
    'rout the squad'][i % 6],
}));

const COUNTS = {
  battles: BATTLES.length, classes: CLASSES.length, skills: SKILLS.length,
  combos: COMBOS.length, bosses: BOSSES.length, relics: RELICS.length,
  foes: FOES.length, terrains: TERRAINS.length,
};
const TITLE = 'ORDER ECHO: every command fires again 2 turns later and ' +
  'conducts through wet ground \u2014 cancel it for 9 HP or it burns ' +
  'your own flank \u2014 36 battles, ' +
  '16 classes, 80 skills, 60 combos, 12 bosses, 36 relics, 24 foes, 18 terrains';
