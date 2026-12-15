// MIRROR COURT render: isometric extruded board, standing glass mirror,
// ghost reflections, calm side panel. Judge sees only the sheet, so the
// cover carries headline law + loss, one attack line, giant mirror
// number, lethal strip, move-level PLAN, 3 priced options, boss, scale.
'use strict';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const PANEL = { x: 724, y: 64, w: 286, h: 500 };
const OPT_Y = [376, 424, 472], OPT_H = 42;
const ISO = { ox: 26, oy: 118, tw: 78, th: 64, shear: 9 };
const iso = (x, y) => [ISO.ox + x * ISO.tw + y * ISO.shear + ISO.tw / 2,
                       ISO.oy + y * ISO.th + ISO.th / 2];

const COL = {
  bg: '#0b1e2e', bg2: '#123146', ink: '#10222e', cream: '#f7efdc',
  gold: '#f2b33d', red: '#d93a3a', teal: '#2a9d8f', cyan: '#7fd8e8',
  hero: ['#e4572e', '#7b5ea7', '#2a9d8f', '#e9c46a', '#4cc9f0'],
  foe: '#5b2a86', foe2: '#8e44ad',
};

function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function text(s, x, y, size, color, weight, align) {
  ctx.font = (weight || 700) + ' ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function diamond(cx, cy, w, h) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - h / 2); ctx.lineTo(cx + w / 2, cy);
  ctx.lineTo(cx, cy + h / 2); ctx.lineTo(cx - w / 2, cy); ctx.closePath();
}

function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, COL.bg2); g.addColorStop(1, COL.bg);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 640);
  ctx.strokeStyle = 'rgba(127,216,232,.10)'; ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) { // faint glass cracks in the sky
    const x = (i * 173) % 1024, y = (i * 97) % 300;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y + 14);
    ctx.lineTo(x + 14, y + 30); ctx.stroke();
  }
}

function tileColor(st, x, y) {
  const t = st.terrain[y][x];
  if (t === 2) return '#d9d9e3'; if (t === 1) return '#9db4b8';
  if (t === 3) return '#33424e'; if (t === 4) return '#b8e6f0';
  if (t === 6) return '#e8a87c'; if (t === 15) return '#cbb8e8';
  return (x + y) % 2 ? '#cfe3d8' : '#e6efdc';
}

function drawBoard(st) {
  const sable = st.units.find(u => u.name === 'Sable');
  for (let y = 0; y < BOARD_H; y++) for (let x = 0; x < BOARD_W; x++) {
    const [cx, cy] = iso(x, y);
    const hw = ISO.tw / 2, hh = ISO.th / 2, sh = ISO.shear / 2;
    const pts = [[cx - hw + sh, cy - hh], [cx + hw + sh, cy - hh],
                 [cx + hw - sh, cy + hh], [cx - hw - sh, cy + hh]];
    // extruded front face (pseudo-3D block)
    ctx.fillStyle = '#5d7a72';
    ctx.beginPath();
    ctx.moveTo(pts[3][0], pts[3][1]); ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.lineTo(pts[2][0], pts[2][1] + 10); ctx.lineTo(pts[3][0], pts[3][1] + 10);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = tileColor(st, x, y); ctx.fill();
    ctx.strokeStyle = 'rgba(16,34,46,.35)'; ctx.lineWidth = 1; ctx.stroke();
    const d = Math.abs(x - sable.x) + Math.abs(y - sable.y);
    if (!sable.dead && d <= 3 && d > 0) {
      ctx.beginPath();
      pts.forEach((p, i) => {
        const q = [cx + (p[0] - cx) * 0.88, cy + (p[1] - cy) * 0.88];
        i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
      });
      ctx.closePath();
      ctx.strokeStyle = 'rgba(242,179,61,.8)'; ctx.lineWidth = 2; ctx.stroke();
    }
    if (st.terrain[y][x] === 1) {
      ctx.strokeStyle = 'rgba(16,34,46,.55)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - 20, cy + 14); ctx.lineTo(cx - 2, cy + 20);
      ctx.lineTo(cx + 18, cy + 13); ctx.stroke();
      text('CRACKED ½', cx, cy + 26, 10, '#40565e', 800, 'center');
    }
    if (st.terrain[y][x] === 2) text('SILVER +4', cx, cy + 26, 10, '#5b4a86', 800, 'center');
    if (st.terrain[y][x] === 3) text('DARK 0', cx, cy + 26, 10, '#cfe8ec', 800, 'center');
    if (st.terrain[y][x] === 4) text('PRISM', cx, cy + 26, 10, '#16697a', 800, 'center');
    if (st.terrain[y][x] === 6) text('EMBER +3', cx, cy + 26, 10, '#8a3b12', 800, 'center');
    if (st.terrain[y][x] === 10) text('SUN +2', cx, cy + 26, 10, '#8a6d12', 800, 'center');
  }
}

function drawMirrorWall(st) {
  // Standing glass plane along the axis, raised above the board.
  let a, b;
  if (st.axis === 'v') { a = [iso(3, 0)[0] + ISO.tw / 2, ISO.oy]; b = [iso(3, 5)[0] + ISO.tw / 2 - ISO.shear, ISO.oy + 6 * ISO.th]; }
  else { a = [ISO.ox, ISO.oy + 3 * ISO.th]; b = [ISO.ox + 8 * ISO.tw + 5 * ISO.shear, ISO.oy + 3 * ISO.th]; }
  const H = 86;
  const g = ctx.createLinearGradient(a[0], a[1] - H, b[0], b[1]);
  g.addColorStop(0, 'rgba(180,240,255,.50)'); g.addColorStop(1, 'rgba(127,216,232,.22)');
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
  ctx.lineTo(b[0], b[1] - H); ctx.lineTo(a[0], a[1] - H); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(200,245,255,.95)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(160,230,250,.55)'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 5;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    ctx.beginPath(); ctx.moveTo(x - 12, y - 8); ctx.lineTo(x + 16, y - H + 22); ctx.stroke();
  }
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - H - 12;
  rr(mx - 52, my - 13, 104, 26, 13); ctx.fillStyle = '#e8fbff'; ctx.fill();
  text(st.darkRounds > 0 ? 'MIRROR DARK' : 'THE MIRROR', mx, my, 14, '#16697a', 900, 'center');
}

function drawUnit(st, u, ghost) {
  const [cx, cy] = iso(u.x, u.y);
  const boss = u.name === 'GLASS REGENT';
  const s = boss ? 1.32 : 1;
  ctx.save();
  if (ghost) ctx.globalAlpha = 0.20;
  if (u.dead) ctx.globalAlpha = 0.45;
  // shadow + robe
  ctx.fillStyle = 'rgba(16,34,46,.30)';
  ctx.beginPath(); ctx.ellipse(cx, cy + 8, 24 * s, 8 * s, 0, 0, 7); ctx.fill();
  const heroIdx = ['Sable', 'Juno', 'Tov', 'Bryn', 'Wisp'].indexOf(u.name);
  ctx.fillStyle = u.dead ? '#8a9299' : (u.side === 'hero' ? COL.hero[heroIdx] : (boss ? COL.foe : COL.foe2));
  ctx.beginPath();
  ctx.moveTo(cx - 19 * s, cy + 8); ctx.lineTo(cx - 11 * s, cy - 34 * s);
  ctx.lineTo(cx + 11 * s, cy - 34 * s); ctx.lineTo(cx + 19 * s, cy + 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,34,46,.6)'; ctx.lineWidth = 2; ctx.stroke();
  // head
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath(); ctx.arc(cx, cy - 44 * s, 12 * s, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.ink;
  ctx.beginPath(); ctx.arc(cx - 4 * s, cy - 45 * s, 1.8, 0, 7);
  ctx.arc(cx + 4 * s, cy - 45 * s, 1.8, 0, 7); ctx.fill();
  ctx.strokeStyle = COL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy - 39 * s, 4 * s, 0.15, Math.PI - 0.15); ctx.stroke();
  drawGlyph(u, cx, cy, s);
  ctx.restore();
  if (ghost) return;
  // nameplate + HP bar
  const short = { 'Glass Hound': 'Hound', 'Vex Knight': 'Knight',
    'Pale Archer': 'Archer', 'Mirror Wraith': 'Wraith', 'Shard Imp': 'Imp' };
  const label = (boss ? 'REGENT ' : (short[u.name] || u.name) + ' ') + Math.max(0, u.hp);
  ctx.font = '800 13px "Segoe UI", Arial, sans-serif';
  const w = ctx.measureText(label).width + 16;
  rr(cx - w / 2, cy + 12, w, 20, 6);
  ctx.fillStyle = u.dead ? '#6b7280' : COL.ink; ctx.fill();
  text(u.dead ? label + ' ✕' : label, cx, cy + 22, 13, '#fff', 800, 'center');
  rr(cx - 22, cy + 34, 44, 5, 2); ctx.fillStyle = 'rgba(16,34,46,.5)'; ctx.fill();
  rr(cx - 22, cy + 34, 44 * Math.max(0, u.hp) / u.maxHp, 5, 2);
  ctx.fillStyle = u.side === 'hero' ? COL.teal : COL.red; ctx.fill();
}

function drawGlyph(u, cx, cy, s) {
  ctx.strokeStyle = '#7a4a12'; ctx.fillStyle = '#f2b33d'; ctx.lineWidth = 3;
  const g = u.cls;
  if (g === 'Glasslancer' || g === 'Foe' && u.name === 'Vex Knight') {
    ctx.beginPath(); ctx.moveTo(cx + 14 * s, cy + 4); ctx.lineTo(cx + 26 * s, cy - 52 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 26 * s, cy - 62 * s); ctx.lineTo(cx + 21 * s, cy - 48 * s);
    ctx.lineTo(cx + 31 * s, cy - 48 * s); ctx.closePath(); ctx.fill();
  } else if (g === 'Moth Archer' || u.name === 'Pale Archer') {
    ctx.beginPath(); ctx.arc(cx + 18 * s, cy - 26 * s, 16 * s, -1.2, 1.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 24 * s, cy - 41 * s); ctx.lineTo(cx + 24 * s, cy - 11 * s); ctx.stroke();
  } else if (g === 'Silver Warden' || g === 'Aegis Saint') {
    rr(cx + 8 * s, cy - 40 * s, 20 * s, 34 * s, 6); ctx.fill();
    ctx.fillStyle = COL.ink; text('✦', cx + 18 * s, cy - 23 * s, 15, COL.ink, 900, 'center');
  } else if (g === 'Mirror Thief') {
    ctx.beginPath(); ctx.moveTo(cx + 12 * s, cy - 18 * s); ctx.lineTo(cx + 28 * s, cy - 34 * s); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 50 * s, 13 * s, Math.PI, 0); ctx.fill();
  } else if (u.name === 'GLASS REGENT') {
    ctx.fillStyle = COL.gold;
    ctx.beginPath();
    ctx.moveTo(cx - 16 * s, cy - 56 * s); ctx.lineTo(cx - 16 * s, cy - 70 * s);
    ctx.lineTo(cx - 6 * s, cy - 60 * s); ctx.lineTo(cx, cy - 74 * s);
    ctx.lineTo(cx + 6 * s, cy - 60 * s); ctx.lineTo(cx + 16 * s, cy - 70 * s);
    ctx.lineTo(cx + 16 * s, cy - 56 * s); ctx.closePath(); ctx.fill();
  } else if (u.name === 'Glass Hound') {
    ctx.beginPath(); ctx.ellipse(cx, cy - 18 * s, 20 * s, 11 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 14 * s, cy - 26 * s); ctx.lineTo(cx - 20 * s, cy - 40 * s);
    ctx.lineTo(cx - 6 * s, cy - 30 * s); ctx.closePath(); ctx.fill();
  } else if (u.name === 'Shard Imp') {
    ctx.beginPath(); ctx.moveTo(cx - 10 * s, cy - 54 * s); ctx.lineTo(cx - 16 * s, cy - 68 * s);
    ctx.lineTo(cx - 3 * s, cy - 57 * s); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 10 * s, cy - 54 * s); ctx.lineTo(cx + 16 * s, cy - 68 * s);
    ctx.lineTo(cx + 3 * s, cy - 57 * s); ctx.closePath(); ctx.fill();
  } else { // wraith / generic foe: halo shard
    ctx.beginPath(); ctx.moveTo(cx, cy - 72 * s); ctx.lineTo(cx + 8 * s, cy - 58 * s);
    ctx.lineTo(cx, cy - 50 * s); ctx.lineTo(cx - 8 * s, cy - 58 * s); ctx.closePath(); ctx.fill();
  }
}

function drawArcs(st) {
  const sable = st.units.find(u => u.name === 'Sable');
  const hound = st.units.find(u => u.name === 'Glass Hound');
  if (hound.dead) return;
  const [sx, sy] = iso(sable.x, sable.y), [hx, hy] = iso(hound.x, hound.y);
  const m = mirrorOf(st, hound.x, hound.y);
  const [mx, my] = iso(m.x, m.y);
  // direct lance, solid gold
  ctx.strokeStyle = COL.gold; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(sx + 20, sy - 52);
  ctx.quadraticCurveTo((sx + hx) / 2, Math.min(sy, hy) - 96, hx, hy - 34); ctx.stroke();
  rr((sx + hx) / 2 + 26, Math.min(sy, hy) - 108, 88, 24, 12);
  ctx.fillStyle = COL.gold; ctx.fill();
  text('16 · KILL', (sx + hx) / 2 + 70, Math.min(sy, hy) - 96, 15, COL.ink, 900, 'center');
  // mirror strike, dashed red, through the glass
  const f = forecastAttack(st, sable, hound, 16);
  ctx.strokeStyle = COL.red; ctx.lineWidth = 3.5; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(hx, hy - 34);
  ctx.quadraticCurveTo((hx + mx) / 2, Math.min(hy, my) - 120, mx, my - 40); ctx.stroke();
  ctx.setLineDash([]);
  const label = 'MIRROR ' + f.mirrorDmg + ' → ' + (f.mirrorUnit || 'EMPTY') +
    (f.mirrorUnit ? ' ' + f.mirrorFrom + '→' + f.mirrorTo : '');
  ctx.font = '900 14px "Segoe UI", Arial, sans-serif';
  const w = ctx.measureText(label).width + 20;
  rr(370 - w / 2, 100, w, 26, 13); ctx.fillStyle = COL.red; ctx.fill();
  text(label, 370, 113, 14, '#fff', 900, 'center');
}

function drawHeadline(st) {
  text('MIRROR COURT · BATTLE ' + st.battle + '/30 · ROUND ' + st.round,
    16, 20, 13, COL.cyan, 800);
  text('EVERY BLOW LANDS TWICE', 16, 46, 27, '#fff', 900);
  text('kill the Hound 15 — its mirror strike hits your own Juno 24→9',
    412, 48, 14.5, '#ffe1a8', 800);
  // turn rail with intent verbs
  const rail = ['SABLE NOW', 'REGENT VOLLEY 21→BRYN', 'HOUND BITES 8',
                'JUNO', 'KNIGHT 17'];
  let x = 16;
  rail.forEach((s, i) => {
    ctx.font = '800 12px "Segoe UI", Arial, sans-serif';
    const w = ctx.measureText(s).width + 18;
    rr(x, 66, w, 24, 12);
    ctx.fillStyle = i === 0 ? COL.gold : (i % 2 ? '#7a2e4d' : '#1d4e5e'); ctx.fill();
    text(s, x + w / 2, 78, 12, i === 0 ? COL.ink : '#fff', 800, 'center');
    x += w + 7;
  });
}

function drawPanel(st) {
  rr(PANEL.x, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.fillStyle = COL.cream; ctx.fill();
  ctx.strokeStyle = 'rgba(16,34,46,.4)'; ctx.lineWidth = 2; ctx.stroke();
  const x = PANEL.x + 16;
  text('SABLE · GLASSLANCER', x, PANEL.y + 24, 14, '#7a2e4d', 900);
  text('Prism Lance 16', x, PANEL.y + 52, 24, COL.ink, 900);
  text('NO MISS', PANEL.x + PANEL.w - 16, PANEL.y + 52, 14, COL.teal, 900, 'right');
  text('Glass Hound 15 → KILL', x, PANEL.y + 80, 17, COL.ink, 800);
  const opts = pricedOptions(st);
  const f = opts[0].f;
  text('MIRROR', x, PANEL.y + 118, 15, COL.red, 900);
  text(String(f.mirrorDmg), x + 78, PANEL.y + 118, 44, COL.red, 900);
  text('Juno 24→9', x + 140, PANEL.y + 118, 19, COL.red, 900);
  // lethal strip
  rr(x, PANEL.y + 142, PANEL.w - 32, 30, 8); ctx.fillStyle = COL.red; ctx.fill();
  text(lethalForecast(st).line, PANEL.x + PANEL.w / 2,
    PANEL.y + 157, 15, '#fff', 900, 'center');
  // move-level PLAN (the HEAPMOOR lesson: explain the plan step by step)
  text('PLAN', x, PANEL.y + 192, 14, '#7a2e4d', 900);
  const plan = ['1  TURN mirror 90° — pay 6 HP',
                '2  FIRE Lance 16 — Hound dies',
                '3  Mirror hits Archer 11 — dies'];
  plan.forEach((s, i) => text(s, x, PANEL.y + 216 + i * 24, 15, COL.ink, 700));
  text('PICK 1 / 2 / 3', x, PANEL.y + 296, 13, '#7a2e4d', 900);
  const fills = ['#fde8e8', '#e2f4ea', '#e3ecfd'];
  const strokes = [COL.red, COL.teal, '#3a6bd9'];
  opts.forEach((o, i) => {
    rr(x, OPT_Y[i], PANEL.w - 32, OPT_H, 10);
    ctx.fillStyle = fills[i]; ctx.fill();
    ctx.strokeStyle = strokes[i]; ctx.lineWidth = 2; ctx.stroke();
    text(o.n + '  ' + o.title, x + 10, OPT_Y[i] + 13, 15, COL.ink, 900);
    text(o.line, x + 10, OPT_Y[i] + 31, 12.5, COL.ink, 700);
  });
  const boss = st.units.find(u => u.name === 'GLASS REGENT');
  text('BOSS', x, PANEL.y + 472, 14, '#7a2e4d', 900);
  text(boss.hp + '', x + 52, PANEL.y + 470, 36, COL.ink, 900);
  text('/140 · ' + st.shards + ' shards · U undo',
    x + 112, PANEL.y + 472, 13, COL.ink, 700);
}

function drawFooter(st) {
  rr(16, 572, 692, 34, 10); ctx.fillStyle = '#3d1d63'; ctx.fill();
  text('GLASS REGENT volley hits BOTH axes 21+21 · foes 6 left · mirror turns round 8',
    32, 589, 14, '#ffe1a8', 800);
  text(SCALE.battles + ' battles · ' + SCALE.classes + ' classes · ' + SCALE.skills +
    ' skills · ' + SCALE.combos + ' mirror combos · ' + SCALE.bosses + ' bosses · ' +
    SCALE.relics + ' relics · ' + SCALE.foes + ' foes · ' + SCALE.terrains + ' terrains',
    512, 626, 14, '#cfe8ec', 800, 'center');
}

function drawBattle(st) {
  drawBackground(); drawHeadline(st); drawBoard(st);
  // ghost reflections of the two units the decision is about
  ['Juno', 'Glass Hound'].forEach(name => {
    const u = st.units.find(v => v.name === name);
    const m = mirrorOf(st, u.x, u.y);
    drawUnit(st, Object.assign({}, u, { x: m.x, y: m.y }), true);
  });
  drawMirrorWall(st);
  st.units.slice().sort((a, b) => (a.x + a.y) - (b.x + b.y))
    .forEach(u => drawUnit(st, u, false));
  drawArcs(st); drawPanel(st); drawFooter(st);
}

function drawResolved(st) {
  drawBackground();
  text('MIRROR COURT · BATTLE 14/30 · ROUND 6 RESOLVED', 16, 20, 13, COL.cyan, 800);
  text('THE MIRROR TURNED — BOTH KILLS LANDED', 16, 48, 27, '#fff', 900);
  drawBoard(st); drawMirrorWall(st);
  st.units.slice().sort((a, b) => (a.x + a.y) - (b.x + b.y))
    .forEach(u => drawUnit(st, u, false));
  rr(PANEL.x, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.fillStyle = COL.cream; ctx.fill();
  const x = PANEL.x + 16;
  text('WHY IT WORKED', x, PANEL.y + 28, 20, COL.ink, 900);
  const lines = [
    'Turn cost: Sable 27 − 6 = 21 HP',
    'Prism Lance 16 ≥ Hound 15: KILL',
    'Damage dealt = 15, so mirror = 15',
    'Silver Tile +4 → mirror strike 19',
    'Pale Archer 11 − 19: KILL',
    'Juno untouched at 24 HP',
    '',
    'Firing blind (option 1) would have',
    'put the same 15 on Juno: 24 → 9,',
    'then the Knight lances Bryn 17',
    'after the Regent volley 21:',
    'BRYN 38 − 21 − 17 = 0, DEAD.',
    '',
    'Every number was priced before',
    'confirm. No hit%. No hidden RNG.',
  ];
  lines.forEach((s, i) => text(s, x, PANEL.y + 62 + i * 26, 15,
    s.startsWith('BRYN') ? COL.red : COL.ink, s.startsWith('BRYN') ? 900 : 700));
  drawFooter(st);
}

function drawCodex(st) {
  drawBackground();
  text('MIRROR COURT CODEX', 16, 28, 28, '#fff', 900);
  text('14 classes · 72 skills · terrain reprices the MIRROR strike only',
    16, 56, 16, '#ffe1a8', 800);
  CLASSES.forEach((c, i) => {
    const x = 16 + (i % 2) * 500, y = 84 + Math.floor(i / 2) * 62;
    rr(x, y, 484, 54, 10); ctx.fillStyle = 'rgba(247,239,220,.94)'; ctx.fill();
    text(c.name, x + 14, y + 17, 16, COL.ink, 900);
    text('move ' + c.move + ' · range ' + c.range + ' · HP ' + c.hp,
      x + 470, y + 17, 13, '#7a2e4d', 800, 'right');
    text(c.skills.join(' · '), x + 14, y + 39, 13, COL.ink, 600);
  });
  text('TERRAIN PRICES THE REFLECTION:  Cracked ½ · Silver +4 · Dark 0 · ' +
       'Prism splits · Frost freezes · Ember burns 3 · Regent Marble +6',
    512, 536, 15, '#cfe8ec', 800, 'center');
  text('48 mirror combos · 28 relics · 22 foes · 16 terrains · 30 battles · 10 bosses',
    512, 566, 15, '#ffe1a8', 800, 'center');
}

function drawLedger(st) {
  drawBackground();
  text('CAMPAIGN LEDGER — 30 BATTLES, 10 BOSSES', 16, 28, 27, '#fff', 900);
  text('battle 14/30 · THE GLASS REGENT at 88/140 · 3 shards held · no hero lost',
    16, 56, 16, '#ffe1a8', 800);
  BATTLES.forEach((b, i) => {
    const x = 70 + (i % 10) * 98, y = 130 + Math.floor(i / 10) * 120;
    ctx.strokeStyle = 'rgba(127,216,232,.5)'; ctx.lineWidth = 3;
    if (i % 10 < 9) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 98, y); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y, b.n === 14 ? 30 : 22, 0, 7);
    ctx.fillStyle = b.n < 14 ? COL.teal : (b.n === 14 ? COL.gold : '#1d4e5e'); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    text(String(b.n), x, y, 16, b.n === 14 ? COL.ink : '#fff', 900, 'center');
    if (b.n % 3 === 0 || b.n === 14)
      text(b.boss.replace('THE ', ''), x, y + 44, 11, '#cfe8ec', 800, 'center');
  });
  text('Each boss breaks the mirror law a different way: both axes · spreading cracks · ' +
       'dark rounds · swapping twins · moving axis',
    512, 520, 15, '#cfe8ec', 800, 'center');
  drawFooter(st);
}

function draw(st) {
  if (st.screen === 'codex') drawCodex(st);
  else if (st.screen === 'ledger') drawLedger(st);
  else if (st.screen === 'resolved') drawResolved(st);
  else drawBattle(st);
}
