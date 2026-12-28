export const ISLAND = { rx: 170, rz: 138, cz: -4 };
export const GRID_W = 7;
export const GRID_H = 9;
export const CELL = 0.92;

export const BLOCKS = {
  C: { id: 'C', name: 'Hull Plate', cost: 22, weight: 7, hp: 14, desc: 'Riveted frame. Light, cheap, connects modules.' },
  A: { id: 'A', name: 'Armor Plate', cost: 55, weight: 20, hp: 24, armor: 1, desc: 'Reinforced hide. +4% bite resistance (max 40%) and a tougher hull.' },
  E: { id: 'E', name: 'Engine', cost: 140, weight: 24, hp: 12, power: 1, desc: '+Power and acceleration. Adds weight and heat.' },
  F: { id: 'F', name: 'Fuel Tank', cost: 60, weight: 13, hp: 10, fuel: 72, desc: '+72 L of fuel capacity.' },
  W: { id: 'W', name: 'All-Terrain Wheel', cost: 45, weight: 9, hp: 9, wheels: 1, desc: 'More wheels improve steering response. Needs 4+.' },
  S: { id: 'S', name: 'Driver Seat', cost: 45, weight: 6, hp: 8, seats: 1, desc: 'Required. The ranger rides here.' },
  B: { id: 'B', name: 'Battery', cost: 60, weight: 11, hp: 8, battery: 52, desc: '+52 kWh for lights and the tranq turret.' },
  L: { id: 'L', name: 'Searchlight', cost: 45, weight: 4, hp: 5, lights: 1, desc: 'Forward flood lamp. Drains battery when lit in storms.' },
  H: { id: 'H', name: 'Winch', cost: 85, weight: 11, hp: 9, winch: 1, desc: 'Required to haul tranquilized dinosaurs back into their paddock.' },
  M: { id: 'M', name: 'Medical Bay', cost: 90, weight: 9, hp: 9, medical: 1, desc: 'Required to stabilize and evacuate injured guests.' },
  T: { id: 'T', name: 'Tranq Turret', cost: 170, weight: 18, hp: 11, turrets: 1, darts: 4, desc: 'Required. Fires auto-aimed tranquilizer darts. 4 darts, 4s recharge per dart.' },
  R: { id: 'R', name: 'Cooler', cost: 50, weight: 7, hp: 7, coolers: 1, desc: 'Radiator fan. Improves engine cooling.' },
};

export const PALETTE_ORDER = ['C', 'A', 'E', 'F', 'W', 'S', 'B', 'L', 'H', 'M', 'T', 'R'];

export const PRESET_ROWS = [
  '..LHL..',
  '..CAC..',
  '..CEC..',
  '.WSECW.',
  '.WCFCW.',
  '.WCBCW.',
  '..CMC..',
  '..ATA..',
  '..CRC..',
];

export const PRESET = PRESET_ROWS.join('').split('');
export const START_FUNDS = 1900;

export const BLOCK_LABELS = {
  C: 'HULL', A: 'ARMOR', E: 'ENGINE', F: 'FUEL', W: 'WHEEL', S: 'SEAT',
  B: 'BATTERY', L: 'LIGHT', H: 'WINCH', M: 'MED BAY', T: 'TRANQ TURRET', R: 'COOLER',
};

export function computeStats(layout) {
  const s = {
    cost: 0, weight: 0, hp: 0, power: 0, wheels: 0, seats: 0, fuelTanks: 0,
    batteries: 0, lights: 0, winch: 0, medical: 0, turrets: 0, armor: 0, coolers: 0,
    fuelBonus: 0, batteryBonus: 0, dartBonus: 0, counts: {},
  };
  layout.forEach((ch) => {
    if (!ch || ch === '.') return;
    const b = BLOCKS[ch];
    if (!b) return;
    s.counts[ch] = (s.counts[ch] || 0) + 1;
    s.cost += b.cost || 0;
    s.weight += b.weight || 0;
    s.hp += b.hp || 0;
    s.power += b.power || 0;
    s.wheels += b.wheels || 0;
    s.seats += b.seats || 0;
    if (b.fuel) { s.fuelTanks += 1; s.fuelBonus += b.fuel; }
    if (b.battery) { s.batteries += 1; s.batteryBonus += b.battery; }
    s.lights += b.lights || 0;
    s.winch += b.winch || 0;
    s.medical += b.medical || 0;
    s.turrets += b.turrets || 0;
    s.armor += b.armor || 0;
    s.coolers += b.coolers || 0;
    s.dartBonus += b.darts || 0;
  });
  s.maxSpeed = Math.max(5.5, 8.2 + s.power * 2.6 - s.weight * 0.010);
  s.speedKmh = Math.round(s.maxSpeed * 3.6 * 1.12);
  s.accel = Math.max(2.2, 3.6 + s.power * 4.2 - s.weight * 0.020);
  s.handling = Math.max(0.9, 1.65 + s.wheels * 0.075 - s.weight * 0.0011);
  s.fuelCap = 38 + s.fuelBonus;
  s.batteryCap = 58 + s.batteryBonus;
  s.dartCap = s.dartBonus;
  s.damageReduction = Math.min(0.4, s.armor * 0.04);
  s.heatFactor = 0.78 + s.power * 0.22;
  s.cooling = s.coolers * 0.6;
  s.maxHp = s.hp;

  // connectivity from the first seat
  const nonEmpty = layout.map((c, i) => (c && c !== '.' ? i : -1)).filter((i) => i >= 0);
  const seatIdx = layout.findIndex((c) => c === 'S');
  let connected = true;
  if (seatIdx >= 0) {
    const seen = new Set([seatIdx]);
    const q = [seatIdx];
    while (q.length) {
      const i = q.shift();
      const r = Math.floor(i / GRID_W), c = i % GRID_W;
      [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([nr, nc]) => {
        if (nr < 0 || nr >= GRID_H || nc < 0 || nc >= GRID_W) return;
        const ni = nr * GRID_W + nc;
        if (!seen.has(ni) && layout[ni] && layout[ni] !== '.') { seen.add(ni); q.push(ni); }
      });
    }
    connected = nonEmpty.every((i) => seen.has(i));
  }
  const checks = [
    { key: 'seat', label: 'Driver seat', ok: s.seats === 1, hint: 'Install exactly one seat' },
    { key: 'engine', label: 'Engine', ok: s.power >= 1, hint: 'Needs at least 1 engine' },
    { key: 'fuel', label: 'Fuel tank', ok: s.fuelTanks >= 1, hint: 'Needs a fuel tank' },
    { key: 'wheels', label: '4+ wheels', ok: s.wheels >= 4, hint: 'Install at least 4 wheels' },
    { key: 'battery', label: 'Battery', ok: s.batteries >= 1, hint: 'Needs a battery' },
    { key: 'turret', label: 'Tranq turret', ok: s.turrets >= 1, hint: 'Needed to stop loose dinos' },
    { key: 'winch', label: 'Winch', ok: s.winch >= 1, hint: 'Needed to recover dinos' },
    { key: 'medical', label: 'Medical bay', ok: s.medical >= 1, hint: 'Needed to evacuate guests' },
    { key: 'connected', label: 'All modules linked', ok: connected, hint: 'Modules must touch the seat network' },
  ];
  s.checks = checks;
  s.valid = checks.every((c) => c.ok);
  return s;
}

export const PADDOCK_DEFS = [
  {
    id: 'herb', name: 'HERBIVORE VALLEY', code: 'PADDOCK 01', x: -62, z: -8, r: 22,
    gateAngle: 0.85, signY: 5.2, color: '#67b56b',
    breachAngles: [0.3, 0.8, 1.25, 1.7, 2.2, 2.7, 3.2, 3.8, 4.5, 5.2, 5.7],
  },
  {
    id: 'raptor', name: 'RAPTOR CONTAINMENT', code: 'PADDOCK 02', x: 62, z: -8, r: 19,
    gateAngle: 2.2, signY: 5.0, color: '#e7a13c',
    breachAngles: [0.7, 1.2, 1.7, 2.2, 2.7, 3.2, 3.8, 4.4, 5.0],
  },
  {
    id: 'trex', name: 'T-REX KINGDOM', code: 'PADDOCK 03', x: 0, z: -76, r: 21,
    gateAngle: Math.PI / 2, signY: 5.6, color: '#f26a3d',
    breachAngles: [0.75, 1.1, 1.45, 1.8, 2.15, 2.5, 2.9],
  },
  {
    id: 'stego', name: 'STEGO SAVANNA', code: 'PADDOCK 04', x: -58, z: 38, r: 15.5,
    gateAngle: 1.0, signY: 5.0, color: '#d7b24c',
    breachAngles: [0.4, 0.9, 1.35, 1.8, 2.3, 2.8, 3.4, 4.2],
  },
  {
    id: 'creek', name: 'CRETACEOUS CREEK', code: 'PADDOCK 05', x: 58, z: 38, r: 15.5,
    gateAngle: 2.1, signY: 5.1, color: '#63b8c7',
    breachAngles: [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.6, 4.5, 5.2],
  },
  {
    id: 'ridge', name: 'RAPTOR RIDGE', code: 'PADDOCK 06', x: -58, z: -104, r: 16.5,
    gateAngle: 0.65, signY: 5.0, color: '#d98b3f',
    breachAngles: [0.2, 0.65, 1.1, 1.6, 2.1, 2.6, 3.2, 3.9, 4.7, 5.4],
  },
  {
    id: 'apex', name: 'APEX RIDGE', code: 'PADDOCK 07', x: 58, z: -104, r: 16.5,
    gateAngle: 2.5, signY: 5.3, color: '#e0573f',
    breachAngles: [0.4, 0.9, 1.35, 1.8, 2.3, 2.8, 3.3, 4.0, 4.8, 5.5],
  },
];

export const LOCATIONS = {
  garage: { x: -106, z: 73.6, w: 15, d: 8.6, frontZ: 69.3 },
  service: { x: -101.6, z: 67.1, r: 3.2 },
  spawn: { x: -102, z: 64, heading: Math.PI / 2 },
  visitor: { x: 102, z: 88, w: 20, d: 9.5, frontZ: 83.6 },
  visitorPlaza: { x: 102, z: 80.1, r: 6.8 },
  power: { x: -114, z: -88, w: 13.8, d: 8.2, frontZ: -84.25 },
  powerConsole: { x: -101, z: -75.5, r: 3.2 },
  aviary: { x: 104, z: -84, r: 10.4 },
  helipad: { x: 136, z: 46, r: 4.8 },
  volcano: { x: -100, z: -162 },
};

export const ROADS = [
  { id: 'south', width: 7.2, pts: [[-130, 64], [-105, 64], [-60, 64], [0, 64], [60, 64], [105, 64], [130, 64]] },
  { id: 'west', width: 6.6, pts: [[-108, 64], [-108, 24], [-112, -30], [-110, -58], [-110, -69], [-114, -80]] },
  { id: 'east', width: 6.6, pts: [[108, 64], [108, 24], [112, -30], [110, -58], [105, -70], [104, -71.2]] },
  { id: 'center', width: 6.2, pts: [[0, 64], [0, 28], [0, -12], [0, -48]] },
  { id: 'north-loop', width: 6.0, pts: [[-110, -58], [-111, -34], [-84, -44], [-44, -48], [0, -48], [44, -48], [84, -44], [111, -34], [110, -58]] },
  { id: 'ridge', width: 5.6, pts: [[-110, -58], [-98, -62], [-78, -70], [-60, -78], [-46, -86], [-40, -91]] },
  { id: 'apex', width: 5.6, pts: [[110, -58], [98, -62], [78, -70], [60, -78], [46, -86], [40, -91]] },
  { id: 'grid', width: 4.6, pts: [[-110, -67], [-105.6, -70.8], [-104.2, -74.2]] },
  { id: 'herb', width: 5.0, pts: [[0, 18], [-18, 19], [-32, 16], [-42, 10]] },
  { id: 'raptor', width: 5.0, pts: [[0, 12], [18, 13], [34, 12], [46, 9]] },
  { id: 'stego', width: 5.0, pts: [[-44, 64], [-45, 60], [-47.2, 54.8]] },
  { id: 'creek', width: 5.0, pts: [[45, 64], [46, 60], [47.9, 55.3]] },
  { id: 'garage', width: 6.0, pts: [[-108, 64], [-106, 69.5]] },
  { id: 'visitor', width: 6.2, pts: [[102, 64], [102, 73.2]] },
  { id: 'helipad', width: 5.4, pts: [[128, 64], [133, 56], [136, 50.5]] },
];

export const MED_SPOTS = [
  { x: 97.5, z: 77.9, label: 'Visitor Plaza' },
  { x: 34, z: 64, label: 'South Boulevard' },
  { x: -32, z: 64, label: 'South Boulevard' },
  { x: -78, z: 64, label: 'South Boulevard' },
  { x: 124, z: 64, label: 'South Boulevard' },
  { x: -130, z: 64, label: 'South Boulevard' },
  { x: 0, z: 16, label: 'Central Lane' },
  { x: 0, z: -26, label: 'Central Lane' },
  { x: 110, z: 4, label: 'East Lane' },
  { x: -110, z: -8, label: 'West Lane' },
  { x: -44, z: -47.6, label: 'North Loop' },
  { x: 44, z: -47.6, label: 'North Loop' },
  { x: -113.2, z: -78, label: 'Grid Approach' },
  { x: 104.6, z: -71.2, label: 'Aviary Approach' },
  { x: 72, z: -73, label: 'Apex Access Road' },
  { x: -72, z: -73, label: 'Ridge Access Road' },
];

export const DINO_DEFS = [
  { id: 'trex', species: 'trex', name: 'Rexy', paddock: 'trex', darts: 4, aggressive: true, damage: 38, speed: 4.8, runSpeed: 5.4, attackRange: 6.4, detect: 27, height: 8.2, size: 1, threat: 0.38 },
  { id: 'trex2', species: 'trex', name: 'Titan', paddock: 'trex', darts: 4, aggressive: true, damage: 34, speed: 4.5, runSpeed: 5.1, attackRange: 5.9, detect: 25, height: 7.6, size: 1, threat: 0.32 },
  { id: 'trex3', species: 'trex', name: 'Nova', paddock: 'apex', darts: 3, aggressive: true, damage: 30, speed: 4.4, runSpeed: 5.0, attackRange: 5.6, detect: 24, height: 7.1, size: 1, threat: 0.28 },
  { id: 'raptor1', species: 'raptor', name: 'Blue', paddock: 'raptor', darts: 2, aggressive: true, damage: 14, speed: 5.2, runSpeed: 6.7, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 0 },
  { id: 'raptor2', species: 'raptor', name: 'Echo', paddock: 'raptor', darts: 2, aggressive: true, damage: 14, speed: 5.2, runSpeed: 6.7, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 1 },
  { id: 'raptor3', species: 'raptor', name: 'Delta', paddock: 'raptor', darts: 2, aggressive: true, damage: 14, speed: 5.2, runSpeed: 6.7, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 2 },
  { id: 'raptor4', species: 'raptor', name: 'Ghost', paddock: 'raptor', darts: 2, aggressive: true, damage: 13, speed: 5.0, runSpeed: 6.4, attackRange: 3.2, detect: 22, height: 3.5, size: 1, threat: 0.17, variant: 0 },
  { id: 'trike1', species: 'trike', name: 'Cera', paddock: 'herb', darts: 2, aggressive: false, damage: 0, speed: 2.6, runSpeed: 3.9, attackRange: 0, detect: 0, height: 4.6, size: 1, threat: 0.13 },
  { id: 'trike2', species: 'trike', name: 'Tank', paddock: 'herb', darts: 2, aggressive: false, damage: 0, speed: 2.4, runSpeed: 3.7, attackRange: 0, detect: 0, height: 4.6, size: 1, threat: 0.13 },
  { id: 'trike3', species: 'trike', name: 'Boulder', paddock: 'creek', darts: 2, aggressive: false, damage: 0, speed: 2.3, runSpeed: 3.6, attackRange: 0, detect: 0, height: 4.5, size: 1, threat: 0.12 },
  { id: 'brachio1', species: 'brachio', name: 'Atlas', paddock: 'herb', darts: 3, aggressive: false, damage: 0, speed: 1.9, runSpeed: 2.8, attackRange: 0, detect: 0, height: 12.5, size: 1, threat: 0.2 },
  { id: 'brachio2', species: 'brachio', name: 'Moss', paddock: 'herb', darts: 3, aggressive: false, damage: 0, speed: 1.8, runSpeed: 2.7, attackRange: 0, detect: 0, height: 12.5, size: 1, threat: 0.2 },
  { id: 'brachio3', species: 'brachio', name: 'Cedar', paddock: 'creek', darts: 3, aggressive: false, damage: 0, speed: 2.0, runSpeed: 2.9, attackRange: 0, detect: 0, height: 12.5, size: 1, threat: 0.2 },
  { id: 'brachio4', species: 'brachio', name: 'Willow', paddock: 'creek', darts: 3, aggressive: false, damage: 0, speed: 1.8, runSpeed: 2.7, attackRange: 0, detect: 0, height: 12.5, size: 1, threat: 0.2 },
  { id: 'stego1', species: 'stego', name: 'Spike', paddock: 'stego', darts: 2, aggressive: false, damage: 0, speed: 2.2, runSpeed: 3.3, attackRange: 0, detect: 0, height: 5.4, size: 1, threat: 0.16 },
  { id: 'stego2', species: 'stego', name: 'Plates', paddock: 'stego', darts: 2, aggressive: false, damage: 0, speed: 2.0, runSpeed: 3.1, attackRange: 0, detect: 0, height: 5.2, size: 1, threat: 0.15 },
  { id: 'stego3', species: 'stego', name: 'Thorn', paddock: 'stego', darts: 2, aggressive: false, damage: 0, speed: 2.1, runSpeed: 3.2, attackRange: 0, detect: 0, height: 5.3, size: 1, threat: 0.15 },
  { id: 'raptor5', species: 'raptor', name: 'Viper', paddock: 'ridge', darts: 2, aggressive: true, damage: 14, speed: 5.1, runSpeed: 6.6, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 2 },
  { id: 'raptor6', species: 'raptor', name: 'Ash', paddock: 'ridge', darts: 2, aggressive: true, damage: 13, speed: 5.0, runSpeed: 6.5, attackRange: 3.2, detect: 22, height: 3.5, size: 1, threat: 0.17, variant: 1 },
  { id: 'raptor7', species: 'raptor', name: 'Slate', paddock: 'ridge', darts: 2, aggressive: true, damage: 13, speed: 4.9, runSpeed: 6.3, attackRange: 3.2, detect: 22, height: 3.5, size: 1, threat: 0.17, variant: 0 },
  { id: 'raptor8', species: 'raptor', name: 'Ember', paddock: 'apex', darts: 2, aggressive: true, damage: 15, speed: 5.2, runSpeed: 6.8, attackRange: 3.4, detect: 24, height: 3.7, size: 1, threat: 0.19, variant: 2 },
  { id: 'raptor9', species: 'raptor', name: 'Fang', paddock: 'apex', darts: 2, aggressive: true, damage: 14, speed: 5.1, runSpeed: 6.6, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 1 },
];

export const INCIDENT_META = {
  fence: { label: 'FENCE BREACH', color: '#ffb02e', reward: 220, seconds: 2.4 },
  power: { label: 'GRID FAILURE', color: '#ffe04a', reward: 240, seconds: 2.8 },
  med: { label: 'GUEST INJURED', color: '#48d7ff', reward: 170, seconds: 2.0 },
  dino: { label: 'DINO LOOSE', color: '#ff4b3e', reward: 320, seconds: 2.6 },
  service: { label: 'SERVICE BAY', color: '#9bd46a', reward: 0, seconds: 2.4 },
};

export const SHIFT_DURATION = 300;
