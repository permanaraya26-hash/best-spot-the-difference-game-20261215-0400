// map-painter.js — paints one parchment plate: sea, graticule, coastline,
// the dashed survey route, every landmark, the gilt frame, and the red
// cartographer's rings around differences already found. Pure drawing: it
// reads state, never changes it. Decoration is seeded per plate so both
// twins carry identical waves and speckles — only the lies differ.

import { PANEL, INK } from './config.js';
import { drawIcon } from './map-icons.js';

// Tiny deterministic PRNG so decorative marks match on both panels.
function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function blobPath(ctx, [x, y, rx, ry, rot]) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
}

function paintSea(ctx, plate, seed) {
  const { palette } = plate;
  ctx.fillStyle = palette.sea;
  ctx.fillRect(0, 0, PANEL.width, PANEL.height);
  // Graticule: the faint latitude/longitude ruling of an old chart.
  ctx.strokeStyle = 'rgba(61,44,30,0.13)';
  ctx.lineWidth = 1;
  for (let x = 40; x < PANEL.width; x += 56) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, PANEL.height); ctx.stroke();
  }
  for (let y = 40; y < PANEL.height; y += 56) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PANEL.width, y); ctx.stroke();
  }
  // Wavelets, identical on both twins.
  const rand = seeded(seed * 7919 + 13);
  ctx.strokeStyle = palette.seaInk;
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = 18 + rand() * (PANEL.width - 36);
    const y = 16 + rand() * (PANEL.height - 32);
    const w = 7 + rand() * 7;
    ctx.beginPath();
    ctx.arc(x - w / 2, y, w / 2, Math.PI * 1.1, Math.PI * 1.9);
    ctx.arc(x + w / 2, y, w / 2, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
}

function paintLand(ctx, plate, seed) {
  const { palette } = plate;
  // Coastline shadow, then land, then a paler inner contour.
  for (const blob of plate.land) {
    blobPath(ctx, [blob[0], blob[1] + 5, blob[2], blob[3], blob[4]]);
    ctx.fillStyle = 'rgba(61,44,30,0.18)';
    ctx.fill();
  }
  for (const blob of plate.land) {
    blobPath(ctx, blob);
    ctx.fillStyle = palette.land;
    ctx.fill();
    ctx.strokeStyle = palette.landEdge;
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }
  for (const blob of plate.land) {
    blobPath(ctx, [blob[0], blob[1], blob[2] * 0.82, blob[3] * 0.82, blob[4]]);
    ctx.strokeStyle = 'rgba(138,109,59,0.35)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Coast hatching: short ink ticks just outside each shoreline, the way
  // old charts shade the water's edge.
  ctx.strokeStyle = 'rgba(61,44,30,0.4)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  for (const [x, y, rx, ry, rot] of plate.land) {
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2;
      const px = x + Math.cos(a) * rx * Math.cos(rot) - Math.sin(a) * ry * Math.sin(rot);
      const py = y + Math.cos(a) * rx * Math.sin(rot) + Math.sin(a) * ry * Math.cos(rot);
      const nx = Math.cos(a + rot), ny = Math.sin(a + rot);
      ctx.beginPath();
      ctx.moveTo(px + nx * 3, py + ny * 3);
      ctx.lineTo(px + nx * 9, py + ny * 9);
      ctx.stroke();
    }
  }
  // Hill shading speckles, clipped to the land so none drift onto the sea.
  const rand = seeded(seed * 104729 + 7);
  ctx.save();
  ctx.beginPath();
  for (const blob of plate.land) {
    ctx.ellipse(blob[0], blob[1], blob[2], blob[3], blob[4], 0, Math.PI * 2);
  }
  ctx.clip();
  ctx.fillStyle = palette.hill;
  for (let i = 0; i < 110; i++) {
    const x = 14 + rand() * (PANEL.width - 28);
    const y = 14 + rand() * (PANEL.height - 28);
    ctx.beginPath();
    ctx.ellipse(x, y, 5 + rand() * 11, 3 + rand() * 5, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintRoute(ctx, plate) {
  if (!plate.route || plate.route.length < 2) return;
  ctx.strokeStyle = 'rgba(178,58,46,0.72)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 7]);
  ctx.lineCap = 'round';
  ctx.beginPath();
  plate.route.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [x, y] of plate.route) {
    ctx.fillStyle = INK.cream;
    ctx.beginPath(); ctx.arc(x, y, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK.red; ctx.lineWidth = 2; ctx.stroke();
  }
}

function paintFrame(ctx) {
  ctx.strokeStyle = INK.ink;
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, PANEL.width - 3, PANEL.height - 3);
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(8, 8, PANEL.width - 16, PANEL.height - 16);
  // Corner flourishes.
  ctx.fillStyle = INK.gold;
  for (const [x, y] of [[8, 8], [PANEL.width - 8, 8], [8, PANEL.height - 8], [PANEL.width - 8, PANEL.height - 8]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.fillRect(-4.5, -4.5, 9, 9);
    ctx.restore();
  }
}

// The satisfying red ring, drawn with a slight hand-inked wobble and a
// pop-in scale driven by `age` (seconds since found).
export function paintFoundRing(ctx, x, y, age = 1) {
  const pop = age >= 0.35 ? 1 : 1.55 - (age / 0.35) * 0.55;
  const r = 30 * pop;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = INK.red;
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const wobble = 1 + Math.sin(a * 3 + x) * 0.045;
    const px = Math.cos(a) * r * wobble;
    const py = Math.sin(a) * r * 0.92 * wobble;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(178,58,46,0.35)';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, r + 3, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

// A pulsing hint beacon over one unfound lie.
export function paintHintBeacon(ctx, x, y, time) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 5);
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = `rgba(201,151,47,${0.55 + pulse * 0.45})`;
  ctx.lineWidth = 3.4;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -time * 26;
  ctx.beginPath(); ctx.arc(0, 0, 38 + pulse * 7, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = INK.gold;
  ctx.beginPath(); ctx.arc(0, -52 - pulse * 5, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Paint a whole panel at (originX, originY). `found` holds diff indices,
// `spots` their positions, `ages` seconds since each was found.
export function paintPanel(ctx, plate, plateIndex, objects, originX, originY, found, spots, ages, hintIndex, time) {
  ctx.save();
  ctx.translate(originX, originY);
  ctx.beginPath();
  ctx.rect(0, 0, PANEL.width, PANEL.height);
  ctx.clip();
  paintSea(ctx, plate, plateIndex + 1);
  paintLand(ctx, plate, plateIndex + 1);
  paintRoute(ctx, plate);
  // Landmarks back-to-front; labels float above everything.
  const sorted = [...objects].sort((a, b) => (a.kind === 'label') - (b.kind === 'label') || a.y - b.y);
  for (const obj of sorted) drawIcon(ctx, obj);
  if (hintIndex !== null && spots[hintIndex]) {
    paintHintBeacon(ctx, spots[hintIndex].x, spots[hintIndex].y, time);
  }
  for (const index of found) {
    const spot = spots[index];
    if (spot) paintFoundRing(ctx, spot.x, spot.y, ages[index] ?? 1);
  }
  paintFrame(ctx);
  ctx.restore();
}
