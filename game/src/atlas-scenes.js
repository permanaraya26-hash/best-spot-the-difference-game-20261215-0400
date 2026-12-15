// atlas-scenes.js — the five plates of the atlas. Each plate is a list of
// landmark objects on a 560x430 parchment, plus eight "lies": mutations the
// right-hand twin carries (a landmark removed, recoloured, moved, mirrored,
// renamed...). Difficulty rises plate by plate — early lies are bold (a whole
// whale gone), late lies are sly (one letter in a label, a flag's colour).

const O = (id, kind, x, y, s = 1, c = '#3d2c1e', extra = {}) => ({ id, kind, x, y, s, c, ...extra });
const D = (note, mut) => ({ note, mut });

const GREEN = '#4a7c43', PINE = '#2e5d4b', BROWN = '#7a4a28', RED = '#b23a2e',
  GOLD = '#c9972f', TEAL = '#1f6f6b', SLATE = '#4c5a6a', SAND = '#c08a3e',
  PLUM = '#6d3b5e', ICE = '#7fa8b8', CREAM = '#fff6dd';

export const PLATES = [
  {
    name: 'Plate I — The Verdant Coast',
    subtitle: 'where the atlas begins, gently',
    palette: { sea: '#bfe0d8', seaInk: '#5f9c92', land: '#e9dcb4', landEdge: '#8a6d3b', hill: '#cfe0ae' },
    land: [[150, 210, 190, 165, -0.2], [330, 130, 150, 95, 0.25], [300, 330, 175, 95, -0.1]],
    route: [[70, 360], [170, 300], [265, 315], [360, 250], [455, 265], [505, 190]],
    objects: [
      O('sun1', 'sun', 492, 62, 1.15, GOLD),
      O('bird1', 'bird', 120, 58, 1, SLATE), O('bird2', 'bird', 168, 82, 0.8, SLATE),
      O('bird3', 'bird', 420, 96, 0.9, SLATE),
      O('peak1', 'peak', 120, 150, 1.25, SLATE), O('peak2', 'peak', 185, 128, 1, '#647687'),
      O('peak3', 'peak', 78, 190, 0.85, '#647687'),
      O('castle1', 'castle', 268, 158, 1.1, BROWN),
      O('flag1', 'flag', 268, 116, 0.9, RED),
      O('tower1', 'tower', 392, 140, 1, BROWN),
      O('house1', 'house', 205, 228, 1, RED), O('house2', 'house', 248, 252, 0.9, TEAL),
      O('house3', 'house', 330, 218, 0.95, PLUM),
      O('church1', 'church', 150, 282, 0.95, BROWN),
      O('windmill1', 'windmill', 430, 215, 1.05, BROWN),
      O('tree1', 'tree', 96, 262, 1, GREEN), O('tree2', 'tree', 300, 292, 0.9, GREEN),
      O('tree3', 'tree', 368, 300, 1.05, '#5d8f4e'), O('tree4', 'tree', 455, 320, 0.9, GREEN),
      O('pine1', 'pine', 222, 168, 0.9, PINE), O('pine2', 'pine', 342, 168, 0.85, PINE),
      O('bridge1', 'bridge', 262, 338, 1, BROWN),
      O('ship1', 'ship', 478, 368, 1.05, BROWN),
      O('boat1', 'boat', 92, 382, 0.9, TEAL),
      O('whale1', 'whale', 392, 382, 1, TEAL),
      O('lighthouse1', 'lighthouse', 512, 268, 1, RED),
      O('compass1', 'compass', 66, 330, 0.95, BROWN),
      O('barrel1', 'barrel', 180, 330, 0.85, BROWN),
      O('labelSea', 'label', 468, 140, 1.05, TEAL, { text: 'the Quiet Sea' }),
      O('labelTown', 'label', 268, 196, 0.95, BROWN, { text: 'Port Bramble' }),
    ],
    diffs: [
      D('The whale has slipped off the right-hand map.', { type: 'remove', id: 'whale1' }),
      D('The castle flag changed its colours.', { type: 'recolor', id: 'flag1', c: TEAL }),
      D('One gull fewer over the coast.', { type: 'remove', id: 'bird2' }),
      D('The windmill grew in the telling.', { type: 'resize', id: 'windmill1', scale: 1.45 }),
      D('A barrel appeared by the church road.', { type: 'add', obj: O('barrel2', 'barrel', 132, 330, 0.85, BROWN) }),
      D('The little boat now sails the other way.', { type: 'flip', id: 'boat1' }),
      D('The sun is blushing.', { type: 'recolor', id: 'sun1', c: '#e2703a' }),
      D('Port Bramble was renamed in secret.', { type: 'relabel', id: 'labelTown', text: 'Port Brambel' }),
    ],
  },
  {
    name: 'Plate II — The Ember Desert',
    subtitle: 'hot ink, hotter tempers',
    palette: { sea: '#f0d9ae', seaInk: '#c49a5b', land: '#f4e3ba', landEdge: '#a8793a', hill: '#eec98f' },
    land: [[280, 215, 265, 190, 0.05], [120, 110, 130, 80, -0.3], [450, 330, 140, 85, 0.2]],
    route: [[60, 380], [150, 320], [235, 335], [320, 275], [410, 290], [500, 230]],
    objects: [
      O('sun2', 'sun', 78, 66, 1.3, '#e2703a'),
      O('bird4', 'bird', 470, 60, 0.9, BROWN), O('bird5', 'bird', 512, 88, 0.75, BROWN),
      O('peak4', 'peak', 452, 150, 1.2, '#9a5a34'), O('peak5', 'peak', 505, 178, 0.9, '#b06a3c'),
      O('tower2', 'tower', 150, 140, 1.05, SAND),
      O('tent1', 'tent', 252, 196, 1, RED), O('tent2', 'tent', 302, 218, 0.9, TEAL),
      O('tent3', 'tent', 212, 232, 0.85, PLUM),
      O('cactus1', 'cactus', 96, 240, 1, GREEN), O('cactus2', 'cactus', 368, 160, 0.9, GREEN),
      O('cactus3', 'cactus', 428, 262, 1.05, '#5d8f4e'), O('cactus4', 'cactus', 168, 300, 0.8, GREEN),
      O('rock1', 'rock', 330, 118, 1, '#9a7a55'), O('rock2', 'rock', 112, 332, 0.9, '#9a7a55'),
      O('rock3', 'rock', 478, 330, 1.05, '#8a6a48'),
      O('palm1', 'palm', 268, 300, 1, GREEN), O('palm2', 'palm', 300, 306, 0.85, '#5d8f4e'),
      O('house4', 'house', 392, 210, 0.95, RED),
      O('flag2', 'flag', 150, 102, 0.9, GOLD),
      O('barrel3', 'barrel', 232, 262, 0.85, BROWN), O('barrel4', 'barrel', 258, 268, 0.8, BROWN),
      O('anchor2', 'anchor', 512, 392, 0.9, SLATE),
      O('compass2', 'compass', 500, 120, 0.9, BROWN),
      O('star2', 'star', 210, 84, 0.9, GOLD),
      O('labelDesert', 'label', 280, 92, 1.1, '#9a5a34', { text: 'the Ember Waste' }),
      O('labelOasis', 'label', 282, 344, 0.95, TEAL, { text: 'Oasis of Bells' }),
    ],
    diffs: [
      D('A tent vanished from the camp.', { type: 'remove', id: 'tent2' }),
      D('The tower flag turned red.', { type: 'recolor', id: 'flag2', c: RED }),
      D('One more cactus on the dune road.', { type: 'add', obj: O('cactus5', 'cactus', 205, 160, 0.85, GREEN) }),
      D('The oasis palms swapped heights.', { type: 'resize', id: 'palm1', scale: 0.72 }),
      D('A barrel rolled away from the camp.', { type: 'move', id: 'barrel4', dx: -46, dy: -20 }),
      D('The anchor was hauled off the chart.', { type: 'remove', id: 'anchor2' }),
      D('The desert star fell.', { type: 'remove', id: 'star2' }),
      D('The Ember Waste is spelled with a lie.', { type: 'relabel', id: 'labelDesert', text: 'the Ember Waist' }),
    ],
  },
  {
    name: 'Plate III — The Frostfjord',
    subtitle: 'cold water, colder lies',
    palette: { sea: '#c3dbe8', seaInk: '#6d97ad', land: '#eef0e2', landEdge: '#7d8b74', hill: '#dde8d8' },
    land: [[140, 200, 175, 180, 0.15], [420, 190, 165, 175, -0.12], [280, 392, 200, 62, 0]],
    route: [[280, 52], [262, 140], [292, 228], [268, 318], [288, 392]],
    objects: [
      O('moon3', 'moon', 508, 60, 1.1, GOLD),
      O('star3a', 'star', 66, 56, 0.8, GOLD), O('star3b', 'star', 150, 40, 0.65, GOLD),
      O('star3c', 'star', 428, 44, 0.7, GOLD),
      O('peak6', 'peak', 108, 128, 1.3, SLATE), O('peak7', 'peak', 178, 104, 1, '#647687'),
      O('peak8', 'peak', 448, 122, 1.25, SLATE), O('peak9', 'peak', 382, 98, 0.95, '#647687'),
      O('pine3', 'pine', 72, 218, 1, PINE), O('pine4', 'pine', 118, 248, 0.9, PINE),
      O('pine5', 'pine', 470, 226, 1, PINE), O('pine6', 'pine', 424, 256, 0.9, '#3a7057'),
      O('pine7', 'pine', 196, 196, 0.85, PINE), O('pine8', 'pine', 352, 186, 0.85, PINE),
      O('igloo1', 'igloo', 150, 322, 1, ICE), O('igloo2', 'igloo', 408, 326, 0.9, ICE),
      O('house5', 'house', 210, 292, 0.9, RED), O('house6', 'house', 352, 296, 0.9, TEAL),
      O('ship3', 'ship', 280, 168, 1, BROWN),
      O('boat3', 'boat', 252, 282, 0.85, RED),
      O('whale3', 'whale', 318, 356, 0.95, SLATE),
      O('lighthouse3', 'lighthouse', 218, 128, 0.95, RED),
      O('flag3', 'flag', 448, 74, 0.85, TEAL),
      O('rock4', 'rock', 96, 368, 0.9, '#8a97a3'), O('rock5', 'rock', 472, 372, 0.95, '#8a97a3'),
      O('compass3', 'compass', 64, 330, 0.9, SLATE),
      O('labelFjord', 'label', 280, 96, 1.05, SLATE, { text: 'the Frostfjord' }),
      O('labelTown3', 'label', 150, 366, 0.9, BROWN, { text: 'Hush Village' }),
    ],
    diffs: [
      D('The moon shrank behind a cloud of ink.', { type: 'resize', id: 'moon3', scale: 0.68 }),
      D('One pine on the east shore is missing.', { type: 'remove', id: 'pine6' }),
      D('The ship turned about in the fjord.', { type: 'flip', id: 'ship3' }),
      D('A second whale surfaced.', { type: 'add', obj: O('whale3b', 'whale', 238, 356, 0.8, SLATE, { flip: true }) }),
      D('The lighthouse stripes turned teal.', { type: 'recolor', id: 'lighthouse3', c: TEAL }),
      D('Hush Village hushed one letter too many.', { type: 'relabel', id: 'labelTown3', text: 'Hush Vilage' }),
      D('The fjord flag slid down the peak.', { type: 'move', id: 'flag3', dx: -30, dy: 26 }),
      D('A star went out over the west peaks.', { type: 'remove', id: 'star3b' }),
    ],
  },
  {
    name: 'Plate IV — The Coral Reach',
    subtitle: 'here be serpents, and small print',
    palette: { sea: '#a8d8d2', seaInk: '#4f948c', land: '#f2e3b8', landEdge: '#96742f', hill: '#e8d69a' },
    land: [[110, 120, 105, 78, -0.2], [300, 210, 120, 88, 0.15], [468, 118, 95, 70, 0.1],
           [140, 330, 115, 72, 0.12], [440, 330, 120, 76, -0.08]],
    route: [[80, 205], [180, 250], [285, 300], [380, 262], [478, 215]],
    objects: [
      O('sun4', 'sun', 282, 58, 1.1, GOLD),
      O('bird6', 'bird', 96, 52, 0.9, SLATE), O('bird7', 'bird', 452, 52, 0.85, SLATE),
      O('palm3', 'palm', 92, 108, 1, GREEN), O('palm4', 'palm', 132, 128, 0.85, '#5d8f4e'),
      O('palm5', 'palm', 462, 104, 1, GREEN), O('palm6', 'palm', 128, 318, 0.95, GREEN),
      O('palm7', 'palm', 448, 316, 1, '#5d8f4e'), O('palm8', 'palm', 486, 338, 0.8, GREEN),
      O('house7', 'house', 292, 196, 0.95, RED), O('house8', 'house', 334, 222, 0.85, PLUM),
      O('tower4', 'tower', 252, 214, 0.95, BROWN),
      O('flag4', 'flag', 252, 176, 0.85, RED),
      O('ship4', 'ship', 182, 286, 1, BROWN),
      O('boat4', 'boat', 392, 168, 0.9, TEAL),
      O('serpent4', 'serpent', 108, 238, 1, TEAL),
      O('whale4', 'whale', 452, 242, 0.9, SLATE),
      O('anchor4', 'anchor', 282, 356, 0.95, SLATE),
      O('barrel5', 'barrel', 168, 348, 0.85, BROWN), O('barrel6', 'barrel', 404, 352, 0.85, BROWN),
      O('rock6', 'rock', 212, 120, 0.9, '#9a7a55'), O('rock7', 'rock', 352, 330, 0.85, '#9a7a55'),
      O('tent4', 'tent', 300, 262, 0.85, TEAL),
      O('compass4', 'compass', 512, 392, 0.9, BROWN),
      O('star4', 'star', 196, 64, 0.75, GOLD),
      O('labelReach', 'label', 282, 112, 1.05, TEAL, { text: 'the Coral Reach' }),
      O('labelIsle', 'label', 300, 158, 0.9, BROWN, { text: 'Isle of Maps' }),
    ],
    diffs: [
      D('The serpent dived and never resurfaced.', { type: 'remove', id: 'serpent4' }),
      D('One palm on the south-east isle is gone.', { type: 'remove', id: 'palm8' }),
      D('The tower flag turned gold.', { type: 'recolor', id: 'flag4', c: GOLD }),
      D('A barrel appeared on the middle isle.', { type: 'add', obj: O('barrel7', 'barrel', 318, 252, 0.8, BROWN) }),
      D('The little boat sails backwards now.', { type: 'flip', id: 'boat4' }),
      D('The Isle of Maps lost its capital.', { type: 'relabel', id: 'labelIsle', text: 'isle of Maps' }),
      D('The anchor dragged east.', { type: 'move', id: 'anchor4', dx: 36, dy: -6 }),
      D('The sun over the Reach is smaller.', { type: 'resize', id: 'sun4', scale: 0.74 }),
    ],
  },
  {
    name: 'Plate V — The Capital at Dusk',
    subtitle: 'the last plate, the slyest ink',
    palette: { sea: '#8d9bb8', seaInk: '#55648a', land: '#e8d9b8', landEdge: '#7a5c33', hill: '#d9c491' },
    land: [[280, 225, 270, 195, -0.03], [120, 96, 130, 72, -0.25], [455, 105, 120, 68, 0.2]],
    route: [[56, 392], [150, 348], [248, 360], [348, 322], [448, 340], [512, 292]],
    objects: [
      O('moon5', 'moon', 72, 58, 1.15, GOLD),
      O('star5a', 'star', 150, 44, 0.7, CREAM), O('star5b', 'star', 238, 62, 0.6, CREAM),
      O('star5c', 'star', 420, 48, 0.7, CREAM), O('star5d', 'star', 498, 74, 0.6, CREAM),
      O('castle5', 'castle', 280, 150, 1.35, PLUM),
      O('flag5', 'flag', 280, 98, 1, RED),
      O('church5', 'church', 150, 196, 1.05, BROWN),
      O('tower5', 'tower', 412, 190, 1.05, SLATE),
      O('windmill5', 'windmill', 96, 300, 1, BROWN),
      O('house9', 'house', 196, 262, 0.95, RED), O('house10', 'house', 240, 286, 0.9, TEAL),
      O('house11', 'house', 330, 268, 0.95, GOLD), O('house12', 'house', 374, 292, 0.85, PLUM),
      O('house13', 'house', 452, 262, 0.9, RED),
      O('tree5', 'tree', 128, 140, 0.95, GREEN), O('tree6', 'tree', 448, 140, 0.95, GREEN),
      O('tree7', 'tree', 282, 330, 0.9, '#5d8f4e'),
      O('pine9', 'pine', 196, 128, 0.9, PINE), O('pine10', 'pine', 368, 124, 0.9, PINE),
      O('bridge5', 'bridge', 282, 382, 1.05, BROWN),
      O('boat5', 'boat', 150, 388, 0.85, TEAL),
      O('barrel8', 'barrel', 420, 330, 0.85, BROWN),
      O('compass5', 'compass', 512, 170, 0.9, BROWN),
      O('bird8', 'bird', 330, 70, 0.85, SLATE),
      O('labelCapital', 'label', 280, 212, 1.1, PLUM, { text: 'the Capital' }),
      O('labelRiver', 'label', 140, 344, 0.9, TEAL, { text: 'River Sable' }),
    ],
    diffs: [
      D('The castle flag turned plum to match the walls.', { type: 'recolor', id: 'flag5', c: PLUM }),
      D('One dusk star winked out.', { type: 'remove', id: 'star5b' }),
      D('The gold house was painted red.', { type: 'recolor', id: 'house11', c: RED }),
      D('A tree appeared by the bridge.', { type: 'add', obj: O('tree8', 'tree', 336, 352, 0.85, GREEN) }),
      D('The River Sable changed its name.', { type: 'relabel', id: 'labelRiver', text: 'River Stable' }),
      D('The windmill shrank a little.', { type: 'resize', id: 'windmill5', scale: 0.8 }),
      D('The barrel rolled toward the gate.', { type: 'move', id: 'barrel8', dx: -32, dy: 10 }),
      D('The moon is waning faster than it should.', { type: 'resize', id: 'moon5', scale: 0.78 }),
    ],
  },
];

// The right-hand twin: the plate's objects with every lie applied.
export function twinObjects(plate) {
  let objs = plate.objects.map((o) => ({ ...o }));
  for (const { mut } of plate.diffs) {
    if (mut.type === 'remove') objs = objs.filter((o) => o.id !== mut.id);
    else if (mut.type === 'add') objs.push({ ...mut.obj });
    else {
      const target = objs.find((o) => o.id === mut.id);
      if (!target) continue;
      if (mut.type === 'recolor') target.c = mut.c;
      if (mut.type === 'move') { target.x += mut.dx; target.y += mut.dy; }
      if (mut.type === 'resize') target.s = (target.s || 1) * mut.scale;
      if (mut.type === 'flip') target.flip = !target.flip;
      if (mut.type === 'relabel') target.text = mut.text;
    }
  }
  return objs;
}

// Where each lie sits on the parchment, for click tests and markers.
export function diffSpots(plate) {
  return plate.diffs.map(({ note, mut }, index) => {
    let x, y;
    if (mut.type === 'add') { x = mut.obj.x; y = mut.obj.y; }
    else {
      const target = plate.objects.find((o) => o.id === mut.id);
      x = target.x; y = target.y;
      if (mut.type === 'move') { x += mut.dx / 2; y += mut.dy / 2; }
    }
    return { index, note, x, y };
  });
}

export const TOTAL_DIFFERENCES = PLATES.reduce((n, p) => n + p.diffs.length, 0);
