// game-state.js — the rules of the hunt. Owns the current plate, which lies
// have been found, the clock, hints, streak and score, and answers the one
// question input asks: "was that click a difference?" Drawing lives elsewhere.

import { PLATES, twinObjects, diffSpots, TOTAL_DIFFERENCES } from './atlas-scenes.js';
import { RULES, PLATE_CLOCKS } from './config.js';

export class AtlasGame {
  constructor() {
    this.screen = 'title'; // title | playing | plateClear | atlasClear | timeUp
    this.plateIndex = 0;
    this.score = 0;
    this.totalFound = 0;
    this.bestStreak = 0;
    this.unlocked = 1; // plates the player may jump to from the title shelf
    this.message = '';
    this.messageUntil = 0;
    this.loadPlate(0);
  }

  loadPlate(index) {
    this.plateIndex = index;
    this.plate = PLATES[index];
    this.leftObjects = this.plate.objects;
    this.rightObjects = twinObjects(this.plate);
    this.spots = diffSpots(this.plate);
    this.found = new Set();
    this.foundAt = {}; // diff index -> clock time found (for ring pop-in)
    this.hintsLeft = RULES.hintsPerPlate;
    this.hintIndex = null;
    this.hintUntil = 0;
    this.timeLeft = PLATE_CLOCKS[index];
    this.streak = 0;
    this.wrongClicks = 0;
    this.elapsed = 0;
  }

  get remaining() {
    return this.spots.length - this.found.size;
  }

  get plateCount() {
    return PLATES.length;
  }

  startAtlas() {
    this.score = 0;
    this.totalFound = 0;
    this.bestStreak = 0;
    this.loadPlate(0);
    this.screen = 'playing';
    this.say('Five plates, forty lies. Find them all.', 3.2);
  }

  startPlate(index) {
    this.loadPlate(index);
    this.screen = 'playing';
    this.say(`${this.plate.name} — ${this.remaining} lies hide here.`, 3);
  }

  say(text, seconds = 2.6) {
    this.message = text;
    this.messageUntil = this.elapsed + seconds;
  }

  // Advance timers. Returns true when the clock ran out this tick.
  tick(dt) {
    this.elapsed += dt;
    if (this.hintIndex !== null && this.elapsed > this.hintUntil) this.hintIndex = null;
    if (this.screen !== 'playing') return false;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.screen = 'timeUp';
      this.say('The candle guttered out. The lies keep their secrets — this time.', 5);
      return true;
    }
    return false;
  }

  // A click at panel coords (either twin). Returns an outcome object the
  // caller turns into sound and sparkle: {kind: 'found'|'wrong'|'already', ...}
  clickAt(x, y) {
    if (this.screen !== 'playing') return { kind: 'ignored' };
    let nearest = null;
    let nearestDist = Infinity;
    for (const spot of this.spots) {
      const dist = Math.hypot(spot.x - x, spot.y - y);
      if (dist < nearestDist) { nearestDist = dist; nearest = spot; }
    }
    if (nearest && nearestDist <= RULES.clickRadius) {
      if (this.found.has(nearest.index)) return { kind: 'already', spot: nearest };
      return this.registerFind(nearest);
    }
    this.streak = 0;
    this.wrongClicks += 1;
    this.timeLeft = Math.max(0, this.timeLeft - RULES.wrongClickPenaltySeconds);
    this.say(`No lie there — the candle burns ${RULES.wrongClickPenaltySeconds}s shorter.`, 2.2);
    if (this.timeLeft <= 0) {
      this.screen = 'timeUp';
      this.say('The candle guttered out. The lies keep their secrets — this time.', 5);
    }
    return { kind: 'wrong', x, y };
  }

  registerFind(spot) {
    this.found.add(spot.index);
    this.foundAt[spot.index] = this.elapsed;
    this.totalFound += 1;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    const bonus = Math.min(RULES.maxStreakBonus, (this.streak - 1) * RULES.streakBonusPerStep);
    const points = RULES.baseFindPoints + bonus;
    this.score += points;
    if (this.hintIndex === spot.index) this.hintIndex = null;
    if (this.remaining === 0) {
      const clearBonus = Math.round(this.timeLeft) * RULES.plateClearBonusPerSecondLeft;
      this.score += clearBonus;
      this.unlocked = Math.max(this.unlocked, Math.min(PLATES.length, this.plateIndex + 2));
      const last = this.plateIndex === PLATES.length - 1;
      this.screen = last ? 'atlasClear' : 'plateClear';
      this.say(last
        ? `The atlas is true again. Every one of the ${TOTAL_DIFFERENCES} lies, found.`
        : `Plate true! +${clearBonus} for the candle left burning.`, 6);
      return { kind: 'found', spot, points, cleared: true, clearBonus };
    }
    this.say(`${spot.note}  +${points}${this.streak > 1 ? `  (streak x${this.streak})` : ''}`, 3);
    return { kind: 'found', spot, points, cleared: false };
  }

  // Spend a hint: beacon the unfound lie nearest the middle of the plate,
  // so hints feel fair rather than pointing at the slyest corner first.
  useHint() {
    if (this.screen !== 'playing') return null;
    if (this.hintsLeft <= 0) {
      this.say('No hints left on this plate. Trust your eyes.', 2.4);
      return null;
    }
    const unfound = this.spots.filter((s) => !this.found.has(s.index));
    if (!unfound.length) return null;
    unfound.sort((a, b) =>
      Math.hypot(a.x - 280, a.y - 215) - Math.hypot(b.x - 280, b.y - 215));
    this.hintsLeft -= 1;
    this.hintIndex = unfound[0].index;
    this.hintUntil = this.elapsed + 4;
    this.timeLeft = Math.max(0, this.timeLeft - RULES.hintCostSeconds);
    this.say(`The gold ring marks a lie. (−${RULES.hintCostSeconds}s of candle)`, 2.6);
    return this.hintIndex;
  }

  nextPlate() {
    if (this.plateIndex + 1 < PLATES.length) this.startPlate(this.plateIndex + 1);
  }

  // Ages of found rings, for the pop-in animation.
  ringAges() {
    const ages = {};
    for (const index of this.found) ages[index] = this.elapsed - (this.foundAt[index] ?? 0);
    return ages;
  }
}
