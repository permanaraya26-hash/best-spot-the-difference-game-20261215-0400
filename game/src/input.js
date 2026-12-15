// input.js — mouse and keyboard, translated into game intentions. It owns
// the pointer position, the keyboard reticle, and hit-testing for panels and
// HUD buttons; main.js decides what each intention does.

import { VIEW, PANEL, KEYS } from './config.js';
import { BUTTONS, shelfHit } from './hud.js';

export class Input {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.hooks = hooks; // {onPanelClick, onButton, onAnyClick, onKey}
    this.pointer = { x: -100, y: -100 };
    this.reticle = { x: PANEL.rightX + 280, y: PANEL.top + 215, visible: false };

    canvas.addEventListener('pointermove', (e) => {
      this.pointer = this.toView(e);
      this.reticle.visible = false;
    });
    canvas.addEventListener('pointerdown', (e) => {
      const p = this.toView(e);
      this.pointer = p;
      this.handlePress(p.x, p.y);
    });
    window.addEventListener('keydown', (e) => this.handleKey(e));
  }

  toView(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * VIEW.width,
      y: ((e.clientY - rect.top) / rect.height) * VIEW.height,
    };
  }

  panelAt(x, y) {
    for (const [side, originX] of [['left', PANEL.leftX], ['right', PANEL.rightX]]) {
      if (x >= originX && x <= originX + PANEL.width && y >= PANEL.top && y <= PANEL.top + PANEL.height) {
        return { side, px: x - originX, py: y - PANEL.top };
      }
    }
    return null;
  }

  handlePress(x, y) {
    const shelf = shelfHit(x, y, this.hooks.game());
    if (this.hooks.game().screen === 'title' && shelf !== null) {
      this.hooks.onShelfPlate(shelf);
      return;
    }
    for (const b of BUTTONS) {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        this.hooks.onButton(b.id);
        return;
      }
    }
    const panel = this.panelAt(x, y);
    if (panel) {
      this.hooks.onPanelClick(panel.px, panel.py, panel.side);
      return;
    }
    this.hooks.onAnyClick(x, y);
  }

  handleKey(e) {
    const step = e.shiftKey ? 28 : 13;
    const arrows = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (arrows[e.key]) {
      e.preventDefault();
      this.reticle.visible = true;
      this.reticle.x = clamp(this.reticle.x + arrows[e.key][0], 20, VIEW.width - 20);
      this.reticle.y = clamp(this.reticle.y + arrows[e.key][1], 150, 640);
      this.pointer = { x: this.reticle.x, y: this.reticle.y };
      return;
    }
    if (KEYS.confirm.includes(e.key)) {
      e.preventDefault();
      if (this.reticle.visible && this.hooks.game().screen === 'playing') {
        const panel = this.panelAt(this.reticle.x, this.reticle.y);
        if (panel) { this.hooks.onPanelClick(panel.px, panel.py, panel.side); return; }
      }
      this.hooks.onConfirm();
      return;
    }
    if (KEYS.hint.includes(e.key)) this.hooks.onButton('hint');
    else if (KEYS.magnifier.includes(e.key)) this.hooks.onButton('lens');
    else if (KEYS.pause.includes(e.key)) this.hooks.onButton('pause');
    else if (KEYS.restart.includes(e.key)) this.hooks.onButton('restart');
    else if (e.key === 'n' || e.key === 'N') this.hooks.onButton('mute');
  }
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
