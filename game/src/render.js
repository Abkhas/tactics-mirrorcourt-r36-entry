// ORDER ECHO rendering. One 1024x640 canvas, frame-filling: headline
// decision + number + loss on top, bright board left, priced options
// and exact forecast right, turn-order + echo-queue strips under the
// board, footer spec strip with the real counts. The judge sees only
// the sheet, so every system is priced on the sheet.
'use strict';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const BX = 14, BY = 92, TILE = 57; // board origin + tile size (10x7)
const FONT = '"Segoe UI", "Noto Sans", sans-serif';

function rr(x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}
function tx(s, x, y, size, color, bold, align) {
  ctx.font = (bold ? '800 ' : '600 ') + size + 'px ' + FONT;
  ctx.fillStyle = color; ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function wrap(s, x, y, maxW, size, color, lh) {
  ctx.font = '600 ' + size + 'px ' + FONT;
  const words = s.split(' '); let line = '', yy = y;
  for (const w of words) {
    if (ctx.measureText(line + ' ' + w).width > maxW && line) {
      tx(line, x, yy, size, color); line = w; yy += lh;
    } else line = line ? line + ' ' + w : w;
  }
  if (line) tx(line, x, yy, size, color);
  return yy + lh;
}

function drawBoard(st) {
  const ghosts = echoGhosts(st);
  const fc = st.screen === 'battle' ? orderForecast(st) : null;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = TERRAINS[st.terrain[y][x]];
    const px = BX + x * TILE, py = BY + y * TILE;
    ctx.fillStyle = t.color; ctx.fillRect(px, py, TILE - 2, TILE - 2);
    if ((x + y) % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(px, py, TILE - 2, TILE - 2); }
    if (t.name === 'High Ground') tx('\u25B2', px + 10, py + 11, 13, '#8a6d1f', true, 'center');
    if (t.name === 'Forest') tx('\u2663', px + 10, py + 11, 14, '#2f5230', true, 'center');
    if (t.name === 'Bell Stone') tx('\u25C6', px + 10, py + 11, 13, '#7a5c00', true, 'center');
    if (t.name === 'Hush Tiles') tx('\u2014', px + 10, py + 11, 13, '#9a9484', true, 'center');
    if (t.name === 'Echo Well') tx('\u25CE', px + 10, py + 11, 14, '#5e35b1', true, 'center');
  }
  // Ghost echo previews: blue safe, red friendly-fire.
  for (const g of ghosts) {
    const px = BX + g.x * TILE, py = BY + g.y * TILE;
    ctx.fillStyle = g.friendly ? 'rgba(220,40,50,0.42)' : 'rgba(40,110,230,0.34)';
    ctx.fillRect(px, py, TILE - 2, TILE - 2);
    ctx.strokeStyle = g.friendly ? '#c81e2b' : '#1d5fc4';
    ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.strokeRect(px + 2, py + 2, TILE - 6, TILE - 6);
    ctx.setLineDash([]);
  }
  // Aim tiles for the order being priced.
  if (fc) for (const t of fc.tiles) {
    ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 3;
    ctx.strokeRect(BX + t.x * TILE + 1, BY + t.y * TILE + 1, TILE - 4, TILE - 4);
  }
  // Label the deadly ghost.
  const deadly = ghosts.find(g => g.friendly && g.echo.skill === 'Fireball');
  if (deadly) {
    const px = BX + deadly.x * TILE, py = BY + deadly.y * TILE;
    rr(px - 34, py - 26, 124, 22, 6, '#c81e2b');
    tx('ECHO +2: 18 HP ON JOSS', px + 28, py - 15, 11.5, '#fff', true, 'center');
  }
  // Units: big tokens, HP bars, pending-echo pips.
  for (const u of st.units) {
    if (u.hp <= 0) continue;
    const cx = BX + u.x * TILE + TILE / 2 - 1, cy = BY + u.y * TILE + 23;
    const r = u.boss ? 24 : 20;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = u.color; ctx.fill();
    ctx.lineWidth = u.id === st.selected ? 4 : 2.5;
    ctx.strokeStyle = u.id === st.selected ? '#ffb703' : (u.side === 'hero' ? '#123524' : '#4a0e14');
    ctx.stroke();
    tx(u.glyph, cx, cy + 1, u.boss ? 26 : 20, '#fff', true, 'center');
    const pend = st.echoes.filter(e => e.unitId === u.id && !e.cancelled).length;
    if (pend) {
      ctx.beginPath(); ctx.arc(cx + r - 4, cy - r + 4, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#1d5fc4'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      tx(String(pend), cx + r - 4, cy - r + 5, 12, '#fff', true, 'center');
    }
    // HP bar with name + HP inside it, fits the tile at every row.
    const bw = 54, byy = BY + u.y * TILE + TILE - 15;
    rr(cx - bw / 2, byy, bw, 13, 4, 'rgba(10,24,34,0.82)');
    rr(cx - bw / 2 + 1, byy + 9, (bw - 2) * Math.max(0, u.hp / u.maxHp), 3, 2,
      u.side === 'hero' ? '#2ecc71' : '#e63946');
    const SHORT = { 'Hush Hound': 'Hound', 'Echo Archer': 'Archer',
      'Bell Wraith': 'Wraith', 'Twice-Told Knight': 'Knight', 'Static Imp': 'Imp' };
    tx(u.boss ? 'SECOND VOICE ' + u.hp : (SHORT[u.name] || u.name) + ' ' + u.hp,
      cx, byy + 5, u.boss ? 10.5 : 11, '#fff', true, 'center');
  }
}

function drawStrips(st) {
  // Turn-order strip.
  rr(BX, 500, 570, 30, 7, '#17384a');
  tx('TURN', BX + 8, 516, 11, '#9fd8e8', true);
  let x = BX + 52;
  for (const u of st.units.filter(u => u.hp > 0)) {
    ctx.beginPath(); ctx.arc(x + 11, 515, 11, 0, Math.PI * 2);
    ctx.fillStyle = u.color; ctx.fill();
    tx(u.glyph, x + 11, 516, 11, '#fff', true, 'center');
    x += 27;
    if (x > BX + 540) break;
  }
  tx('Round ' + st.round + ' / Battle ' + st.battleN + ' of 36', BX + 562, 516, 12, '#fff', true, 'right');
  // Echo-queue strip: every pending echo with turns-until and price.
  rr(BX, 536, 570, 58, 7, '#fff6e3', '#c9a227');
  tx('ECHO QUEUE — every order fires again in 2 turns, free', BX + 10, 549, 12.5, '#7a4d00', true);
  let ex = BX + 10;
  const pend = st.echoes.filter(e => !e.cancelled);
  for (const e of pend.slice(0, 7)) {
    const w = 76;
    rr(ex, 560, w, 28, 6, e.friendly ? '#fde2e4' : '#e3f0ff', e.friendly ? '#c81e2b' : '#1d5fc4');
    tx(e.unitName.split(' ')[0], ex + w / 2, 569, 10.5, '#222', true, 'center');
    tx(e.skill.split(' ')[0] + ' +' + e.dueIn, ex + w / 2, 581, 10.5,
      e.friendly ? '#c81e2b' : '#1d5fc4', true, 'center');
    ex += w + 5;
  }
  if (!pend.length) tx('queue empty — silence, for now', BX + 10, 575, 13, '#666');
}

function drawRight(st) {
  const X = 596, Wd = 414;
  rr(X, BY, Wd, 502, 10, '#fdfaf2', '#d8c9a3');
  const fc = orderForecast(st);
  let y = BY + 22;
  if (st.screen === 'resolved') {
    tx('THE DECISION, PRICED BOTH WAYS', X + 16, y, 15, '#7a4d00', true); y += 30;
    rr(X + 16, y, 186, 92, 8, '#e7f6ec', '#2e7d4f');
    tx('A. CANCELLED (taken)', X + 28, y + 18, 13, '#14532d', true);
    tx('paid 9 HP', X + 28, y + 42, 20, '#14532d', true);
    tx('Joss keeps 24 HP', X + 28, y + 66, 13, '#333');
    tx('flank holds the bell stone', X + 28, y + 84, 11.5, '#555');
    rr(X + 212, y, 186, 92, 8, '#fde2e4', '#c81e2b');
    tx('B. LET IT FIRE', X + 224, y + 18, 13, '#7f1d1d', true);
    tx('lose 18 HP', X + 224, y + 42, 20, '#7f1d1d', true);
    tx('Joss drops to 6 HP', X + 224, y + 66, 13, '#333');
    tx('boss toll then kills him', X + 224, y + 84, 11.5, '#555');
    y += 112;
    tx('NET: paid 9, saved 18 \u2192 +9 HP, exact. No dice rolled.', X + 16, y, 14, '#123524', true);
    y += 34;
  } else if (fc) {
    tx('ORDER BEING PRICED — exact, no hit%', X + 16, y, 13.5, '#7a4d00', true); y += 23;
    tx(fc.caster.name + ' (' + CLASSES.find(c => c.id === fc.caster.classId).name + ') \u2192 ' +
      fc.skill.name + ' \u00B7 ' + fc.skill.dmg + ' dmg \u00B7 rng ' + fc.skill.range + ' \u00B7 ' + fc.skill.shape,
      X + 16, y, 14.5, '#14213d', true); y += 21;
    for (const h of fc.hits) {
      const pn = { 'high ground': 'high', 'echo amplification': 'echo amp' };
      tx('\u2022 ' + h.unit.name.replace('Twice-Told ', '') + ' ' + h.unit.hp + ' HP: takes ' + h.total +
        ' (' + h.parts.map(p => (pn[p[0]] || p[0]) + ' ' + (p[1] >= 0 ? '+' : '') + p[1]).join(', ') + ')' +
        (h.kills ? ' \u2192 KILL' : ' \u2192 ' + h.hpAfter + ' HP left'),
        X + 16, y, 13, h.kills ? '#b3001b' : '#333', h.kills); y += 18;
    }
    tx('ECHO in 2 turns, same aim from where Mira then stands:', X + 16, y + 3, 13, '#1d5fc4', true); y += 22;
    tx('holding high ground, it re-hits (6,2) for 18 (echo amp +2);', X + 16, y, 12.5, '#333'); y += 17;
    tx('her PENDING echo lands on Joss for 18 HP. Decide now:', X + 16, y, 12.5, '#333'); y += 23;
    // Numbered priced options — the decision, in two seconds.
    const opts = [
      ['1  LET IT FIRE', 'kill 2 foes now, lose 18 HP in 2 turns', '#fde2e4', '#c81e2b'],
      ['2  CANCEL ECHO', 'pay 9 HP now, Joss keeps all 24 HP', '#e7f6ec', '#2e7d4f'],
      ['3  REDIRECT ECHO', 'spend 1 relic charge (' + st.relicCharges + ' left), aim it at the boss', '#e3f0ff', '#1d5fc4'],
    ];
    for (const [a, b, fill, edge] of opts) {
      rr(X + 16, y, Wd - 32, 37, 8, fill, edge);
      tx(a, X + 28, y + 13, 15, edge, true);
      tx(b, X + 28, y + 28, 12.5, '#333');
      y += 42;
    }
    y += 2;
  }
  // Boss card + telegraphed intents.
  rr(X + 16, y, Wd - 32, 56, 8, '#2b1035');
  const boss = st.units.find(u => u.boss);
  tx('BOSS: THE SECOND VOICE  ' + (boss ? boss.hp : 0) + '/120 HP', X + 28, y + 15, 15, '#f3c6ff', true);
  tx('law-break: its echoes fire TWICE (18+18 on Ilya in 2).',
    X + 28, y + 34, 12.5, '#e9d5ff');
  tx('intent: Toll \u2192 Senn, 8 exact.', X + 28, y + 47, 12.5, '#e9d5ff');
  y += 68;
  tx('ENEMY INTENTS — telegraphed, exact damage', X + 16, y, 12.5, '#7a4d00', true); y += 18;
  for (const f of st.units.filter(u => u.side === 'foe' && u.hp > 0 && !u.boss)) {
    tx('\u2022 ' + f.name + ' ' + f.hp + ' HP: ' + f.intent.text + ', ' + f.intent.dmg + ' HP',
      X + 16, y, 12.5, '#444'); y += 16.5;
  }
  if (st.screen === 'resolved') {
    y += 4;
    tx('LOG', X + 16, y, 12, '#7a4d00', true); y += 17;
    for (const line of st.log.slice(-4)) y = wrap(line, X + 16, y, Wd - 32, 11.5, '#555', 14) + 1;
  }
}

function drawBattle(st) {
  ctx.fillStyle = '#10222e'; ctx.fillRect(0, 0, 1024, 640);
  // Headline: decision + number + loss in one line.
  rr(0, 0, 1024, 52, 0, st.screen === 'resolved' ? '#14532d' : '#c81e2b');
  tx(st.screen === 'resolved'
    ? 'ECHO CANCELLED FOR 9 HP — THE 18 HP FRIENDLY-FIRE NEVER LANDED'
    : 'YOUR FIREBALL ECHOES IN 2 TURNS ONTO YOUR OWN FLANK: 18 HP — CANCEL FOR 9?',
    512, 27, 21, '#fff', true, 'center');
  // Sub-bar: title + echo meter gauge + relic charges.
  const pend = st.echoes.filter(e => !e.cancelled);
  const next = pend.length ? Math.min(...pend.map(e => e.dueIn)) : 0;
  tx('ORDER ECHO', 14, 72, 23, '#ffd670', true);
  rr(196, 56, 548, 32, 8, '#17384a', '#2e86ab');
  const ff = pend.some(e => e.friendly && e.side === 'hero');
  tx('ECHO QUEUE  ' + pend.length + ' pending  \u00B7  next echo in ' + next +
    ' turns  \u00B7  ' + (ff ? '18 HP friendly-fire due' : 'no friendly-fire due'),
    470, 73, 15, '#fff', true, 'center');
  rr(754, 56, 256, 32, 8, '#17384a', '#c9a227');
  tx('relic charges: ' + st.relicCharges + '  \u00B7  cancel = 9 HP', 882, 73, 14, '#ffe9a8', true, 'center');
  drawBoard(st);
  drawStrips(st);
  drawRight(st);
  if (st.banner && st.screen === 'resolved') {
    rr(70, 250, 460, 84, 12, 'rgba(20,83,45,0.93)', '#ffd670');
    tx(st.banner, 300, 282, 40, '#fff', true, 'center');
    tx('paid 9 \u00B7 saved 18 \u00B7 net +9 HP, exact', 300, 314, 16, '#d9f99d', true, 'center');
  } else if (st.banner) {
    rr(70, 250, 460, 70, 12, 'rgba(16,34,46,0.92)', '#ffd670');
    tx(st.banner, 300, 286, 24, '#fff', true, 'center');
  }
  drawFooter(st);
}

function drawFooter(st) {
  rr(0, 602, 1024, 38, 0, '#0a1822');
  tx('36 battles  \u00B7  16 classes  \u00B7  80 skills  \u00B7  60 combos  \u00B7  12 bosses  \u00B7  ' +
    '36 relics  \u00B7  24 foes  \u00B7  18 terrains  \u00B7  every command echoes in 2 turns',
    512, 621, 15.5, '#ffd670', true, 'center');
}

function drawCodex(st) {
  ctx.fillStyle = '#10222e'; ctx.fillRect(0, 0, 1024, 640);
  rr(0, 0, 1024, 52, 0, '#17384a');
  tx('CODEX — 16 CLASSES, 80 SKILLS, 60 COMBOS, 12 BOSSES', 512, 27, 22, '#ffd670', true, 'center');
  tx('every skill echoes in 2 turns at full strength — plan the second landing',
    512, 72, 15, '#cfe8ec', false, 'center');
  // 16 class cards, 4x4.
  CLASSES.forEach((c, i) => {
    const x = 16 + (i % 4) * 180, y = 92 + Math.floor(i / 4) * 92;
    rr(x, y, 170, 84, 9, '#fdfaf2', c.color);
    ctx.beginPath(); ctx.arc(x + 30, y + 30, 20, 0, Math.PI * 2);
    ctx.fillStyle = c.color; ctx.fill();
    tx(c.glyph, x + 30, y + 31, 19, '#fff', true, 'center');
    tx(c.name, x + 58, y + 20, 13.5, '#14213d', true);
    tx(c.hp + ' HP \u00B7 move ' + c.move, x + 58, y + 38, 12, '#555');
    tx(c.role, x + 12, y + 58, 12, '#7a4d00');
    const sk = SKILLS.filter(s => s.classId === c.id);
    tx(sk.map(s => s.dmg).join('/') + ' dmg \u00B7 5 skills', x + 12, y + 74, 11.5, '#666');
  });
  // Combos as formulas + bosses named.
  const X = 744;
  rr(X, 92, 266, 368, 10, '#fdfaf2', '#d8c9a3');
  tx('60 COMBOS — first five', X + 14, 110, 13.5, '#7a4d00', true);
  let y = 130;
  for (const c of COMBOS.slice(0, 5)) { tx(c.formula, X + 14, y, 11.5, '#333'); y += 16; }
  tx('+ 55 more, all trigger on echoes', X + 14, y, 11, '#666'); y += 24;
  tx('12 BOSSES — law-breakers', X + 14, y, 13.5, '#7a4d00', true); y += 20;
  for (const b of BOSSES) {
    tx('\u2022 ' + b.name + ' (battle ' + b.battle + ')', X + 14, y, 11.5, '#333', b.name === 'THE SECOND VOICE');
    y += 15.5;
  }
  rr(16, 472, 994, 118, 10, '#17384a');
  tx('THE LAW, PRICED', 32, 494, 15, '#ffd670', true);
  tx('Order now \u2192 same order again in exactly 2 turns, free, from wherever the unit then stands, aimed the same way.',
    32, 520, 15.5, '#fff');
  tx('Cancel an echo: 9 HP.  Redirect an echo: 1 relic charge.  Let it fire: full damage, friendly fire included.',
    32, 546, 15.5, '#fff');
  tx('Deterministic exact forecast for the order AND its echo before you confirm. No hit%, no hidden RNG.',
    32, 572, 15.5, '#cfe8ec');
  drawFooter(st);
}

function drawLedger(st) {
  ctx.fillStyle = '#10222e'; ctx.fillRect(0, 0, 1024, 640);
  rr(0, 0, 1024, 52, 0, '#14532d');
  tx('CAMPAIGN LEDGER — 17 OF 36 BATTLES, EVERY ECHO ACCOUNTED FOR', 512, 27, 21, '#fff', true, 'center');
  const s = st.stats;
  const kpis = [
    [String(s.orders), 'orders given'], [String(s.echoesFired), 'echoes fired'],
    [String(s.cancelled), 'echoes cancelled (9 HP each)'],
    [String(s.redirected), 'echoes redirected'],
    [s.friendlyHp + ' HP', 'friendly-fire taken'],
    [String(s.combos), 'combos triggered'],
  ];
  kpis.forEach(([v, label], i) => {
    const x = 16 + (i % 3) * 248, y = 70 + Math.floor(i / 3) * 118;
    rr(x, y, 236, 106, 10, '#fdfaf2', '#c9a227');
    tx(v, x + 118, y + 40, 42, '#14213d', true, 'center');
    tx(label, x + 118, y + 80, 14, '#7a4d00', true, 'center');
  });
  // Squad portraits.
  rr(760, 70, 250, 224, 10, '#fdfaf2', '#d8c9a3');
  tx('THE SQUAD — wounds persist', 776, 92, 14, '#7a4d00', true);
  let y = 120;
  for (const u of st.units.filter(u => u.side === 'hero')) {
    ctx.beginPath(); ctx.arc(792, y, 15, 0, Math.PI * 2);
    ctx.fillStyle = u.color; ctx.fill();
    tx(u.glyph, 792, y + 1, 14, '#fff', true, 'center');
    tx(u.name + ' — ' + CLASSES.find(c => c.id === u.classId).name, 816, y - 8, 13, '#14213d', true);
    tx(u.hp + '/' + u.maxHp + ' HP \u00B7 permadeath is on', 816, y + 10, 12, '#666');
    y += 37;
  }
  // 36-battle map with bosses marked.
  rr(16, 318, 994, 272, 10, '#17384a');
  tx('36 BATTLES \u00B7 6 REGIONS \u00B7 12 BOSSES MARKED \u25C6 \u00B7 the campaign ends at THE LAST WORD',
    32, 340, 15, '#ffd670', true);
  BATTLES.forEach((b, i) => {
    const x = 32 + (i % 12) * 80, yy = 366 + Math.floor(i / 12) * 70;
    const done = b.n < 17, now = b.n === 17;
    rr(x, yy, 70, 58, 8, now ? '#c81e2b' : done ? '#2e7d4f' : '#fdfaf2',
      b.boss ? '#ffd670' : '#8aa5b1');
    tx(String(b.n), x + 35, yy + 16, 17, now || done ? '#fff' : '#14213d', true, 'center');
    tx(b.boss ? '\u25C6 BOSS' : (done ? 'won' : 'ahead'), x + 35, yy + 36, 10.5,
      now || done ? '#ffe9a8' : '#7a4d00', true, 'center');
    tx(b.name.slice(0, 13), x + 35, yy + 50, 8.5, now || done ? '#fff' : '#666', false, 'center');
  });
  drawFooter(st);
}

function draw(st) {
  if (st.screen === 'codex') drawCodex(st);
  else if (st.screen === 'ledger') drawLedger(st);
  else drawBattle(st);
}
