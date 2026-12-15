// main.js — The Cartographer's Atlas: wires the state, painter, HUD, lens,
// input and chimes into one candle-lit loop. Also exposes a small debug
// handle (window.__atlas) so play-tests can click real difference spots and
// read the score back — the same spots a player would click.

import { VIEW, PANEL } from './config.js';
import { AtlasGame } from './game-state.js';
import { paintPanel } from './map-painter.js';
import {
  paintDesk, paintHeader, paintPanelLabels, paintButtons,
  paintToast, paintReticle, paintTitle, paintEndScreens, paintPaused,
} from './hud.js';
import { Magnifier } from './magnifier.js';
import { Input } from './input.js';
import * as audio from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const game = new AtlasGame();
const lens = new Magnifier();
let paused = false;
let lastTickSecond = -1;
let shakeUntil = 0; // a wrong click rattles the desk for a beat
const sparkles = []; // {x, y, born} — ink motes where a lie was ringed
const wrongMarks = []; // {px, py, born} — fading red crosses, both twins

function burst(px, py) {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    sparkles.push({
      x: px, y: py,
      vx: Math.cos(a) * (40 + (i % 4) * 22),
      vy: Math.sin(a) * (40 + (i % 3) * 26) - 26,
      born: game.elapsed,
    });
  }
}

function onPanelClick(px, py) {
  if (paused) { paused = false; return; }
  if (game.screen !== 'playing') { onConfirm(); return; }
  const outcome = game.clickAt(px, py);
  if (outcome.kind === 'found') {
    audio.playFind(game.streak);
    burst(PANEL.leftX + outcome.spot.x, PANEL.top + outcome.spot.y);
    burst(PANEL.rightX + outcome.spot.x, PANEL.top + outcome.spot.y);
    if (outcome.cleared) {
      if (game.screen === 'atlasClear') audio.playAtlasClear();
      else audio.playPlateClear();
    } else if (game.remaining === 1) {
      // The last lie on a plate gets its own held-breath moment.
      game.say('One lie left on this plate. It is the sly one.', 3.4);
    }
  } else if (outcome.kind === 'wrong') {
    audio.playWrong();
    wrongMarks.push({ px, py, born: game.elapsed });
    shakeUntil = game.elapsed + 0.32;
  }
  announce();
}

function onButton(id) {
  if (id === 'hint') {
    if (game.useHint() !== null) audio.playHint();
  } else if (id === 'lens') {
    lens.toggle();
  } else if (id === 'pause') {
    if (game.screen === 'playing') paused = !paused;
  } else if (id === 'restart') {
    paused = false;
    game.startPlate(game.plateIndex);
  } else if (id === 'shelf') {
    paused = false;
    game.screen = 'title';
  } else if (id === 'mute') {
    game.say(audio.toggleMute() ? 'Chimes muted. (N to restore)' : 'Chimes restored.', 2);
  }
  announce();
}

function onConfirm() {
  if (paused) { paused = false; return; }
  if (game.screen === 'title') game.startAtlas();
  else if (game.screen === 'plateClear') game.nextPlate();
  else if (game.screen === 'atlasClear') game.startAtlas();
  else if (game.screen === 'timeUp') game.startPlate(game.plateIndex);
  announce();
}

function announce() {
  const el = document.getElementById('status');
  if (el) {
    el.textContent = `${game.plate.name}: ${game.found.size} of ${game.spots.length} differences found, ` +
      `${game.remaining} remaining, score ${game.score}. ${game.message}`;
  }
}

const input = new Input(canvas, {
  game: () => game,
  onPanelClick,
  onButton,
  onConfirm,
  onAnyClick: () => { if (game.screen !== 'playing' || paused) onConfirm(); },
  onShelfPlate: (index) => { game.score = 0; game.totalFound = 0; game.startPlate(index); announce(); },
});

function paintSparkles() {
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const s = sparkles[i];
    const age = game.elapsed - s.born;
    if (age > 0.85) { sparkles.splice(i, 1); continue; }
    const x = s.x + s.vx * age;
    const y = s.y + s.vy * age + 90 * age * age;
    ctx.globalAlpha = 1 - age / 0.85;
    ctx.fillStyle = i % 3 === 0 ? '#b23a2e' : '#c9972f';
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function paintWrongMarks() {
  for (let i = wrongMarks.length - 1; i >= 0; i--) {
    const mark = wrongMarks[i];
    const age = game.elapsed - mark.born;
    if (age > 0.9) { wrongMarks.splice(i, 1); continue; }
    ctx.globalAlpha = 1 - age / 0.9;
    ctx.strokeStyle = '#b23a2e';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (const originX of [PANEL.leftX, PANEL.rightX]) {
      const x = originX + mark.px;
      const y = PANEL.top + mark.py;
      ctx.beginPath();
      ctx.moveTo(x - 11, y - 11); ctx.lineTo(x + 11, y + 11);
      ctx.moveTo(x + 11, y - 11); ctx.lineTo(x - 11, y + 11);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - (frame.last || now)) / 1000);
  frame.last = now;
  if (!paused) {
    const wasPlaying = game.screen === 'playing';
    game.tick(dt);
    // A soft tick in the last ten seconds of candle.
    if (wasPlaying && game.screen === 'playing' && game.timeLeft <= 10) {
      const whole = Math.ceil(game.timeLeft);
      if (whole !== lastTickSecond) { lastTickSecond = whole; audio.playTick(); }
    }
  }

  if (game.screen === 'title') {
    paintTitle(ctx, game, game.elapsed);
    return;
  }

  paintDesk(ctx, game.elapsed);
  // Desk-rattle after a wrong click: the whole scene shudders, then settles.
  const shaking = game.elapsed < shakeUntil;
  if (shaking) {
    const decay = (shakeUntil - game.elapsed) / 0.32;
    ctx.save();
    ctx.translate(Math.sin(game.elapsed * 90) * 5 * decay, Math.cos(game.elapsed * 110) * 3 * decay);
  }
  paintHeader(ctx, game, lens.enabled);
  paintPanelLabels(ctx, game);
  const ages = game.ringAges();
  paintPanel(ctx, game.plate, game.plateIndex, game.leftObjects,
    PANEL.leftX, PANEL.top, game.found, game.spots, ages, game.hintIndex, game.elapsed);
  paintPanel(ctx, game.plate, game.plateIndex, game.rightObjects,
    PANEL.rightX, PANEL.top, game.found, game.spots, ages, game.hintIndex, game.elapsed);
  lens.pointer = input.pointer;
  lens.draw(ctx, game);
  paintWrongMarks();
  paintSparkles();
  if (shaking) ctx.restore();
  paintReticle(ctx, input.reticle);
  // As the candle dies the desk gloom closes in, flickering at the edges —
  // time pressure you can see, not just read.
  if (game.screen === 'playing' && game.timeLeft < 45) {
    const closeness = 1 - game.timeLeft / 45;
    const flicker = 0.9 + 0.1 * Math.sin(game.elapsed * 11) * Math.sin(game.elapsed * 3.7);
    const gloom = ctx.createRadialGradient(640, 400, 340 - closeness * 150, 640, 400, 860);
    gloom.addColorStop(0, 'rgba(8,10,20,0)');
    gloom.addColorStop(1, `rgba(8,10,20,${(0.28 + closeness * 0.42) * flicker})`);
    ctx.fillStyle = gloom;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  }
  paintToast(ctx, game);
  paintButtons(ctx, game, lens.enabled, paused);
  paintEndScreens(ctx, game);
  if (paused) paintPaused(ctx);
}
requestAnimationFrame(frame);
announce();

// Play-test handle: real spots, real state, no shortcuts around the rules.
window.__atlas = {
  game,
  lens,
  spots: () => game.spots.map((s) => ({ ...s, found: game.found.has(s.index) })),
  panelOrigin: (side) => ({ x: side === 'left' ? PANEL.leftX : PANEL.rightX, y: PANEL.top }),
  state: () => ({
    screen: game.screen, plate: game.plateIndex, score: game.score,
    found: game.found.size, remaining: game.remaining,
    hintsLeft: game.hintsLeft, timeLeft: Math.round(game.timeLeft),
    streak: game.streak, wrongClicks: game.wrongClicks,
  }),
};
