// MIRROR COURT input + boot. Playable in desktop Chrome, mouse + keys.
// Click a hero to select, click a tile to move, 1/2/3 take the priced
// option (fire / turn mirror / shatter shard), E ends the round (foe
// intents execute exactly as telegraphed), C codex, M ledger, U undo.
'use strict';

let st = coverState();
let undoStack = [];
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'resolved') st = resolvedState();
else if (shot === 'codex') st.screen = 'codex';
else if (shot === 'ledger') st.screen = 'ledger';

function snapshot() {
  undoStack.push(JSON.stringify(st));
  if (undoStack.length > 30) undoStack.shift();
}
function decide(n) {
  if (st.screen !== 'battle') return;
  snapshot();
  applyOption(st, n);
  draw(st);
}
function pickTile(mx, my) {
  // Invert the isometric projection, then round to the nearest tile.
  const gy = Math.floor((my - ISO.oy) / ISO.th);
  const gx = Math.floor((mx - ISO.ox - gy * ISO.shear) / ISO.tw);
  return [gx, gy];
}

cv.addEventListener('click', ev => {
  const r = cv.getBoundingClientRect();
  const mx = (ev.clientX - r.left) * 1024 / r.width;
  const my = (ev.clientY - r.top) * 640 / r.height;
  if (st.screen !== 'battle') { st.screen = 'battle'; draw(st); return; }
  if (mx > PANEL.x + 16 && mx < PANEL.x + PANEL.w - 16) {
    for (let i = 0; i < 3; i++)
      if (my > OPT_Y[i] && my < OPT_Y[i] + OPT_H) { decide(i + 1); return; }
  }
  const [gx, gy] = pickTile(mx, my);
  if (!inBoard(gx, gy)) return;
  const u = unitAt(st, gx, gy);
  if (u && u.side === 'hero') { st.selected = u.id; draw(st); return; }
  const sel = byId(st, st.selected);
  if (sel && !u && !sel.moved &&
      Math.abs(sel.x - gx) + Math.abs(sel.y - gy) <= 4) {
    snapshot();
    sel.x = gx; sel.y = gy; sel.moved = true;
    const m = mirrorOf(st, gx, gy);
    st.log.push(sel.name + ' moves to (' + gx + ',' + gy + '); mirror tile (' +
      m.x + ',' + m.y + ') — check who stands there before firing.');
    draw(st);
  }
});

document.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === '1' || k === '2' || k === '3') decide(Number(k));
  else if (k === 'e') { snapshot(); endRound(st); st.screen = 'battle'; draw(st); }
  else if (k === 'c') { st.screen = 'codex'; draw(st); }
  else if (k === 'm') { st.screen = 'ledger'; draw(st); }
  else if (k === 'escape') { st.screen = 'battle'; draw(st); }
  else if (k === 'u' && undoStack.length) {
    st = JSON.parse(undoStack.pop()); draw(st);
  } else if (k === 'tab') {
    ev.preventDefault();
    const heroes = st.units.filter(u => u.side === 'hero' && !u.dead);
    const i = heroes.findIndex(u => u.id === st.selected);
    st.selected = heroes[(i + 1) % heroes.length].id;
    draw(st);
  }
});

draw(st);
