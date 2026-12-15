// magnifier.js — the cartographer's lens. Hold M (or toggle it) and a round
// lens follows the pointer over either twin, re-painting that patch of the
// parchment at 1.9x; a ghost lens mirrors it on the other twin so the two
// maps can be compared detail for detail. The lens is clipped, rimmed in
// brass, and never lets a click fall through to the wrong panel.

import { PANEL, RULES, INK } from './config.js';
import { paintPanel } from './map-painter.js';

export class Magnifier {
  constructor() {
    this.enabled = false;
    this.pointer = null; // {x, y} in view coords
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  // Which panel is the pointer over, and where in panel coords?
  locate() {
    if (!this.pointer) return null;
    const { x, y } = this.pointer;
    for (const [side, originX] of [['left', PANEL.leftX], ['right', PANEL.rightX]]) {
      if (x >= originX && x <= originX + PANEL.width && y >= PANEL.top && y <= PANEL.top + PANEL.height) {
        return { side, originX, px: x - originX, py: y - PANEL.top };
      }
    }
    return null;
  }

  draw(ctx, game) {
    if (!this.enabled) return;
    const at = this.locate();
    if (!at) return;
    const otherX = at.side === 'left' ? PANEL.rightX : PANEL.leftX;
    // Ghost lens on the twin first, then the real lens under the pointer.
    this.lens(ctx, game, otherX, at.px, at.py, true);
    this.lens(ctx, game, at.originX, at.px, at.py, false);
  }

  lens(ctx, game, originX, px, py, ghost) {
    const r = RULES.magnifierRadius;
    const zoom = RULES.magnifierZoom;
    const cx = originX + px;
    const cy = PANEL.top + py;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    // Re-paint the whole panel, scaled about the lens centre.
    ctx.translate(cx, cy);
    ctx.scale(zoom, zoom);
    ctx.translate(-cx, -cy);
    const objects = originX === PANEL.leftX ? game.leftObjects : game.rightObjects;
    paintPanel(ctx, game.plate, game.plateIndex, objects, originX, PANEL.top,
      game.found, game.spots, game.ringAges(), game.hintIndex, game.elapsed);
    ctx.restore();
    // Brass rim + handle hint.
    ctx.save();
    ctx.strokeStyle = ghost ? 'rgba(201,151,47,0.65)' : INK.gold;
    ctx.lineWidth = ghost ? 3 : 5;
    ctx.setLineDash(ghost ? [7, 6] : []);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(255,246,221,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, r - 5, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke();
    if (!ghost) {
      ctx.strokeStyle = '#8a5a2b';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.72, cy + r * 0.72);
      ctx.lineTo(cx + r * 1.12, cy + r * 1.12);
      ctx.stroke();
    }
    ctx.restore();
  }
}
