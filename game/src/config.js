// config.js — every tuning knob for The Cartographer's Atlas in one place:
// canvas geometry, panel layout, scoring, penalties and the difficulty curve.
// Nothing here draws or mutates state; other modules read these constants.

export const VIEW = { width: 1280, height: 800 };

// The two twin maps. Both panels share one coordinate space (560x430) so a
// difference found on either side marks the same spot on both.
export const PANEL = { width: 560, height: 430, top: 176, leftX: 48, rightX: 672 };

export const RULES = {
  hintsPerPlate: 3,
  wrongClickPenaltySeconds: 8,
  hintCostSeconds: 5,
  baseFindPoints: 100,
  streakBonusPerStep: 25,
  maxStreakBonus: 200,
  plateClearBonusPerSecondLeft: 4,
  clickRadius: 36,          // generous: icons are small, fairness beats precision
  magnifierRadius: 92,
  magnifierZoom: 1.9,
};

// Difficulty rises plate by plate: the clock tightens and the mutations get
// subtler (see atlas-scenes.js), while hints stay at three.
export const PLATE_CLOCKS = [210, 195, 180, 165, 150];

export const KEYS = {
  hint: ['h', 'H'],
  magnifier: ['m', 'M'],
  pause: ['p', 'P'],
  restart: ['r', 'R'],
  confirm: ['Enter', ' '],
};

export const INK = {
  parchment: '#f3e5c3',
  parchmentDark: '#e6d2a4',
  ink: '#3d2c1e',
  inkSoft: '#6b543c',
  red: '#b23a2e',
  gold: '#c9972f',
  teal: '#1f6f6b',
  night: '#17233b',
  cream: '#fff6dd',
};
