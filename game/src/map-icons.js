// map-icons.js — the atlas's hand-drawn symbol set. Every landmark on every
// plate is one of these little ink icons, drawn procedurally on canvas 2D:
// trees, peaks, towers, ships, whales, compass roses and friends. Each icon
// draws centred on (x, y) at scale s, in colour c, optionally mirrored.

function line(ctx, pts, close = false) {
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  if (close) ctx.closePath();
}

function disc(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) ctx.fill(); else ctx.stroke();
}

const ICONS = {
  tree(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 2.2 * s; ctx.lineCap = 'round';
    line(ctx, [[0, 14 * s], [0, 2 * s]]); ctx.stroke();
    ctx.fillStyle = c;
    disc(ctx, -7 * s, -4 * s, 8 * s, true);
    disc(ctx, 7 * s, -4 * s, 8 * s, true);
    disc(ctx, 0, -12 * s, 9.5 * s, true);
  },
  pine(ctx, s, c) {
    ctx.fillStyle = c;
    for (let i = 0; i < 3; i++) {
      const w = (13 - i * 3.4) * s, y = (12 - i * 9) * s;
      line(ctx, [[-w, y], [w, y], [0, y - 13 * s]], true); ctx.fill();
    }
    ctx.fillRect(-1.6 * s, 12 * s, 3.2 * s, 6 * s);
  },
  peak(ctx, s, c) {
    ctx.fillStyle = c;
    line(ctx, [[-20 * s, 14 * s], [0, -18 * s], [20 * s, 14 * s]], true); ctx.fill();
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[-6.5 * s, -7 * s], [0, -18 * s], [6.5 * s, -7 * s], [2.5 * s, -4.5 * s], [0, -7.5 * s], [-2.5 * s, -4.5 * s]], true); ctx.fill();
    ctx.strokeStyle = 'rgba(61,44,30,.45)'; ctx.lineWidth = 1.6 * s;
    line(ctx, [[0, -18 * s], [3 * s, 14 * s]]); ctx.stroke();
  },
  tower(ctx, s, c) {
    ctx.fillStyle = c;
    ctx.fillRect(-8 * s, -16 * s, 16 * s, 32 * s);
    for (let i = -1; i <= 1; i++) ctx.fillRect((i * 7 - 2.6) * s, -22 * s, 5.2 * s, 7 * s);
    ctx.fillStyle = '#fff6dd';
    ctx.fillRect(-2.4 * s, -8 * s, 4.8 * s, 7 * s);
    line(ctx, [[-3.6 * s, 16 * s], [-3.6 * s, 6 * s], [0, 2.6 * s], [3.6 * s, 6 * s], [3.6 * s, 16 * s]], true); ctx.fill();
  },
  castle(ctx, s, c) {
    ctx.fillStyle = c;
    ctx.fillRect(-20 * s, -6 * s, 40 * s, 22 * s);
    ctx.fillRect(-24 * s, -20 * s, 12 * s, 36 * s);
    ctx.fillRect(12 * s, -20 * s, 12 * s, 36 * s);
    for (const bx of [-24, -17, 12, 19]) ctx.fillRect(bx * s, -26 * s, 5 * s, 7 * s);
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[-5 * s, 16 * s], [-5 * s, 2 * s], [0, -3 * s], [5 * s, 2 * s], [5 * s, 16 * s]], true); ctx.fill();
    ctx.fillRect(-20 * s, -13 * s, 4 * s, 6 * s); ctx.fillRect(16 * s, -13 * s, 4 * s, 6 * s);
  },
  house(ctx, s, c) {
    ctx.fillStyle = '#fff6dd'; ctx.fillRect(-11 * s, -2 * s, 22 * s, 15 * s);
    ctx.strokeStyle = c; ctx.lineWidth = 1.8 * s; ctx.strokeRect(-11 * s, -2 * s, 22 * s, 15 * s);
    ctx.fillStyle = c;
    line(ctx, [[-14 * s, -2 * s], [0, -14 * s], [14 * s, -2 * s]], true); ctx.fill();
    ctx.fillRect(6 * s, -13 * s, 4 * s, 7 * s);
    ctx.fillRect(-3 * s, 4 * s, 6 * s, 9 * s);
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(-9 * s, 2 * s, 4.6 * s, 4.6 * s);
  },
  ship(ctx, s, c) {
    ctx.fillStyle = c;
    line(ctx, [[-19 * s, 8 * s], [19 * s, 8 * s], [13 * s, 17 * s], [-12 * s, 17 * s]], true); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 2.2 * s; ctx.lineCap = 'round';
    line(ctx, [[0, 8 * s], [0, -20 * s]]); ctx.stroke();
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[1.5 * s, -19 * s], [1.5 * s, 4 * s], [15 * s, 4 * s]], true); ctx.fill();
    ctx.strokeStyle = 'rgba(61,44,30,.5)'; ctx.lineWidth = 1.3 * s; ctx.stroke();
    ctx.fillStyle = c;
    line(ctx, [[-1.5 * s, -15 * s], [-1.5 * s, 4 * s], [-12 * s, 4 * s]], true); ctx.fill();
    line(ctx, [[0, -20 * s], [10 * s, -17.5 * s], [0, -15 * s]], true); ctx.fill();
  },
  boat(ctx, s, c) {
    ctx.fillStyle = c;
    line(ctx, [[-14 * s, 6 * s], [14 * s, 6 * s], [9 * s, 13 * s], [-9 * s, 13 * s]], true); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 2 * s;
    line(ctx, [[0, 6 * s], [0, -13 * s]]); ctx.stroke();
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[1.5 * s, -12 * s], [1.5 * s, 3 * s], [11 * s, 3 * s]], true); ctx.fill();
  },
  whale(ctx, s, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-22 * s, 4 * s);
    ctx.quadraticCurveTo(-10 * s, -12 * s, 8 * s, -10 * s);
    ctx.quadraticCurveTo(20 * s, -8 * s, 22 * s, 2 * s);
    ctx.lineTo(28 * s, -8 * s); ctx.lineTo(29 * s, 3 * s); ctx.lineTo(22 * s, 6 * s);
    ctx.quadraticCurveTo(4 * s, 13 * s, -12 * s, 10 * s);
    ctx.quadraticCurveTo(-20 * s, 9 * s, -22 * s, 4 * s);
    ctx.fill();
    ctx.fillStyle = '#fff6dd'; disc(ctx, -14 * s, -1 * s, 2 * s, true);
    ctx.strokeStyle = c; ctx.lineWidth = 2 * s; ctx.lineCap = 'round';
    for (const dx of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(dx * s - 4 * s, -11 * s);
      ctx.quadraticCurveTo(dx * s - 6 * s, -19 * s, dx * s - 10 * s, -21 * s);
      ctx.stroke();
    }
  },
  serpent(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-24 * s, 10 * s);
    ctx.quadraticCurveTo(-14 * s, -12 * s, -2 * s, 8 * s);
    ctx.quadraticCurveTo(8 * s, -14 * s, 18 * s, -6 * s);
    ctx.stroke();
    ctx.fillStyle = c; disc(ctx, 21 * s, -7 * s, 5.5 * s, true);
    line(ctx, [[19 * s, -12 * s], [24 * s, -19 * s], [26 * s, -11 * s]], true); ctx.fill();
    ctx.fillStyle = '#fff6dd'; disc(ctx, 22.5 * s, -8.5 * s, 1.4 * s, true);
  },
  compass(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 1.8 * s;
    disc(ctx, 0, 0, 17 * s, false);
    disc(ctx, 0, 0, 12.5 * s, false);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, long = i % 2 === 0;
      const r = (long ? 16 : 10) * s, w = 3.2 * s;
      ctx.fillStyle = i % 2 === 0 ? c : '#fff6dd';
      line(ctx, [
        [Math.cos(a) * r, Math.sin(a) * r],
        [Math.cos(a + Math.PI / 2) * w, Math.sin(a + Math.PI / 2) * w],
        [Math.cos(a - Math.PI / 2) * w, Math.sin(a - Math.PI / 2) * w],
      ], true); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = c; disc(ctx, 0, 0, 2.6 * s, true);
    ctx.font = `bold ${11 * s}px Georgia, serif`; ctx.textAlign = 'center';
    ctx.fillText('N', 0, -20 * s);
  },
  lighthouse(ctx, s, c) {
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[-7 * s, 18 * s], [-4.5 * s, -12 * s], [4.5 * s, -12 * s], [7 * s, 18 * s]], true); ctx.fill();
    ctx.fillStyle = c;
    line(ctx, [[-6.2 * s, 6 * s], [6.2 * s, 6 * s], [5.4 * s, -3 * s], [-5.4 * s, -3 * s]], true); ctx.fill();
    ctx.fillRect(-5.5 * s, -18 * s, 11 * s, 6 * s);
    line(ctx, [[-6.5 * s, -18 * s], [0, -25 * s], [6.5 * s, -18 * s]], true); ctx.fill();
    ctx.fillStyle = '#f2c14e'; disc(ctx, 0, -15 * s, 2.6 * s, true);
    ctx.strokeStyle = 'rgba(242,193,78,.75)'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
    line(ctx, [[7 * s, -15 * s], [20 * s, -20 * s]]); ctx.stroke();
    line(ctx, [[-7 * s, -15 * s], [-20 * s, -20 * s]]); ctx.stroke();
  },
  windmill(ctx, s, c) {
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[-8 * s, 18 * s], [-4 * s, -8 * s], [4 * s, -8 * s], [8 * s, 18 * s]], true); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 1.7 * s; ctx.stroke();
    ctx.fillStyle = c;
    line(ctx, [[-5.5 * s, -8 * s], [0, -15 * s], [5.5 * s, -8 * s]], true); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      line(ctx, [[0, -11 * s], [Math.cos(a) * 17 * s, -11 * s + Math.sin(a) * 17 * s]]); ctx.stroke();
    }
    ctx.fillRect(-2.6 * s, 9 * s, 5.2 * s, 9 * s);
  },
  bridge(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 12 * s, 20 * s, Math.PI, 0); ctx.stroke();
    ctx.lineWidth = 2 * s;
    line(ctx, [[-22 * s, 12 * s], [22 * s, 12 * s]]); ctx.stroke();
    for (const dx of [-14, -7, 0, 7, 14]) {
      const top = 12 * s - Math.sqrt(Math.max(0, 400 - dx * dx)) * s;
      line(ctx, [[dx * s, 12 * s], [dx * s, top]]); ctx.stroke();
    }
  },
  sun(ctx, s, c) {
    ctx.fillStyle = c; disc(ctx, 0, 0, 11 * s, true);
    ctx.strokeStyle = c; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, [[Math.cos(a) * 14.5 * s, Math.sin(a) * 14.5 * s], [Math.cos(a) * 20 * s, Math.sin(a) * 20 * s]]); ctx.stroke();
    }
    ctx.fillStyle = '#fff6dd';
    disc(ctx, -3.6 * s, -1.5 * s, 1.5 * s, true); disc(ctx, 3.6 * s, -1.5 * s, 1.5 * s, true);
    ctx.strokeStyle = '#fff6dd'; ctx.lineWidth = 1.8 * s;
    ctx.beginPath(); ctx.arc(0, 1.5 * s, 5 * s, 0.25, Math.PI - 0.25); ctx.stroke();
  },
  moon(ctx, s, c) {
    // Crescent as a single path (outer arc + inner arc) so it never punches
    // a hole in the parchment beneath.
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(0, 0, 14 * s, Math.PI * 0.36, Math.PI * 1.64);
    ctx.arc(6.5 * s, -2.5 * s, 11.5 * s, Math.PI * 1.52, Math.PI * 0.48, true);
    ctx.closePath(); ctx.fill();
  },
  bird(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-7 * s, 0, 7 * s, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.beginPath(); ctx.arc(7 * s, 0, 7 * s, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  },
  star(ctx, s, c) {
    ctx.fillStyle = c;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = (i % 2 === 0 ? 11 : 4.6) * s;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    line(ctx, pts, true); ctx.fill();
  },
  flag(ctx, s, c) {
    ctx.strokeStyle = '#3d2c1e'; ctx.lineWidth = 2.2 * s; ctx.lineCap = 'round';
    line(ctx, [[0, 16 * s], [0, -16 * s]]); ctx.stroke();
    ctx.fillStyle = c;
    line(ctx, [[0, -16 * s], [17 * s, -11.5 * s], [0, -7 * s]], true); ctx.fill();
  },
  cactus(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineCap = 'round';
    ctx.lineWidth = 7 * s; line(ctx, [[0, 16 * s], [0, -14 * s]]); ctx.stroke();
    ctx.lineWidth = 5.4 * s;
    ctx.beginPath(); ctx.moveTo(-2 * s, -2 * s); ctx.lineTo(-11 * s, -2 * s); ctx.lineTo(-11 * s, -11 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2 * s, 3 * s); ctx.lineTo(11 * s, 3 * s); ctx.lineTo(11 * s, -6 * s); ctx.stroke();
    ctx.fillStyle = '#e2703a'; disc(ctx, 0, -17 * s, 3.4 * s, true);
  },
  tent(ctx, s, c) {
    ctx.fillStyle = c;
    line(ctx, [[-17 * s, 13 * s], [0, -13 * s], [17 * s, 13 * s]], true); ctx.fill();
    ctx.fillStyle = '#fff6dd';
    line(ctx, [[-6 * s, 13 * s], [0, -2 * s], [6 * s, 13 * s]], true); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 2 * s;
    line(ctx, [[0, -13 * s], [0, -19 * s]]); ctx.stroke();
  },
  anchor(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
    disc(ctx, 0, -13 * s, 4.4 * s, false);
    line(ctx, [[0, -8 * s], [0, 15 * s]]); ctx.stroke();
    line(ctx, [[-9 * s, -4 * s], [9 * s, -4 * s]]); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 2 * s, 13 * s, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
    ctx.fillStyle = c;
    line(ctx, [[-13 * s, 5 * s], [-17 * s, -3 * s], [-8 * s, -1 * s]], true); ctx.fill();
    line(ctx, [[13 * s, 5 * s], [17 * s, -3 * s], [8 * s, -1 * s]], true); ctx.fill();
  },
  barrel(ctx, s, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-9 * s, -12 * s); ctx.lineTo(9 * s, -12 * s);
    ctx.quadraticCurveTo(13 * s, 0, 9 * s, 13 * s); ctx.lineTo(-9 * s, 13 * s);
    ctx.quadraticCurveTo(-13 * s, 0, -9 * s, -12 * s); ctx.fill();
    ctx.strokeStyle = '#fff6dd'; ctx.lineWidth = 2 * s;
    line(ctx, [[-10.6 * s, -5 * s], [10.6 * s, -5 * s]]); ctx.stroke();
    line(ctx, [[-10.6 * s, 6 * s], [10.6 * s, 6 * s]]); ctx.stroke();
  },
  rock(ctx, s, c) {
    ctx.fillStyle = c;
    line(ctx, [[-15 * s, 10 * s], [-10 * s, -6 * s], [1 * s, -12 * s], [13 * s, -4 * s], [15 * s, 10 * s]], true); ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,221,.65)'; ctx.lineWidth = 1.7 * s;
    line(ctx, [[-10 * s, -6 * s], [0, 2 * s], [13 * s, -4 * s]]); ctx.stroke();
  },
  igloo(ctx, s, c) {
    ctx.fillStyle = '#fff6dd';
    ctx.beginPath(); ctx.arc(0, 12 * s, 19 * s, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 1.8 * s; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 12 * s, 12.5 * s, Math.PI, 0); ctx.stroke();
    line(ctx, [[-19 * s, 12 * s], [19 * s, 12 * s]]); ctx.stroke();
    ctx.fillStyle = c;
    line(ctx, [[-5 * s, 12 * s], [-5 * s, 3 * s], [0, -1 * s], [5 * s, 3 * s], [5 * s, 12 * s]], true); ctx.fill();
  },
  palm(ctx, s, c) {
    ctx.strokeStyle = c; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 17 * s); ctx.quadraticCurveTo(3 * s, 2 * s, 7 * s, -8 * s); ctx.stroke();
    ctx.lineWidth = 2.6 * s;
    for (const a of [-2.7, -2.0, -1.35, -0.65, -0.1]) {
      ctx.beginPath();
      ctx.moveTo(7 * s, -8 * s);
      ctx.quadraticCurveTo(7 * s + Math.cos(a) * 12 * s, -8 * s + Math.sin(a) * 12 * s - 4 * s,
        7 * s + Math.cos(a) * 19 * s, -8 * s + Math.sin(a) * 19 * s + 3 * s);
      ctx.stroke();
    }
    ctx.fillStyle = '#8a5a2b';
    disc(ctx, 4.5 * s, -6 * s, 2.8 * s, true); disc(ctx, 9.5 * s, -6 * s, 2.8 * s, true);
  },
  church(ctx, s, c) {
    ctx.fillStyle = '#fff6dd'; ctx.fillRect(-13 * s, -4 * s, 26 * s, 19 * s);
    ctx.strokeStyle = c; ctx.lineWidth = 1.8 * s; ctx.strokeRect(-13 * s, -4 * s, 26 * s, 19 * s);
    ctx.fillStyle = c;
    line(ctx, [[-15 * s, -4 * s], [0, -15 * s], [15 * s, -4 * s]], true); ctx.fill();
    ctx.fillRect(-3.4 * s, -24 * s, 6.8 * s, 10 * s);
    line(ctx, [[-4.6 * s, -24 * s], [0, -31 * s], [4.6 * s, -24 * s]], true); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 2 * s;
    line(ctx, [[0, -38 * s], [0, -31 * s]]); ctx.stroke();
    line(ctx, [[-3.4 * s, -35.5 * s], [3.4 * s, -35.5 * s]]); ctx.stroke();
    ctx.fillStyle = c;
    line(ctx, [[-3.4 * s, 15 * s], [-3.4 * s, 5 * s], [0, 1.6 * s], [3.4 * s, 5 * s], [3.4 * s, 15 * s]], true); ctx.fill();
  },
  label(ctx, s, c, obj) {
    ctx.fillStyle = c;
    ctx.font = `italic bold ${15 * s}px Georgia, 'Times New Roman', serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(obj.text || '', 0, 0);
    ctx.textBaseline = 'alphabetic';
  },
};

// Draw one landmark object {kind, x, y, s, c, flip, text} at panel coords.
export function drawIcon(ctx, obj) {
  const draw = ICONS[obj.kind];
  if (!draw) return;
  ctx.save();
  ctx.translate(obj.x, obj.y);
  if (obj.flip) ctx.scale(-1, 1);
  draw(ctx, obj.s || 1, obj.c || '#3d2c1e', obj);
  ctx.restore();
}

export const ICON_KINDS = Object.keys(ICONS);
