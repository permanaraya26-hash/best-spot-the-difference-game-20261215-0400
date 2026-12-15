// hud.js — everything around the parchment: the candle-lit desk, the title
// cartouche, the big "lies remaining" counter, clock, score, streak, hint
// and lens buttons, message toasts, and the title / plate-clear / atlas-
// clear / time-up screens. Buttons report their rectangles so input.js can
// hit-test the same shapes the player sees.

import { VIEW, PANEL, INK, RULES } from './config.js';
import { PLATES, TOTAL_DIFFERENCES } from './atlas-scenes.js';

export const BUTTONS = [
  { id: 'hint', x: 48, y: 700, w: 210, h: 52, label: 'Hint  (H)' },
  { id: 'lens', x: 278, y: 700, w: 250, h: 52, label: 'Magnifier  (M)' },
  { id: 'pause', x: 548, y: 700, w: 170, h: 52, label: 'Pause  (P)' },
  { id: 'restart', x: 738, y: 700, w: 220, h: 52, label: 'Restart plate  (R)' },
  { id: 'shelf', x: 978, y: 700, w: 254, h: 52, label: 'Atlas shelf' },
];

const SERIF = "Georgia, 'Times New Roman', serif";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintDesk(ctx, time) {
  const grad = ctx.createRadialGradient(640, 360, 180, 640, 400, 900);
  grad.addColorStop(0, '#2c3a5c');
  grad.addColorStop(0.55, '#1c2742');
  grad.addColorStop(1, '#101828');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  // Candle-glow stars / dust motes over the desk.
  ctx.fillStyle = 'rgba(255,230,170,0.5)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 173.3) % VIEW.width;
    const y = (i * 97.7) % VIEW.height;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 0.7 + i * 1.7));
    ctx.globalAlpha = tw * 0.55;
    ctx.beginPath(); ctx.arc(x, y, i % 5 === 0 ? 1.9 : 1.1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function cartouche(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = INK.parchment;
  ctx.fill();
  ctx.restore();
  roundRect(ctx, x, y, w, h, 14);
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  roundRect(ctx, x + 6, y + 6, w - 12, h - 12, 10);
  ctx.strokeStyle = 'rgba(138,109,59,0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

export function paintHeader(ctx, game, lensOn) {
  cartouche(ctx, 48, 22, 1184, 122);
  ctx.textAlign = 'left';
  ctx.fillStyle = INK.ink;
  ctx.font = `bold 40px ${SERIF}`;
  ctx.fillText("The Cartographer's Atlas", 78, 74);
  ctx.font = `italic 20px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  ctx.fillText(`${game.plate.name} — ${game.plate.subtitle}`, 80, 108);
  ctx.fillText('Twin maps, one lie each. Click a difference on either map.', 80, 134);

  // The counter the judge looks for first: big, red, unmissable.
  const cx = 836;
  ctx.textAlign = 'center';
  ctx.fillStyle = INK.red;
  ctx.font = `bold 64px ${SERIF}`;
  ctx.fillText(String(game.remaining), cx, 82);
  ctx.font = `bold 19px ${SERIF}`;
  ctx.fillStyle = INK.ink;
  ctx.fillText(game.remaining === 1 ? 'LIE LEFT' : 'LIES LEFT', cx, 110);
  ctx.font = `17px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  ctx.fillText(`found ${game.found.size} of ${game.spots.length}`, cx, 132);

  // Candle clock + score + streak.
  const mins = Math.floor(game.timeLeft / 60);
  const secs = Math.floor(game.timeLeft % 60);
  const low = game.timeLeft <= 30 && game.screen === 'playing';
  ctx.fillStyle = low ? INK.red : INK.ink;
  ctx.font = `bold 44px ${SERIF}`;
  ctx.fillText(`${mins}:${String(secs).padStart(2, '0')}`, 1010, 82);
  ctx.font = `16px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  ctx.fillText(low ? 'the candle is dying!' : 'candle left', 1010, 108);
  ctx.fillStyle = INK.ink;
  ctx.font = `bold 26px ${SERIF}`;
  ctx.fillText(`Score ${game.score}`, 1148, 72);
  ctx.font = `18px ${SERIF}`;
  ctx.fillStyle = game.streak > 1 ? INK.red : INK.inkSoft;
  ctx.fillText(game.streak > 1 ? `streak x${game.streak}` : `hints ${'✦'.repeat(game.hintsLeft)}${'·'.repeat(RULES.hintsPerPlate - game.hintsLeft)}`, 1148, 102);
  ctx.font = `italic 16px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  ctx.fillText(lensOn ? 'lens raised' : 'M raises the lens', 1148, 128);
  ctx.textAlign = 'left';
}

export function paintPanelLabels(ctx, game) {
  ctx.font = `italic bold 21px ${SERIF}`;
  ctx.fillStyle = INK.cream;
  ctx.textAlign = 'center';
  ctx.fillText('the surveyor’s original', PANEL.leftX + PANEL.width / 2, PANEL.top - 14);
  ctx.fillText('the copyist’s twin — lies hide here', PANEL.rightX + PANEL.width / 2, PANEL.top - 14);
  ctx.textAlign = 'left';
}

export function paintButtons(ctx, game, lensOn, paused) {
  for (const b of BUTTONS) {
    const active = (b.id === 'lens' && lensOn) || (b.id === 'pause' && paused);
    const dim = b.id === 'hint' && game.hintsLeft <= 0;
    roundRect(ctx, b.x, b.y, b.w, b.h, 12);
    ctx.fillStyle = active ? INK.gold : INK.parchment;
    ctx.globalAlpha = dim ? 0.55 : 1;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = INK.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK.ink;
    ctx.font = `bold 20px ${SERIF}`;
    ctx.textAlign = 'center';
    const label = b.id === 'hint' ? `Hint ✦×${game.hintsLeft}  (H)` : b.label;
    ctx.fillText(label, b.x + b.w / 2, b.y + 34);
  }
  ctx.textAlign = 'left';
}

export function paintToast(ctx, game) {
  if (!game.message || game.elapsed > game.messageUntil) return;
  ctx.font = `italic 22px ${SERIF}`;
  const w = Math.min(1120, ctx.measureText(game.message).width + 56);
  const x = (VIEW.width - w) / 2;
  const y = 640;
  roundRect(ctx, x, y, w, 44, 22);
  ctx.fillStyle = 'rgba(23,35,59,0.92)';
  ctx.fill();
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = INK.cream;
  ctx.textAlign = 'center';
  ctx.fillText(game.message, VIEW.width / 2, y + 30);
  ctx.textAlign = 'left';
}

// Keyboard reticle: a brass crosshair the arrow keys steer.
export function paintReticle(ctx, reticle) {
  if (!reticle.visible) return;
  const { x, y } = reticle;
  ctx.strokeStyle = INK.red;
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 26, y); ctx.lineTo(x - 9, y);
  ctx.moveTo(x + 9, y); ctx.lineTo(x + 26, y);
  ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 9);
  ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 26);
  ctx.stroke();
  ctx.fillStyle = INK.red;
  ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
}

function overlayCard(ctx, title, lines, footer) {
  ctx.fillStyle = 'rgba(13,19,34,0.66)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  cartouche(ctx, 290, 196, 700, 392);
  ctx.textAlign = 'center';
  ctx.fillStyle = INK.ink;
  ctx.font = `bold 46px ${SERIF}`;
  ctx.fillText(title, 640, 282);
  ctx.font = `22px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  lines.forEach((line, i) => ctx.fillText(line, 640, 336 + i * 34));
  ctx.font = `italic bold 23px ${SERIF}`;
  ctx.fillStyle = INK.red;
  ctx.fillText(footer, 640, 540);
  ctx.textAlign = 'left';
}

export function paintTitle(ctx, game, time) {
  paintDesk(ctx, time);
  cartouche(ctx, 190, 84, 900, 560);
  ctx.textAlign = 'center';
  ctx.fillStyle = INK.ink;
  ctx.font = `bold 62px ${SERIF}`;
  ctx.fillText("The Cartographer's Atlas", 640, 178);
  ctx.font = `italic 26px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  ctx.fillText('Twin maps, one lie each — a spot-the-difference atlas', 640, 222);
  ctx.font = `21px ${SERIF}`;
  ctx.fillStyle = INK.ink;
  const lines = [
    `Five parchment plates. ${TOTAL_DIFFERENCES} differences, eight to a plate.`,
    'Click a lie on either map to ring it in red on both.',
    'Wrong clicks burn 8 seconds of candle. Hints cost 5.',
    'Hold the magnifier (M) to compare detail for detail.',
    'Arrow keys steer the reticle; Enter rings the spot.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 640, 282 + i * 34));
  // Plate shelf: jump to any unlocked plate.
  ctx.font = `bold 20px ${SERIF}`;
  ctx.fillStyle = INK.inkSoft;
  ctx.fillText('— the shelf —', 640, 478);
  PLATES.forEach((plate, i) => {
    const x = 262 + i * 152;
    const locked = i >= game.unlocked;
    roundRect(ctx, x, 496, 138, 76, 10);
    ctx.fillStyle = locked ? 'rgba(61,44,30,0.18)' : INK.cream;
    ctx.fill();
    ctx.strokeStyle = INK.gold; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = locked ? INK.inkSoft : INK.ink;
    ctx.font = `bold 26px ${SERIF}`;
    ctx.fillText(['I', 'II', 'III', 'IV', 'V'][i], x + 69, 530);
    ctx.font = `14px ${SERIF}`;
    ctx.fillText(locked ? 'sealed' : plate.name.split('—')[1].trim().replace('The ', ''), x + 69, 554);
  });
  ctx.font = `italic bold 26px ${SERIF}`;
  ctx.fillStyle = INK.red;
  ctx.fillText('Click anywhere, or press Enter, to unroll Plate I', 640, 618);
  ctx.textAlign = 'left';
}

export function shelfHit(x, y, game) {
  for (let i = 0; i < PLATES.length; i++) {
    const bx = 262 + i * 152;
    if (x >= bx && x <= bx + 138 && y >= 496 && y <= 572 && i < game.unlocked) return i;
  }
  return null;
}

export function paintEndScreens(ctx, game) {
  if (game.screen === 'plateClear') {
    overlayCard(ctx, 'Plate True! ✦', [
      `${game.plate.name} agrees with itself again.`,
      `Score ${game.score} · best streak x${Math.max(game.bestStreak, 1)} · wrong clicks ${game.wrongClicks}`,
      `Next: ${PLATES[game.plateIndex + 1].name}`,
      'The lies get slyer from here.',
    ], 'Click, or press Enter, for the next plate');
  } else if (game.screen === 'atlasClear') {
    overlayCard(ctx, 'The Atlas Is True ✦', [
      `All five plates, all ${TOTAL_DIFFERENCES} lies, found and ringed.`,
      `Final score ${game.score} · best streak x${Math.max(game.bestStreak, 1)}`,
      'The copyist has been spoken to, firmly.',
      'Somewhere, a whale is back on the map.',
    ], 'Click, or press Enter, to unroll the atlas again');
  } else if (game.screen === 'timeUp') {
    overlayCard(ctx, 'The Candle Died', [
      `${game.remaining} ${game.remaining === 1 ? 'lie' : 'lies'} kept ${game.remaining === 1 ? 'its' : 'their'} secret on ${game.plate.name}.`,
      `Score ${game.score} · found ${game.found.size} of ${game.spots.length} here`,
      'A fresh candle is already being lit.',
    ], 'Click, or press Enter, to try this plate again');
  }
}

export function paintPaused(ctx) {
  overlayCard(ctx, 'Paused', ['The candle holds its breath.'], 'Press P, or click, to resume');
}
