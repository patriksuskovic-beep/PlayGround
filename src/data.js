export const ISLAND = { rx: 75, rz: 61, cz: -2 };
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
    s.fuelTanks += b.fuel || 0;
    s.batteries += b.battery || 0;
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
    id: 'herb', name: 'HERBIVORE VALLEY', code: 'PADDOCK 01', x: -29, z: -3, r: 16,
    gateAngle: 1.05, signY: 5.2, color: '#67b56b',
    breachAngles: [0.2, 0.65, 1.15, 1.6, 2.1, 2.55],
  },
  {
    id: 'raptor', name: 'RAPTOR CONTAINMENT', code: 'PADDOCK 02', x: 29, z: -3, r: 14.2,
    gateAngle: 2.2, signY: 5.0, color: '#e7a13c',
    breachAngles: [0.9, 1.4, 1.85, 2.35, 2.85],
  },
  {
    id: 'trex', name: 'T-REX KINGDOM', code: 'PADDOCK 03', x: 0, z: -35, r: 16.2,
    gateAngle: Math.PI / 2, signY: 5.6, color: '#f26a3d',
    breachAngles: [0.75, 1.15, 1.57, 2.0, 2.4],
  },
];

export const LOCATIONS = {
  garage: { x: -48, z: 38.8, w: 15, d: 8.6, frontZ: 34.5 },
  service: { x: -43.6, z: 32.3, r: 3.2 },
  spawn: { x: -44, z: 29.2, heading: Math.PI / 2 },
  visitor: { x: 43, z: 41.5, w: 17, d: 9.5, frontZ: 36.75 },
  visitorPlaza: { x: 43, z: 33.4, r: 3.6 },
  power: { x: -51, z: -39, w: 13, d: 7.5, frontZ: -35.25 },
  powerConsole: { x: -45.0, z: -30.2, r: 3.2 },
  aviary: { x: 47, z: -35, r: 10 },
  helipad: { x: 59, z: 21, r: 4.8 },
  volcano: { x: -45, z: -82 },
};

export const ROADS = [
  { id: 'south', width: 5.4, pts: [[-62, 29.2], [-32, 29.2], [0, 29.2], [32, 29.2], [62, 29.2]] },
  { id: 'west', width: 4.8, pts: [[-50, 29.2], [-50, 10], [-49.4, -8], [-49.4, -22.5], [-46.6, -27.5]] },
  { id: 'east', width: 4.8, pts: [[50, 29.2], [50, 8], [50, -13], [50, -24.5]] },
  { id: 'center', width: 4.6, pts: [[0, 29.2], [0, 10], [0, -12.8]] },
  { id: 'garage', width: 4.6, pts: [[-50, 29.2], [-48.4, 33.2]] },
  { id: 'visitor', width: 4.8, pts: [[43, 29.2], [43, 35.6]] },
  { id: 'aviary', width: 4.4, pts: [[50, -24.5], [48.2, -27.2], [47, -30.6]] },
];

export const MED_SPOTS = [
  { x: 38.5, z: 31.6, label: 'Visitor Plaza' },
  { x: 10.5, z: 29.2, label: 'South Boulevard' },
  { x: -28.5, z: 29.2, label: 'South Boulevard' },
  { x: 50.0, z: 5.0, label: 'East Lane' },
];

export const DINO_DEFS = [
  { id: 'trex', species: 'trex', name: 'Rexy', paddock: 'trex', darts: 4, aggressive: true, damage: 38, speed: 4.8, runSpeed: 5.4, attackRange: 6.4, detect: 27, height: 8.2, size: 1, threat: 0.38 },
  { id: 'raptor1', species: 'raptor', name: 'Blue', paddock: 'raptor', darts: 2, aggressive: true, damage: 14, speed: 5.2, runSpeed: 6.7, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 0 },
  { id: 'raptor2', species: 'raptor', name: 'Echo', paddock: 'raptor', darts: 2, aggressive: true, damage: 14, speed: 5.2, runSpeed: 6.7, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 1 },
  { id: 'raptor3', species: 'raptor', name: 'Delta', paddock: 'raptor', darts: 2, aggressive: true, damage: 14, speed: 5.2, runSpeed: 6.7, attackRange: 3.3, detect: 23, height: 3.6, size: 1, threat: 0.18, variant: 2 },
  { id: 'trike1', species: 'trike', name: 'Cera', paddock: 'herb', darts: 2, aggressive: false, damage: 0, speed: 2.6, runSpeed: 3.9, attackRange: 0, detect: 0, height: 4.6, size: 1, threat: 0.13 },
  { id: 'trike2', species: 'trike', name: 'Tank', paddock: 'herb', darts: 2, aggressive: false, damage: 0, speed: 2.4, runSpeed: 3.7, attackRange: 0, detect: 0, height: 4.6, size: 1, threat: 0.13 },
  { id: 'brachio1', species: 'brachio', name: 'Atlas', paddock: 'herb', darts: 3, aggressive: false, damage: 0, speed: 1.9, runSpeed: 2.8, attackRange: 0, detect: 0, height: 12.5, size: 1, threat: 0.2 },
];

export const INCIDENT_META = {
  fence: { label: 'FENCE BREACH', color: '#ffb02e', reward: 220, seconds: 2.4 },
  power: { label: 'GRID FAILURE', color: '#ffe04a', reward: 240, seconds: 2.8 },
  med: { label: 'GUEST INJURED', color: '#48d7ff', reward: 170, seconds: 2.0 },
  dino: { label: 'DINO LOOSE', color: '#ff4b3e', reward: 320, seconds: 2.6 },
  service: { label: 'SERVICE BAY', color: '#9bd46a', reward: 0, seconds: 2.4 },
};

export const SHIFT_DURATION = 210;
