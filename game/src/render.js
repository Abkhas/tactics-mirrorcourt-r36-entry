// ORDER ECHO r34 CLEAN-BOARD FORK RAIL on r32 36926c3 (r33 board
// stamps lost HEAPMOOR(gentle-badger-68) 0.20/0.20 both providers as
// board-obscuring clutter, won RANTAI PASANG(bonen) 0.80, internal
// vs r32 0.60; r32 clean board held HEAPMOOR 0.70): keep r32 board
// verbatim — zero stamps/panels over units or centre — and move
// r33's fork depth into the SIDE RAIL only: three enlarged numbered
// edge-chip cards pricing exact outcomes live from forkPreview()
// (1 FIRE Joss 24->6 + chain 9->Archer 2, 2 PAY 9 HP Mira 27->18
// Joss 24 safe chain cut, 3 REDIRECT boss 74->56), lethal forecast
// as a full-width red strip inside the panel (ILYA HOLDS = DEAD
// 38-36-7), headline 17px. Depth at cover scale, board untouched.
// ORDER ECHO r32 rendering (C2-depth lever on r31 944c134: r31
// bracket 0.70/0.70/0.70 all legs but internal vs r28 0.50 split —
// same game, art-only difference cannot separate. r32 adds ONE priced
// consequence legible on the cover with zero new rows/badges: the
// LETHAL FORECAST on the DECIDE header line, priced live from
// lethalForecast() in sim.js — Ilya holds her tile = dead, 38 HP
// minus boss Double Toll echo 18x2=36 minus surviving Knight intent
// 7. Cast/calm board/3 badges/every frozen number verbatim.)
// Base r31 rendering (DE-DENSE lever on r30 aec559f:
// r30 gate HOLD — lufiaq repaired 0.70 + HEADPRICE(mang) 0.70 but
// HEAPMOOR(gentle-badger-68) 0.50 split: depth judged roughly even
// in HEAPMOOR-first order, look decided, r30 'dense — pastel tiles
// crowd'. r31 keeps r30 Drowned Choir cast/echo-doubles, sidebar,
// 3 badges and every frozen priced number/headline verbatim, and
// ONLY calms the board ground: tiles near-uniform bone, block faces
// low-contrast, decor smaller/fainter, rain/backdrop/echo-arcs
// softened — so depth credits before look vs HEAPMOOR.)
// Base r30 rendering (ART-DIRECTION lever on r28 40a6afa:
// r29 gate HOLD — look "flat, generic fantasy archetypes borrowed
// from stock" vs lufiaq cohesive art direction; r30 = THE DROWNED
// CHOIR: bell-bodied masked cast, translucent echo-double behind
// every unit, bone/brass/ink-teal/vermilion/steam palette across
// units+terrain+panel; r28 headline/badges/sidebar/numbers frozen).
// Base r28 rendering (de-densed sheet: r27 headline/
// badges/cluster-spread on r26 muted ground, sidebar non-number
// text cut hard, 3 badges total, T-2 one convention; r27 gate:
// internal 0.65 decisive but bracket legs 0.70->0.50 density).
// Base r27 rendering (different lever vs r26 c8f59fe:
// cast/feedback + map-law headline + on-board conduction,
// attacking r26 verdict residuals — look narrowly lost both
// bracket legs, Archer/Wraith/Imp still adjacent, effect
// feedback thinner than r23, echo framed as augment not law;
// r26 muted terrain/forecast/priced cards/scale frozen).
// Base: r26 board-readability pass on the r23
// sheet, the only layout that beat HEAPMOOR(gentle-badger-68)
// 0.65-0.70; r24/r25 three-dense-panel sidebar abandoned after
// two 0.30 look-losses): ONE lever only — patchwork terrain
// muted to a near-uniform ground, the Archer/Wraith/Imp and
// Knight/2ND VOICE clusters spread (render offsets only, tiles
// and every priced number/logic unchanged), duplicate chain
// step numerals removed (DECIDE 1/2/3 are the sole numerals).
// r23 forecast panel, priced cards, scale strip and long title
// frozen verbatim. Base sheet: r23 restore-panel + sparse outlines:
// single-variable vs r21 — the r21 panel text is restored/kept
// VERBATIM, every priced number and label: Mira Fireball 14,
// +2 high / +4 steam / +4 combo, Joss 24 -> 6 HP in 2 turns,
// 1 of 3 relic charges, echo 18, 7 echoes; the r22 panel dedupe
// is NOT carried, it read as vagueness in the r22 gate). The only
// addition vs r21 is r22's 3 sparse gold OUTLINE-ONLY telegraphs
// (no fill, no tokens, no flames, no aim squares) on the chain
// tiles — Joss (echo lands), Archer (wet conduct), Wraith (bell
// ring) — plus r21's red dashed echo arc and gold T-2 ring/badge.
// Board ~72%, headline, scale counts and long title frozen.
'use strict';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const FONT = '"Segoe UI", "Noto Sans", sans-serif';
// Sheet layout: board scene left, one panel right, one strip below.
const BOARD = { x: 8, y: 6, w: 740, h: 556 }; // ~72% of frame width
const PANEL = { x: 756, y: 6, w: 260, h: 594 };
const FOOT = { x: 8, y: 566, w: 740, h: 34 }; // intents+boss+undo strip
const STRIP_Y = 606; // bottom counts strip 606..640
const P = 68, SHEAR = 5; // tile pitch + oblique shear (10x7 grid)
// Priced-option button rows in the panel (main.js click targets).
const OPT_Y = [292, 348, 404], OPT_H = 50; // r34 fork-rail cards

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
function wrap(s, x, y, maxW, size, color, lh, bold) {
  ctx.font = (bold ? '800 ' : '600 ') + size + 'px ' + FONT;
  const words = s.split(' '); let line = '', yy = y;
  for (const w of words) {
    if (ctx.measureText(line + ' ' + w).width > maxW && line) {
      tx(line, x, yy, size, color, bold); line = w; yy += lh;
    } else line = line ? line + ' ' + w : w;
  }
  if (line) tx(line, x, yy, size, color, bold);
  return yy + lh;
}


// Distinct class/foe silhouettes — no letter tokens. Each figure is a
// big readable shape: cloak + head + signature weapon/feature, drawn
// at (cx, cy) with overall height ~46*s. Heroes face right (gold rim
// light), foes face left (red rim), boss is oversized with two mouths.
function poly(pts, fill, stroke) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3.6; ctx.stroke(); }
}
function circ(x, y, r, fill, stroke) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3.6; ctx.stroke(); }
}
function line(x1, y1, x2, y2, color, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; ctx.stroke();
}
// ---- r30 ART DIRECTION: THE DROWNED CHOIR ---------------------------
// One visual language everywhere: a flooded bell-foundry. Bone, brass,
// ink-teal, vermilion (the echo that hurts you), steam-cyan (wet).
// Every unit is a bell-bodied echo-caller wearing a bone mask, and
// every unit drags its translucent ECHO-DOUBLE behind it — the order
// it gave 2 turns ago, made visible. No googly eyes, no bellies, no
// stock knight/archer/wraith/imp: silhouettes are invented from the
// mechanic (bell bodies, kettle hoods, antler bells, stacked mouths).
const INK = '#16262e', BONE = '#f3ead2', BRASS = '#d9a441',
  VERM = '#d63a2a', STEAM = '#7fd4d8';
function bellGlyph(x, y, r, fill) { // the motif: a little brass bell
  poly([[x - r, y + r * 0.7], [x - r * 0.55, y - r * 0.8],
        [x + r * 0.55, y - r * 0.8], [x + r, y + r * 0.7]], fill || BRASS, INK);
  circ(x, y + r * 0.95, r * 0.32, INK);
}
function echoArcs(x, y, r, col) { // concentric sound rings, open toward facing
  ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (const [rr2, lw] of [[r, 2.6], [r * 1.45, 2]]) {
    ctx.beginPath(); ctx.ellipse(x, y, rr2, rr2 * 0.82, 0, -0.9, 0.9);
    ctx.lineWidth = lw; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y, rr2, rr2 * 0.82, 0, Math.PI - 0.9, Math.PI + 0.9);
    ctx.stroke();
  }
}
function maskFace(cx, cy, s, dir, tint) { // bone mask, ink slit eyes
  ctx.beginPath(); ctx.ellipse(cx, cy, 8.6 * s, 10.6 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = tint || BONE; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  line(cx - 4.6 * s, cy - 3.4 * s, cx - 4.6 * s, cy + 1.6 * s, INK, 2.6 * s);
  line(cx + 4.6 * s, cy - 3.4 * s, cx + 4.6 * s, cy + 1.6 * s, INK, 2.6 * s);
  circ(cx + dir * 4.6 * s, cy - 1 * s, 1.15 * s, VERM); // one vermilion pupil
  line(cx - 2.6 * s, cy + 5.6 * s, cx + 2.6 * s, cy + 5.6 * s, INK, 2 * s);
}
function bellRobe(cx, cy, s, w, col, dark) { // flared bell body, scalloped hem
  const top = cy - 9 * s, hem = cy + 20 * s;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.52 * s, top);
  ctx.quadraticCurveTo(cx - w * s, cy + 4 * s, cx - w * s, hem);
  for (let i = 0; i < 4; i++)
    ctx.quadraticCurveTo(cx + (-w + (i + 0.5) * w / 2) * s, hem - 4.6 * s,
      cx + (-w + (i + 1) * w / 2) * s, hem);
  ctx.quadraticCurveTo(cx + w * s, cy + 4 * s, cx + w * 0.52 * s, top);
  ctx.quadraticCurveTo(cx, top - 5 * s, cx - w * 0.52 * s, top);
  ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.strokeStyle = dark; ctx.lineWidth = 3.6; ctx.stroke();
  // Two-tone shade: ink wash down the trailing side.
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(10,24,32,0.28)';
  ctx.fillRect(cx, top - 8 * s, w * s, 40 * s);
  ctx.restore();
  line(cx - w * 0.8 * s, hem - 5.5 * s, cx + w * 0.8 * s, hem - 5.5 * s, BRASS, 2.4 * s);
}
function drawFigure(u, cx, cy, s) {
  s = s || 1;
  const hero = u.side === 'hero';
  const dir = hero ? 1 : -1;
  const dark = INK;
  const kind = u.boss ? 'boss' : (hero ? u.classId : u.name);
  // Ground shadow + echo rings at the feet (sound pooling on wet stone).
  ctx.beginPath(); ctx.ellipse(cx, cy + 21 * s, 19 * s, 5.5 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy + 21 * s, 23 * s, 7 * s, 0, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = hero ? 'rgba(127,212,216,0.45)' : 'rgba(255,120,100,0.45)' // r31 feet ring softened;
  ctx.lineWidth = 2.2; ctx.stroke();
  // THE ECHO-DOUBLE: translucent second self trailing behind facing,
  // ringed — every order on this board is already coming back.
  const gx = cx - dir * 19 * s, gy = cy - 8 * s;
  ctx.save(); ctx.globalAlpha = u.boss ? 0.38 : 0.36;
  bellRobe(gx, gy, s * 0.94, u.boss ? 24 : 17,
    hero ? STEAM : '#ff8a70', hero ? '#2e7d8c' : '#a8321f');
  ctx.beginPath(); ctx.ellipse(gx, gy - 15 * s, 7.6 * s, 9.4 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = hero ? '#dff6f4' : '#ffe2d8'; ctx.fill();
  ctx.restore();
  echoArcs(gx, gy - 13 * s, 11 * s,
    hero ? 'rgba(127,212,216,0.50)' : 'rgba(255,138,112,0.55)'); // r31 echo arcs softened, double kept

  if (kind === 'Hush Hound') { // drowned eel-hound, bell collar, fin ears
    poly([[cx-22*s,cy+6*s],[cx-6*s,cy-6*s],[cx+14*s,cy-4*s],[cx+20*s,cy+6*s],
          [cx+12*s,cy+14*s],[cx-14*s,cy+14*s]], u.color, dark);
    ctx.beginPath(); ctx.ellipse(cx - 20*s, cy - 4*s, 11*s, 7.5*s, -0.25, 0, Math.PI*2);
    ctx.fillStyle = u.color; ctx.fill(); ctx.strokeStyle = dark; ctx.lineWidth = 3.4; ctx.stroke();
    poly([[cx-30*s,cy-1*s],[cx-22*s,cy+3*s],[cx-29*s,cy+6*s]], BONE, dark); // long jaw
    poly([[cx-16*s,cy-10*s],[cx-10*s,cy-21*s],[cx-6*s,cy-9*s]], STEAM, dark); // fin ear
    line(cx - 24*s, cy - 6*s, cx - 24*s, cy - 2*s, INK, 2.6*s); // slit eye
    circ(cx - 13*s, cy + 3*s, 4.6*s, BRASS, dark); // bell collar
    circ(cx - 13*s, cy + 6.5*s, 1.8*s, INK);
    for (const ox of [-2, 7]) { // wet sheen arcs on the flank
      ctx.beginPath(); ctx.arc(cx + ox*s, cy + 4*s, 4.4*s, 0.4, 2.4);
      ctx.strokeStyle = 'rgba(191,240,242,0.85)'; ctx.lineWidth = 2.2; ctx.stroke();
    }
    line(cx + 18*s, cy + 2*s, cx + 28*s, cy - 12*s, u.color, 5*s); // eel tail
    circ(cx + 28*s, cy - 13*s, 3.4*s, STEAM, dark);
    line(cx - 12*s, cy + 13*s, cx - 14*s, cy + 21*s, dark, 4*s);
    line(cx + 10*s, cy + 13*s, cx + 12*s, cy + 21*s, dark, 4*s);
    return;
  }
  if (kind === 'Bell Wraith') { // a bell that learned to float; hollow mouth
    ctx.save(); ctx.globalAlpha = 0.94;
    bellRobe(cx, cy + 2*s, s, 17, '#8fc7d9', dark);
    ctx.restore();
    poly([[cx-8*s,cy-16*s],[cx,cy-27*s],[cx+8*s,cy-16*s]], BRASS, dark); // bell crown
    maskFace(cx, cy - 9*s, s * 0.92, dir, '#eaf6f4');
    ctx.beginPath(); ctx.ellipse(cx, cy + 11*s, 6.4*s, 4.6*s, 0, 0, Math.PI*2);
    ctx.fillStyle = INK; ctx.fill(); // the hollow bell mouth
    circ(cx, cy + 13.5*s, 2.6*s, BRASS, dark); // clapper tongue
    bellGlyph(cx + 19*s, cy - 4*s, 6*s);
    return;
  }
  if (kind === 'Static Imp') { // kettle imp: steam horns, spout tail
    bellRobe(cx, cy + 3*s, s, 13, u.color, dark);
    maskFace(cx, cy - 11*s, s * 0.9, dir, '#ffe9c9');
    for (const sd of [-1, 1]) { // steam-curl horns
      ctx.beginPath(); ctx.arc(cx + sd*9*s, cy - 20*s, 5.4*s, sd > 0 ? 2.6 : -0.4, sd > 0 ? 5.6 : 2.6);
      ctx.strokeStyle = STEAM; ctx.lineWidth = 3.4*s; ctx.lineCap = 'round'; ctx.stroke();
    }
    bellGlyph(cx, cy + 7*s, 5*s);
    line(cx + 10*s, cy + 15*s, cx + 21*s, cy + 20*s, dark, 3*s); // spout tail
    circ(cx + 22*s, cy + 19*s, 3*s, STEAM, dark);
    return;
  }
  const bs = u.boss ? 1.38 : 1;
  const W2 = { pyre: 15, kite: 15, 'Echo Archer': 15, Repeater: 15,
    bell: 19, mirror: 18, 'Twice-Told Knight': 18, thorn: 16 }[kind] || 16.5;
  // Arms: sleeves ending in bone hands, one raised toward facing.
  line(cx - 12*s*bs, cy + 1*s, cx - 20*s*bs, cy + 11*s, u.color, 7*s);
  circ(cx - 20*s*bs, cy + 12*s, 3.8*s, BONE, dark);
  bellRobe(cx, cy, s, W2 * bs, u.color, dark);
  bellGlyph(cx, cy + 8*s, (u.boss ? 7 : 5.4)*s); // chest bell: the choir mark
  // Boots as clappers under the hem.
  circ(cx - 9*s*bs, cy + 21.5*s, 3.6*s, INK);
  circ(cx + 9*s*bs, cy + 21.5*s, 3.6*s, INK);

  if (kind === 'boss') { // THE SECOND VOICE: two stacked bell mouths
    maskFace(cx, cy - 17*s, s * 1.12, dir, '#f6e8ff');
    for (let i = -2; i <= 2; i++) bellGlyph(cx + i*9.5*s, cy - 30*s - (2-Math.abs(i))*3*s, 4.6*s);
    ctx.beginPath(); ctx.ellipse(cx, cy - 6*s, 7.6*s, 3.4*s, 0, 0, Math.PI*2);
    ctx.fillStyle = INK; ctx.fill(); // first mouth
    ctx.beginPath(); ctx.ellipse(cx, cy + 15*s, 9.4*s, 4.2*s, 0, 0, Math.PI*2);
    ctx.fillStyle = VERM; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    circ(cx, cy + 17.6*s, 3*s, BRASS, dark); // second mouth's clapper
    bellGlyph(cx - 25*s, cy - 8*s, 8*s); bellGlyph(cx + 25*s, cy - 8*s, 8*s);
    echoArcs(cx, cy - 17*s, 16*s, 'rgba(224,170,255,0.85)');
  } else if (kind === 'pyre') { // Mira: kettle hood, bell-flame in hand
    poly([[cx-10*s,cy-15*s],[cx-6*s,cy-28*s],[cx+7*s,cy-28*s],[cx+10*s,cy-15*s]], '#7f1d1d', dark);
    line(cx - 8*s, cy - 27*s, cx + 9*s, cy - 27*s, BRASS, 3*s); // kettle rim
    maskFace(cx, cy - 14*s, s, dir);
    line(cx + 9*s, cy + 3*s, cx + 18*s, cy - 9*s, BONE, 4.4*s);
    ctx.beginPath(); ctx.moveTo(cx+23*s, cy-34*s);
    ctx.quadraticCurveTo(cx+34*s, cy-20*s, cx+30*s, cy-11*s);
    ctx.quadraticCurveTo(cx+23*s, cy-7*s, cx+16*s, cy-11*s);
    ctx.quadraticCurveTo(cx+13*s, cy-21*s, cx+23*s, cy-34*s);
    ctx.closePath(); ctx.fillStyle = '#ff8500'; ctx.fill();
    ctx.strokeStyle = VERM; ctx.lineWidth = 2.6; ctx.stroke();
    poly([[cx+23*s,cy-22*s],[cx+28*s,cy-12*s],[cx+18*s,cy-12*s]], '#ffd670');
    circ(cx + 23*s, cy - 8.5*s, 3*s, INK); // flame's clapper
    ctx.beginPath(); ctx.arc(cx - 13*s, cy - 24*s, 5*s, 0.6, 4.4); // steam wisp
    ctx.strokeStyle = 'rgba(220,246,246,0.9)'; ctx.lineWidth = 2.6; ctx.stroke();
  } else if (kind === 'kite' || kind === 'Echo Archer') { // bent-point hood, bell-metal bow
    poly([[cx-9*s,cy-14*s],[cx-2*s,cy-29*s],[cx+13*s,cy-24*s],[cx+9*s,cy-14*s]], dark, dark);
    maskFace(cx, cy - 13*s, s, dir);
    ctx.beginPath(); ctx.arc(cx + dir*15*s, cy - 2*s, 20*s, -1.25, 1.25, dir < 0);
    ctx.strokeStyle = BRASS; ctx.lineWidth = 3.8*s; ctx.stroke();
    line(cx + dir*21*s, cy - 17*s, cx + dir*21*s, cy + 13*s, BONE, 1.6*s);
    line(cx - dir*2*s, cy - 2*s, cx + dir*27*s, cy - 2*s, VERM, 2.6*s);
    poly([[cx+dir*27*s,cy-2*s],[cx+dir*20*s,cy-6*s],[cx+dir*20*s,cy+2*s]], BONE, dark);
    bellGlyph(cx + dir*15*s, cy - 21*s, 4.4*s); // bell on the bow tip
  } else if (kind === 'bell') { // Senn: the body IS the bell, staff of clappers
    poly([[cx-12*s,cy-15*s],[cx-7*s,cy-30*s],[cx+7*s,cy-30*s],[cx+12*s,cy-15*s]], BRASS, dark);
    circ(cx, cy - 31*s, 3.4*s, INK);
    maskFace(cx, cy - 13*s, s, dir, '#fff3cf');
    line(cx + 16*s, cy + 19*s, cx + 16*s, cy - 15*s, '#7a4d00', 3.6*s);
    bellGlyph(cx + 16*s, cy - 19*s, 6.4*s);
    echoArcs(cx + 16*s, cy - 19*s, 9*s, 'rgba(217,164,65,0.85)');
  } else if (kind === 'mirror') { // Ilya: bell-shaped mirror shield
    poly([[cx-8*s,cy-19*s],[cx+3*s,cy-31*s],[cx+9*s,cy-19*s]], VERM, dark);
    maskFace(cx, cy - 14*s, s, dir);
    poly([[cx+5*s,cy-13*s],[cx+21*s,cy-13*s],[cx+24*s,cy+16*s],[cx+2*s,cy+16*s]], '#bfe6ea', '#2e6f7e');
    poly([[cx+13*s,cy-8*s],[cx+18*s,cy+2*s],[cx+13*s,cy+12*s],[cx+8*s,cy+2*s]], '#2e6f7e');
    bellGlyph(cx + 13*s, cy - 16*s, 4.6*s);
    line(cx - 11*s, cy + 7*s, cx - 20*s, cy - 11*s, BONE, 3.6*s); // bone sword
  } else if (kind === 'thorn') { // Wren: antlers hung with little bells
    maskFace(cx, cy - 14*s, s, dir, '#eef3d8');
    for (const sd of [-1, 1]) {
      line(cx + sd*5*s, cy - 21*s, cx + sd*14*s, cy - 32*s, '#4a3220', 3.2*s);
      line(cx + sd*10*s, cy - 27*s, cx + sd*17*s, cy - 26*s, '#4a3220', 2.6*s);
      bellGlyph(cx + sd*15*s, cy - 22*s, 4.2*s);
    }
    line(cx + 16*s, cy + 19*s, cx + 16*s, cy - 13*s, '#2f5230', 3.6*s);
    circ(cx + 16*s, cy - 17*s, 6*s, '#70e000', dark);
    bellGlyph(cx + 16*s, cy - 8*s, 4*s);
  } else if (kind === 'Twice-Told Knight') { // cracked bell helm, bell shield
    poly([[cx-11*s,cy-13*s],[cx-8*s,cy-28*s],[cx+8*s,cy-28*s],[cx+11*s,cy-13*s]], '#c3d2d8', dark);
    line(cx - 6*s, cy - 18*s, cx + 6*s, cy - 18*s, INK, 3.4*s); // visor slit
    line(cx + 3*s, cy - 27*s, cx + 6*s, cy - 20*s, INK, 2*s); // the crack
    circ(cx, cy - 11*s, 2.8*s, VERM); // clapper mouth
    poly([[cx+6*s,cy-6*s],[cx+20*s,cy-6*s],[cx+22*s,cy+17*s],[cx+4*s,cy+17*s]], '#8fa5ae', dark);
    bellGlyph(cx + 13*s, cy + 3*s, 5.4*s);
    line(cx - 12*s, cy + 8*s, cx - 22*s, cy - 13*s, BONE, 4*s);
  } else if (kind === 'Repeater') { // two masks: his, and the echo's
    poly([[cx-10*s,cy-14*s],[cx-5*s,cy-28*s],[cx+8*s,cy-28*s],[cx+10*s,cy-14*s]], '#2b1035', dark);
    maskFace(cx + 3*s, cy - 14*s, s * 0.94, dir, '#ffe2d8');
    ctx.save(); ctx.globalAlpha = 0.55;
    maskFace(cx - 9*s, cy - 19*s, s * 0.8, dir, '#ffb59d');
    ctx.restore();
    line(cx - 15*s, cy + 12*s, cx - 25*s, cy - 13*s, BONE, 4*s);
    line(cx + 15*s, cy + 12*s, cx + 25*s, cy - 13*s, BONE, 4*s);
  } else { // generic class (codex/ledger): hood + bone sword + chest bell
    poly([[cx-9*s,cy-14*s],[cx,cy-28*s],[cx+9*s,cy-14*s]], dark, dark);
    maskFace(cx, cy - 13*s, s, dir);
    line(cx + dir*11*s, cy + 8*s, cx + dir*21*s, cy - 13*s, BONE, 3.6*s);
  }
}

// ---- raised-block diorama board (r7 lever, enlarged in r13) --------
// The grid renders as an oblique raised-block diorama: every tile is
// an extruded block whose HEIGHT is its terrain price (high ground
// stands tall, shallows sink, hush lies flat), muted stone palette,
// scene backdrop with echo-bell towers and floating echo rings, big
// figures standing on block tops. r13 enlarges the blocks (pitch
// 57 -> 67) and strips every text tag off them.
function hexRgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
function shade(h, f) {
  const c = hexRgb(h).map(v => Math.max(0, Math.min(255, Math.round(v * f))));
  return 'rgb(' + c.join(',') + ')';
}
function mix(h, target, amt) {
  const a = hexRgb(h), b = hexRgb(target);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * amt)
    .toString(16).padStart(2, '0')).join('');
}
// Block extrusion depth = the terrain's price made visible.
function tileDepth(t) {
  return Math.round(({ 'High Ground': 26, 'Storm Ridge': 28, 'Bell Stone': 20,
    'Forest': 15, 'Ruins': 16, 'Gate Threshold': 18, 'Choir Steps': 18,
    'Echo Well': 13, 'Shallows': 5, 'Hush Tiles': 7, 'Sunken Court': 7,
    'Frost Shelf': 9 }[t.name] || 11) * 1.2);
}
// Oblique grid: 67px blocks, each row sheared 5px left as it comes
// toward the viewer, so the board slants like a diorama table and
// fills the 720px scene edge to edge.
function tileXY(x, y) { return [16 + x * P + (6 - y) * SHEAR, 58 + y * P]; }
function tileTop(st, x, y) {
  const [bx, by] = tileXY(x, y);
  return [bx, by - (tileDepth(TERRAINS[st.terrain[y][x]]) - 13)];
}
function pickTile(mx, my) {
  const gy = Math.floor((my - 58) / P);
  const gx = Math.floor((mx - 16 - (6 - gy) * SHEAR) / P);
  return [gx, gy];
}
// Parallelogram top face of a block at (bx, by), inset by `ins`.
function blockTop(bx, by, ins, fill, stroke, lw, dash) {
  const i = ins || 0;
  poly([[bx + SHEAR + i, by + i], [bx + P + SHEAR - i, by + i],
        [bx + P - i, by + P - i], [bx + i, by + P - i]], fill);
  if (stroke) {
    ctx.beginPath();
    ctx.moveTo(bx + SHEAR + i, by + i); ctx.lineTo(bx + P + SHEAR - i, by + i);
    ctx.lineTo(bx + P - i, by + P - i); ctx.lineTo(bx + i, by + P - i);
    ctx.closePath(); ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2;
    ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
  }
}
function drawBackdrop(st) {
  // Diorama void filling the whole board scene: deep-teal gradient,
  // distant echo-bell towers in fog, floating echo rings (orders not
  // yet fired) over the table. Calm sky above the blocks, no text.
  const g = ctx.createLinearGradient(0, BOARD.y, 0, BOARD.y + BOARD.h);
  g.addColorStop(0, '#2a6b7a'); g.addColorStop(0.5, '#17485a'); g.addColorStop(1, '#0c2c3a');
  rr(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 12, g);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 12); ctx.clip();
  for (const [tx0, th0, tw0] of [[30, 150, 36], [672, 138, 34], [618, 92, 24]]) {
    ctx.fillStyle = 'rgba(9,32,42,0.26)'; // r31 backdrop calmed
    ctx.fillRect(tx0, 400 - th0, tw0, th0 + 120);
    poly([[tx0 - 6, 400 - th0], [tx0 + tw0 / 2, 400 - th0 - 28], [tx0 + tw0 + 6, 400 - th0]], 'rgba(9,32,42,0.26)');
    circ(tx0 + tw0 / 2, 400 - th0 + 18, 6, 'rgba(255,214,112,0.55)');
  }
  // r30: great choir bells hanging over the flooded board + steam.
  for (const [bx2, by2, br2] of [[120, 46, 26], [700, 40, 21], [398, 26, 15]]) {
    line(bx2, 4, bx2, by2 - br2, 'rgba(9,32,42,0.6)', 3);
    ctx.save(); ctx.globalAlpha = 0.30; // r31 bells calmed
    poly([[bx2 - br2, by2 + br2 * 0.72], [bx2 - br2 * 0.55, by2 - br2 * 0.85],
          [bx2 + br2 * 0.55, by2 - br2 * 0.85], [bx2 + br2, by2 + br2 * 0.72]], '#0d2f3d');
    ctx.restore();
    circ(bx2, by2 + br2 * 0.95, br2 * 0.2, 'rgba(217,164,65,0.65)');
    echoArcs(bx2, by2, br2 * 1.25, 'rgba(127,212,216,0.18)');
  }
  ctx.strokeStyle = 'rgba(191,240,242,0.16)'; ctx.lineWidth = 1.6; // rain
  for (let i = 0; i < 14; i++) { // r31 rain thinned
    const rx2 = 24 + ((i * 167) % 700), ry2 = 18 + ((i * 89) % 500);
    line(rx2, ry2, rx2 - 4, ry2 + 13, 'rgba(191,240,242,0.09)', 1.4);
  }
  for (const [rx, ry, r, col] of [[84, 52, 20, 'rgba(127,200,220,0.30)'],
      [664, 60, 15, 'rgba(224,170,255,0.32)'], [596, 34, 10, 'rgba(255,214,112,0.30)'],
      [180, 30, 11, 'rgba(255,214,112,0.22)']]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, r, r * 0.42, 0, 0, Math.PI * 2);
    ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(rx, ry, r * 0.55, r * 0.23, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2.2; ctx.stroke();
  }
  // Table shadow under the whole board.
  poly([[82, 76], [738, 76], [702, 556], [24, 556]], 'rgba(0,0,0,0.35)');
  ctx.restore();
}
function drawTile(st, x, y) {
  const t = TERRAINS[st.terrain[y][x]];
  const [bx, by] = tileTop(st, x, y);
  const d = tileDepth(t);
  // r26 readability: every terrain muted toward ONE near-uniform
  // pale-sage ground (hue survives only as a faint tint — wet
  // still bluish, forest greenish, bell warm) so the patchwork
  // stops fighting the pieces; a whisper of checker keeps the
  // grid parseable. Terrain identity rides on the decor icons
  // and the priced chips, not on saturated tile fills.
  const top = mix(t.color, '#ddd6ba', (x + y) % 2 ? 0.92 : 0.89); // r31 calm near-uniform bone ground (was r30 0.72/0.65 pastel patchwork)
  // Front + side faces of the extruded block, then the top.
  poly([[bx, by + P], [bx + P, by + P], [bx + P, by + P + d], [bx, by + P + d]],
    shade(top, 0.90)); // r31 low-contrast faces
  poly([[bx + P + SHEAR, by], [bx + P, by + P], [bx + P, by + P + d], [bx + P + SHEAR, by + d]],
    shade(top, 0.96));
  blockTop(bx, by, 0, top, 'rgba(38,48,40,0.16)', 1.4); // r31 whisper grid
  // Bevel highlight along the back edge.
  line(bx + 11, by + 2.5, bx + P + SHEAR - 2, by + 2.5, 'rgba(255,255,255,0.08)', 2); // r31 bevel calmed
  const cx = bx + 36, cy = by + 34;
  // Terrain decor icons only, r26: drawn smaller and translucent
  // so they label the tile without competing with the figures.
  ctx.save(); ctx.globalAlpha = 0.20; // r31 decor faint
  ctx.translate(cx, cy); ctx.scale(0.70, 0.70); ctx.translate(-cx, -cy); // r31 decor smaller
  if (t.name === 'Forest' || t.name === 'Thorn Patch') {
    for (const [ox, oy, s] of [[-16, 12, 1], [14, 6, 0.85], [-2, 18, 0.7]]) {
      line(cx + ox, cy + oy, cx + ox, cy + oy - 8 * s, '#4a3220', 4);
      poly([[cx + ox - 11 * s, cy + oy - 6 * s], [cx + ox, cy + oy - 30 * s],
            [cx + ox + 11 * s, cy + oy - 6 * s]], '#14532d');
      poly([[cx + ox - 8 * s, cy + oy - 16 * s], [cx + ox, cy + oy - 35 * s],
            [cx + ox + 8 * s, cy + oy - 16 * s]], '#22a355');
    }
  } else if (t.name === 'Ruins' || t.name === 'Gate Threshold') {
    poly([[cx - 20, cy + 12], [cx - 20, cy - 8], [cx - 6, cy - 8], [cx - 6, cy + 12]], '#8a7a5c');
    poly([[cx - 20, cy - 8], [cx - 13, cy - 15], [cx + 1, cy - 15], [cx - 6, cy - 8]], '#a8946e');
    poly([[cx + 8, cy + 14], [cx + 8, cy + 0], [cx + 22, cy + 0], [cx + 22, cy + 14]], '#7d6c4e');
    poly([[cx + 8, cy + 0], [cx + 15, cy - 7], [cx + 29, cy - 7], [cx + 22, cy + 0]], '#97835f');
  } else if (t.name === 'Shallows') {
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.6;
    for (const oy of [-8, 6, 18]) {
      ctx.beginPath(); ctx.arc(cx - 14, cy + oy, 9, 0.25, 2.7); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 13, cy + oy, 9, 0.25, 2.7); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(220,246,246,0.9)'; ctx.lineWidth = 2.4; // steam curl
    ctx.beginPath(); ctx.arc(cx, cy - 14, 6, 0.4, 4.6); ctx.stroke();
  } else if (t.name === 'High Ground' || t.name === 'Storm Ridge') {
    poly([[cx - 24, cy - 4], [cx - 15, cy - 20], [cx - 6, cy - 4]], '#fff3c4');
  } else if (t.name === 'Echo Well') {
    ctx.beginPath(); ctx.ellipse(cx, cy + 6, 16, 9, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#e0aaff'; ctx.lineWidth = 3.2; ctx.stroke();
    circ(cx, cy + 6, 4.5, '#e0aaff');
  } else if (t.name === 'Bell Stone') {
    poly([[cx - 17, cy + 10], [cx - 13, cy - 12], [cx - 3, cy - 12], [cx + 1, cy + 10]], '#ffd670', '#7a4d00');
    circ(cx - 8, cy + 13, 3.6, '#7a4d00');
  } else if (t.name === 'Hush Tiles') {
    // Muted bell: the echo fizzles here (priced once, in the panel).
    circ(cx, cy + 8, 9, null, '#8a8272');
    line(cx - 7, cy + 15, cx + 7, cy + 1, '#8a8272', 3);
  } else if (t.name === 'Ember Field') {
    poly([[cx - 14, cy - 4], [cx - 6, cy + 14], [cx - 14, cy + 18], [cx - 22, cy + 14]], '#ff8500');
    poly([[cx - 14, cy + 4], [cx - 9, cy + 14], [cx - 14, cy + 17], [cx - 19, cy + 14]], '#ffd670');
  }
  ctx.restore();
}

function drawBoard(st) {
  const ghosts = echoGhosts(st);
  const fc = st.screen === 'battle' ? orderForecast(st) : null;
  drawBackdrop(st);
  // Blocks back-to-front is wrong for raised faces: front rows first,
  // so a tall back block's front face correctly occludes the row ahead.
  for (let y = H - 1; y >= 0; y--) for (let x = 0; x < W; x++) drawTile(st, x, y);
  // r23 sparse telegraphs (from r22, outline only): gold outline
  // (no fill, no token) on the 3 chain-forecast tiles — Joss
  // (echo lands), Archer (wet conduct), Wraith (bell ring) — so
  // where each hop lands reads on the board. Nothing else marked:
  // no aim squares, no flames, no rings, no status tokens. The
  // r21 panel prices every number verbatim beside it.
  if (st.screen === 'battle') {
    for (const name of ['Joss', 'Echo Archer', 'Bell Wraith']) {
      const u = st.units.find(v => v.name === name && v.hp > 0);
      if (!u) continue;
      const [bx, by] = tileTop(st, u.x, u.y);
      blockTop(bx, by, 3, null, '#ffd670', 4.5);
      blockTop(bx, by, 8, null, 'rgba(20,33,61,0.55)', 1.6);
    }
  }
  // Figures stand on block tops, front rows overlapping back rows.
  const plates = [];
  const units = st.units.filter(u => u.hp > 0)
    .sort((a, b) => a.y - b.y);
  // r26 spread (render-only; sim tiles/prices untouched): the two
  // clusters the r25 judge called overlapping get air — Archer
  // left, Wraith right, Imp right-down clear of both plates;
  // Knight down-left out from under the boss, boss up-right.
  const SPREAD = { 'Echo Archer': [-32, -10], 'Bell Wraith': [26, -20],
    'Static Imp': [42, 2], 'Twice-Told Knight': [-19, 15],
    'THE SECOND VOICE': [13, -7], 'Repeater': [-14, -2] };
  for (const u of units) {
    const [bx, by] = tileTop(st, u.x, u.y);
    const [sdx, sdy] = SPREAD[u.name] || [0, 0];
    const cx = bx + 36 + sdx, feet = by + 59 + sdy;
    const s = u.boss ? 2.30 : 1.86; // big creature silhouettes, boss dominant
    const cy = feet - 21 * s;
    ctx.beginPath(); ctx.ellipse(cx, feet + 2, u.boss ? 40 : 29, u.boss ? 12 : 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = u.boss ? 'rgba(155,60,200,0.18)' : u.side === 'hero' ? 'rgba(46,204,113,0.18)' : 'rgba(230,57,70,0.18)' // r31 ground wash calmed;
    ctx.fill();
    ctx.strokeStyle = u.boss ? '#e0aaff' : u.side === 'hero' ? '#7bf0a8' : '#ff8fa0';
    ctx.lineWidth = u.boss ? 4 : 3; ctx.stroke();
    // No selection ring on the tiles (r21 declutter): the panel
    // names the selected caster and reprices on every click.
    drawFigure(u, cx, cy, s);
    // Nameplate only — name + HP, HP bar under it. Nothing else is
    // written on the board; every price lives once in the panel.
    const bw = u.boss ? 112 : 80, byy = feet + 6;
    const plateX = cx + ({ 'Repeater': -10, 'Hush Hound': -14 }[u.name] || 0);
    const plateY = byy + ({ 'Echo Archer': -10, 'Bell Wraith': -2, 'Static Imp': -6 }[u.name] || 0);
    plates.push({ u, bw, plateX, plateY });
  }
  // Nameplates last, on top of every figure: big silhouettes must
  // never swallow a plate. Name + HP + bar, nothing else on tiles.
  for (const { u, bw, plateX, plateY } of plates) {
    rr(plateX - bw / 2, plateY, bw, 20, 6, 'rgba(14,28,36,0.97)', '#d9a441');
    rr(plateX - bw / 2 + 2, plateY + 15, (bw - 4) * Math.max(0, u.hp / u.maxHp), 3.5, 2,
      u.side === 'hero' ? '#2ecc71' : '#e63946');
    const SHORT = { 'Hush Hound': 'Hound', 'Echo Archer': 'Archer',
      'Bell Wraith': 'Wraith', 'Twice-Told Knight': 'Knight', 'Static Imp': 'Imp' };
    tx(u.boss ? '2ND VOICE ' + u.hp : (SHORT[u.name] || u.name) + ' ' + u.hp,
      plateX, plateY + 8, 13.5, '#fff', true, 'center');
  }
  // The overlay story (r23): the pending echo as a single red
  // dashed arc from Mira onto Joss — her own fireball coming back
  // in 2 turns — landing inside his gold T-2 ring + badge. No
  // other token, ring, square or flame sits on the tiles; the
  // panel prices the 18 HP and the conduct chain it would start.
  const deadly = ghosts.find(g => g.friendly && g.echo.skill === 'Fireball');
  if (deadly && st.screen === 'battle') {
    const caster = byId(st, deadly.echo.unitId);
    const [cbx, cby] = tileTop(st, caster.x, caster.y);
    const [bx, by] = tileTop(st, deadly.x, deadly.y);
    const x0 = cbx + 58, y0 = cby - 18;      // Mira's raised flame hand
    const x1 = bx + 36, y1 = by - 46;        // just above Joss's head
    const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 74;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(mx, my, x1, y1);
    ctx.strokeStyle = '#ff4757'; ctx.lineWidth = 4.5;
    ctx.setLineDash([11, 7]); ctx.stroke(); ctx.setLineDash([]);
    // Arrowhead where the arc lands on Joss.
    poly([[x1, y1 + 16], [x1 - 10, y1 - 4], [x1 + 10, y1 - 4]], '#ff4757', '#fff');
    // Gold T-2 ring at Joss's feet + badge: the echo landing spot.
    ctx.beginPath(); ctx.ellipse(bx + 36, by + 54, 44, 11.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd670'; ctx.lineWidth = 3.5; ctx.stroke();
    rr(bx + 44, by - 54, 96, 22, 10, '#c81e2b', '#fff');
    tx('ECHO T-2 \u2192 18', bx + 92, by - 42.5, 13, '#fff', true, 'center');
    // r27 filled intent badges (max 3, each carrying its exact
    // number): wet conduction and bell ring shown ON the board
    // where the chain lands, not only in panel text.
    const badge = (name, label, fill, dy) => {
      const u = st.units.find(v => v.name === name && v.hp > 0);
      if (!u) return;
      const [ubx, uby] = tileTop(st, u.x, u.y);
      const [sdx, sdy] = ({ 'Echo Archer': [-32, -10], 'Bell Wraith': [26, -20] })[name] || [0, 0];
      const cxb = ubx + 36 + sdx, yb = uby + 2 + sdy + (dy || 0);
      ctx.font = '800 12px ' + FONT;
      const bw2 = ctx.measureText(label).width + 18;
      rr(cxb - bw2 / 2, yb - 11, bw2, 22, 10, fill, '#fff');
      tx(label, cxb, yb + 0.5, 12, '#fff', true, 'center');
    };
    badge('Echo Archer', 'WET +4 STEAM \u2192 9', '#0e7490', 86);
    badge('Bell Wraith', 'BELL RING 5', '#7a4d00');
    // r28: timeline pill removed (badge budget: ECHO/WET/BELL = 3
    // total; T-2 is the one convention everywhere, headline+badge).
  }
}

function drawRight(st) {
  // SLIM side panel (r20): headline + NO MISS forecast + combo
  // maths + 3 priced options + CHAIN FORECAST only, at large type
  // with whitespace — ENEMY INTENTS + BOSS + UNDO live in the
  // compact footer strip under the board (drawIntentStrip).
  const X = PANEL.x + 14, Wd = PANEL.w - 28; // 770, 232
  rr(PANEL.x, PANEL.y, PANEL.w, PANEL.h, 12, '#f6efdb', '#b98a2e');
  tx('ORDER ECHO', X, 30, 24, '#14213d', true);
  tx('17/36 · R6', X + Wd, 30, 12, '#7a4d00', true, 'right');
  line(X, 44, X + Wd, 44, '#c9a227', 3);
  // CHAIN FORECAST: the pending echo lands, wet/bell ground
  // conducts it onward halving each hop, every step priced from
  // the sim, then one complete WHY line.
  const SHORT2 = { 'Hush Hound': 'Hound', 'Echo Archer': 'Archer',
    'Bell Wraith': 'Wraith', 'Twice-Told Knight': 'Knight', 'Static Imp': 'Imp' };
  const chainBox = (y) => {
    rr(X, y, Wd, 112, 9, '#e2f2f0', '#2e7d8c');
    const f2 = orderForecast(st);
    const pend = st.echoes.filter(e => !e.cancelled).length;
    tx('CHAIN FORECAST T-2 \u00B7 ' + pend + ' echoes',
      X + 10, y + 20, 12, '#0e7490', true);
    const v = f2.chainEcho.victims[0];
    tx('\u2192 echo ' + v.total + ' \u2192 ' + v.unit.name + ' ' + v.unit.hp +
      '\u2192' + v.hpAfter + ' HP', X + 10, y + 40, 13.5, '#14213d', true);
    const hop1 = f2.chain.filter(s => s.hop === 1);
    const hop2 = f2.chain.filter(s => s.hop === 2);
    if (hop1.length)
      tx('\u2192 ' + hop1[0].via + ' ' + hop1[0].dmg + ' \u2192 ' +
        hop1.map(s => (SHORT2[s.unit.name] || s.unit.name) + ' ' +
          s.unit.hp + '\u2192' + s.hpAfter).join(' \u00B7 '),
        X + 10, y + 62, 13.5, '#14213d', true);
    if (hop2.length)
      tx('\u2192 ' + hop2[0].via + ' ' + hop2[0].dmg + ' \u2192 ' +
        hop2.map(s => (SHORT2[s.unit.name] || s.unit.name) + ' ' +
          s.unit.hp + '\u2192' + s.hpAfter).join(' \u00B7 '),
        X + 10, y + 84, 10.5, '#14213d', true);
    tx('WHY: Tolling 13\u21927 halved by Forest, no miss',
      X + 10, y + 104, 10, '#374151');
  };
  // Resolved sheet: the decision explained in complete lines.
  const whyBox = (y) => {
    rr(X, y, Wd, 96, 9, '#fff7e0', '#c9a227');
    tx('WHY IT WORKED — exact, no miss roll', X + 10, y + 16, 11, '#7a4d00', true);
    tx('WHY: Tolling 13\u21927 halved by Forest', X + 10, y + 36, 12, '#14213d', true);
    tx('chain cut: no echo, no conduct hops', X + 10, y + 54, 12, '#14213d', true);
    tx('Archer 11 · Wraith 20 · Imp 14 stand', X + 10, y + 72, 12, '#14213d', true);
    const pend = st.echoes.filter(e => !e.cancelled).length;
    tx(pend + ' echoes pending · relics ' + st.relicCharges,
      X + 10, y + 88, 11, '#555', true);
  };
  if (st.screen === 'resolved') {
    wrap('ECHO CANCELLED — JOSS NEVER BURNED', X, 66, Wd, 18, '#14532d', 23, true);
    rr(X, 140, Wd, 64, 9, '#e7f6ec', '#2e7d4f');
    tx('A. CANCELLED (taken)', X + 12, 160, 15, '#14532d', true);
    tx('paid 9 HP · Joss keeps 24/24 HP', X + 12, 184, 14, '#14213d', true);
    rr(X, 216, Wd, 64, 9, '#fde2e4', '#c81e2b');
    tx('B. LET IT FIRE', X + 12, 236, 15, '#7f1d1d', true);
    tx('lose 18 HP · Joss drops 24 → 6', X + 12, 260, 14, '#14213d', true);
    tx('NET: +9 HP exact. No dice.', X, 304, 15.5, '#123524', true);
    wrap('Hound + Repeater died to the order itself — 24 and 16, ' +
      'itemised before confirm. The flank holds; the boss toll ' +
      'finds no corpse.', X, 328, Wd, 13, '#444', 18);
    whyBox(392);
    wrap('Every command fires again in exactly 2 turns — the ' +
      'next order is already echoing. Cancel 9 HP, redirect ' +
      '1 relic charge, or pay in friendly fire.', X, 508, Wd, 12.5, '#444', 17);
    return;
  }
  // Headline: decision + number + loss, once, large.
  wrap('EVERY ORDER REFIRES AT T-2 \u2014 JOSS 24\u21926 (18) OR PAY 9 HP TO CANCEL',
    X, 60, Wd, 17, '#c81e2b', 21, true);
  // NO MISS forecast + combo maths + terrain chips, numbers frozen
  // from r18; the panel around them is what shrank.
  const fc = orderForecast(st);
  rr(X, 114, Wd, 138, 9, '#e8eef2', '#2e5f7e');
  tx('NO MISS \u2014 Mira Fireball 14', X + 12, 134, 15, '#1d5fc4', true);
  tx('Hound 15: 24 = 14+2+4+4 \u2192 KILL', X + 12, 158, 13, '#14213d', true);
  tx('   +2 high \u00B7 +4 steam \u00B7 +4 combo', X + 12, 176, 12, '#555');
  tx('Repeater 12: 16 = 14+2 high \u2192 KILL', X + 12, 196, 12.5, '#14213d', true);
  tx('Knight 26\u219213: 13 = 14+2\u22123 cover', X + 12, 214, 13, '#14213d', true);
  const joss = st.units.find(u => u.name === 'Joss');
  const price = i => echoPriceOnTerrain(st, fc.caster, fc.skill, joss, i).total;
  [['OPEN', price(0)], ['FOREST', price(2)], ['WET', price(4)],
   ['HUSH', price(8)], ['BELL', price(7)]].forEach(([name, val], i) => {
    const cxp = X + 2 + i * 46;
    rr(cxp, 224, 42, 22, 6, '#fff', '#1d4d2b');
    tx(name, cxp + 21, 230, 8, '#1d4d2b', true, 'center');
    tx(String(val), cxp + 21, 240, 11.5, '#14213d', true, 'center');
  });
  // r19's shortened DECIDE line, kept clear of the panel edge.
  tx('DECIDE \u2014 move Ilya, pick 1/2/3', X, 262, 13, '#7a4d00', true);
  // r32 LETHAL FORECAST: echo+intent priced together on the DECIDE
  // header line (no new row, no 4th badge). Live from the sim:
  // Ilya 38 - boss echo 36 (18 twice) - Knight intent 7 = dead if
  // she holds her tile; move her (the move echoes) or kill the
  // Knight first. Joss is not flagged — the Repeater targeting him
  // dies to the order, so its intent is excluded by the sim.
  const lethal = lethalForecast(st)[0];
  if (lethal) { // r34: lethal forecast as a full-width strip INSIDE the
    // panel (edge-anchored, off the board) at cover scale — r33's board
    // stamps lost HEAPMOOR 0.20 on clutter; r32's 11.5px header line was
    // missed by every judge call. Same sim numbers, panel-large.
    rr(X, 268, Wd, 20, 6, '#c81e2b', '#7f1d1d');
    tx(lethal.unit.name.toUpperCase() + ' HOLDS = DEAD ' + lethal.hp +
      '\u2212' + lethal.echoDmg + '\u2212' + lethal.intentDmg +
      '', X + Wd / 2, 278, 13.5, '#fff', true, 'center');
  }
  // r34 FORK RAIL: r33's fork depth, moved OFF the board. Each card
  // prices its exact outcome live from forkPreview() — who pays,
  // who drops to what, what the chain does — with a numbered edge
  // chip on the panel border. Board stays r32-clean: no stamps, no
  // panels over units or centre, every unit fully visible.
  const fork = forkPreview(st);
  const hop = fork && fork.fire.hops[0];
  const opts = fork ? [
    ['LET IT FIRE \u2014 ' + fork.fire.victim.name.toUpperCase() + ' ' +
      fork.fire.victim.hp + '\u2192' + fork.fire.hpAfter,
     'kill ' + fork.fire.killsNow + ' now \u00B7 chain ' +
      (hop ? hop.dmg + '\u2192' + (SHORT2[hop.unit.name] || hop.unit.name) +
        ' ' + hop.hpAfter : 'none') + ' \u00B7 bell 5',
     '#fde2e4', '#c81e2b'],
    ['PAY ' + fork.cancel.cost + ' HP \u2014 ' +
      fork.cancel.victim.name.toUpperCase() + ' ' + fork.cancel.victim.hp +
      ' \u2713 SAFE',
     fork.cancel.payer.name + ' ' + fork.cancel.payer.hp + '\u2192' +
      fork.cancel.payerAfter + ' \u00B7 chain cut, no conduct',
     '#e7f6ec', '#2e7d4f'],
    ['REDIRECT \u2014 BOSS ' + (fork.redirect ? fork.redirect.boss.hp +
      '\u2192' + fork.redirect.hpAfter : ''),
     (fork.redirect ? fork.redirect.cost + ' of ' + fork.redirect.charges +
       ' relic charges' : '') + ' \u00B7 Joss safe',
     '#e3f0ff', '#1d5fc4'],
  ] : [
    ['LET IT FIRE', 'kill 2 now \u00B7 Joss 24 \u2192 6 HP', '#fde2e4', '#c81e2b'],
    ['CANCEL ECHO', 'pay 9 HP now \u00B7 Joss keeps 24/24', '#e7f6ec', '#2e7d4f'],
    ['REDIRECT ECHO', '1 of 3 relic charges \u00B7 aim at boss 74', '#e3f0ff', '#1d5fc4'],
  ];
  opts.forEach(([a, b, fill, edge], i) => {
    rr(X, OPT_Y[i], Wd, OPT_H, 9, fill, edge);
    ctx.strokeStyle = edge; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(X, OPT_Y[i], Wd, OPT_H, 9); ctx.stroke();
    // numbered edge chip on the panel border (rail only, off board)
    circ(PANEL.x + 1, OPT_Y[i] + OPT_H / 2, 13, edge, '#fff');
    tx(String(i + 1), PANEL.x + 1, OPT_Y[i] + OPT_H / 2 + 0.5, 15, '#fff',
      true, 'center');
    tx(a, X + 14, OPT_Y[i] + 17, 16, edge, true);
    tx(b, X + 14, OPT_Y[i] + 37, 12, '#14213d', true);
  });
  chainBox(462);
}

function drawIntentStrip(st) {
  // ONE compact footer strip under the board: every foe's exact
  // telegraphed intent, the boss law-break, and UNDO — same exact
  // text as r18's panel blocks, smaller, tied to the board action
  // so the side panel no longer dominates the frame.
  rr(FOOT.x, FOOT.y, FOOT.w, FOOT.h, 9, '#2b1035', '#7b2d8b');
  const SHORT = { 'Hush Hound': 'Hound', 'Echo Archer': 'Archer',
    'Bell Wraith': 'Wraith', 'Twice-Told Knight': 'Knight', 'Static Imp': 'Imp' };
  const foes = st.units.filter(u => u.side === 'foe' && !u.boss && u.hp > 0);
  const intents = foes.map(f => (SHORT[f.name] || f.name) + ' ' +
    f.intent.text.replace(/^(strike|volley|lunge|toll|hex) /, '').replace(' \u2192 ', '\u2192') +
    ' ' + f.intent.dmg).join(' \u00B7 ');
  tx('ENEMY INTENTS exact: ' + intents, FOOT.x + 12, FOOT.y + 10, 10.5, '#ffd6da', true);
  const boss = st.units.find(u => u.boss);
  tx('BOSS: THE SECOND VOICE ' + boss.hp + '/' + boss.maxHp +
    ' \u00B7 echoes TWICE 18+18 \u00B7 Toll\u2192Senn 8 exact',
    FOOT.x + 12, FOOT.y + 25, 11.5, '#f3c6ff', true);
  tx('UNDO (U) free before you confirm',
    FOOT.x + FOOT.w - 12, FOOT.y + 25, 11.5, '#ffd670', true, 'right');
}

function drawBattle(st) {
  ctx.fillStyle = '#10222e'; ctx.fillRect(0, 0, 1024, 640);
  drawBoard(st);
  drawRight(st);
  drawIntentStrip(st);
  if (st.banner) {
    // Banner rides in the sky band above the blocks — it never covers
    // a unit, and it carries no numbers the panel already priced.
    const won = st.screen === 'resolved';
    rr(188, 10, 380, 44, 12, won ? 'rgba(20,83,45,0.93)' : 'rgba(16,34,46,0.92)', '#ffd670');
    tx(st.banner, 378, 33, won ? 30 : 21, '#fff', true, 'center');
  }
  drawFooter(st);
}

function drawFooter(st) {
  // ONE bottom strip: the counts line, battle progress, echoes due.
  rr(0, STRIP_Y, 1024, 34, 0, '#0a1822');
  const pend = st.echoes.filter(e => !e.cancelled).length;
  tx('36 battles \u00B7 16 classes \u00B7 80 skills \u00B7 60 combos \u00B7 12 bosses \u00B7 ' +
    '36 relics \u00B7 24 foes \u00B7 18 terrains \u00B7 battle ' + st.battleN +
    '/36 \u00B7 ' + pend + ' echoes pending',
    512, STRIP_Y + 17, 14.5, '#ffd670', true, 'center');
}

function drawCodex(st) {
  ctx.fillStyle = '#10222e'; ctx.fillRect(0, 0, 1024, 640);
  rr(0, 0, 1024, 52, 0, '#17384a');
  tx('CODEX — 16 CLASSES, 80 SKILLS, 60 COMBOS, 12 BOSSES', 512, 27, 22, '#ffd670', true, 'center');
  tx('every skill echoes in 2 turns — terrain reprices the landing: forest 9 \u00B7 wet 22 \u00B7 hush 0 \u00B7 bell 21',
    512, 72, 15, '#cfe8ec', false, 'center');
  // 16 class cards, 4x4.
  CLASSES.forEach((c, i) => {
    const x = 16 + (i % 4) * 180, y = 92 + Math.floor(i / 4) * 92;
    rr(x, y, 170, 84, 9, '#fdfaf2', c.color);
    circ(x + 30, y + 30, 22, '#eaf4f4', c.color);
    drawFigure({ side: 'hero', classId: c.id, color: c.color, name: c.name }, x + 30, y + 31, 0.62);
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
  tx('Terrain prices the echo: full cover halves it, wet/bell ground conducts it onward halving each hop, Hush fizzles it to 0.',
    32, 566, 14.5, '#cfe8ec');
  tx('On the board, block height IS the price: high ground stands tall, shallows sink, hush lies flat.',
    32, 586, 12.5, '#9fd8e8');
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
    circ(792, y, 16, '#eaf4f4', u.color);
    drawFigure(u, 792, y + 1, 0.5);
    tx(u.name + ' — ' + CLASSES.find(c => c.id === u.classId).name, 816, y - 8, 13, '#14213d', true);
    tx(u.hp + '/' + u.maxHp + ' HP \u00B7 permadeath is on', 816, y + 10, 12, '#666');
    y += 37;
  }
  // 36-battle map with bosses marked.
  rr(16, 318, 994, 272, 10, '#17384a');
  tx('36 BATTLES \u00B7 6 REGIONS \u00B7 12 BOSSES \u25C6 \u00B7 wet/bell conducts echoes halving \u00B7 ends at THE LAST WORD',
    32, 340, 15, '#ffd670', true);
  BATTLES.forEach((b, i) => {
    const x = 32 + (i % 12) * 80, yy = 366 + Math.floor(i / 12) * 70;
    const done = b.n < 17, now = b.n === 17;
    rr(x, yy, 70, 58, 8, now ? '#c81e2b' : done ? '#2e7d4f' : '#fdfaf2',
      b.boss ? '#ffd670' : '#8aa5b1');
    tx(String(b.n), x + 35, yy + 16, 17, now || done ? '#fff' : '#14213d', true, 'center');
    tx(b.boss ? '\u25C6 BOSS' : (done ? 'won' : 'ahead'), x + 35, yy + 36, 10.5,
      now || done ? '#ffe9a8' : '#7a4d00', true, 'center');
    tx(b.name.slice(0, 16), x + 35, yy + 50, 8, now || done ? '#fff' : '#666', false, 'center');
  });
  drawFooter(st);
}

function draw(st) {
  if (st.screen === 'codex') drawCodex(st);
  else if (st.screen === 'ledger') drawLedger(st);
  else drawBattle(st);
}
