// audio.js — tiny WebAudio chimes, synthesised live: a parchment scratch for
// a find, a low thud for a wrong click, a little harp arpeggio when a plate
// comes true. No audio files, no network. Starts on first user gesture.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export const isMuted = () => muted;

// Pitch climbs with the streak, so a hot run literally sounds brighter.
export function playFind(streak = 1) {
  const step = Math.min(streak - 1, 7);
  const base = 523.25 * Math.pow(2, step / 12);
  tone(base, 0, 0.22, 'triangle', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
}

export function playWrong() {
  tone(146.83, 0, 0.25, 'sawtooth', 0.07);
  tone(110, 0.05, 0.32, 'triangle', 0.12);
}

export function playHint() {
  tone(880, 0, 0.18, 'sine', 0.1);
  tone(1174.66, 0.1, 0.26, 'sine', 0.09);
}

export function playPlateClear() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.16));
}

export function playAtlasClear() {
  [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.16));
}

export function playTick() {
  tone(1567.98, 0, 0.06, 'sine', 0.05);
}
