// ─────────────────────────────────────────────────────────────
//  SAURIAN EMPIRES · Core data
// ─────────────────────────────────────────────────────────────

export const PALETTES = {
  verdant: {
    body: '#5e9a61', light: '#93c982', belly: '#d9d3a1', dark: '#2c5440',
    accent: '#f0c66a', accent2: '#d78a4d', horn: '#f4e7c5', line: '#132019',
    eye: '#ffd76a', plate: '#d5a24b', feather: '#ecd992', wing: '#b9d59a', wingDark: '#7ba76a',
  },
  ashfang: {
    body: '#a94a38', light: '#d87353', belly: '#e3b27e', dark: '#59231c',
    accent: '#ffb24a', accent2: '#ff7c4d', horn: '#f3e1bd', line: '#190c0a',
    eye: '#ffd25a', plate: '#e2783f', feather: '#ffb24a', wing: '#d98767', wingDark: '#9b4a3b',
  },
  skytalon: {
    body: '#3f80a8', light: '#78bcda', belly: '#dbe0d0', dark: '#1f435f',
    accent: '#f5d37b', accent2: '#eb9059', horn: '#f6ebd1', line: '#0d1a25',
    eye: '#ffe07a', plate: '#84c7df', feather: '#d3ebf3', wing: '#9ed0e2', wingDark: '#5a98b8',
  },
  wild: {
    body: '#7d6c50', light: '#ab9872', belly: '#cfc19e', dark: '#3e3424',
    accent: '#d7a34e', accent2: '#c27c49', horn: '#efe2c6', line: '#1b150d',
    eye: '#ffd76a', plate: '#b39252', feather: '#dac79a', wing: '#c2b08b', wingDark: '#8d7b5a',
  },
}

export const FACTIONS = {
  verdant: {
    id: 'verdant', name: 'Verdant Concord', short: 'Verdant', people: 'Verdant',
    leader: 'Matriarch Thala', leaderTitle: 'The Rootbound Crown',
    color: '#5fae74', bright: '#a6e5a2', dark: '#234d37', css: 'verdant',
    emblem: 'leaf',
    difficulty: 'Normal', stars: 2,
    lore: 'Keepers of the ancient groves. Patient, populous and hard to kill, the Concord endures while empires burn.',
    bonusName: 'Rootbound Resolve',
    bonusShort: '+15% health & morale · +15% income · −15% build cost',
    hpMult: 1.15, moraleMult: 1.10, incomeMult: 1.15, buildDiscount: 0.15,
    recruitDiscount: 0, meleeMult: 1, rangedMult: 1, moveBonus: 0, lootMult: 1,
    roster: ['trike', 'para', 'stego', 'ankylo', 'longneck'],
    capital: 'verdant_crown',
  },
  ashfang: {
    id: 'ashfang', name: 'Ashfang Dominion', short: 'Ashfang', people: 'Ashfang',
    leader: 'Warlord Kaelith', leaderTitle: 'The Ember Tyrant',
    color: '#cf5a43', bright: '#ff9775', dark: '#5a1f19', css: 'ashfang',
    emblem: 'fang',
    difficulty: 'Hard', stars: 3,
    lore: 'Born in the caldera, forged by hunger. The Dominion lives for the charge — and begins at war with every rival.',
    bonusName: 'Blood Frenzy',
    bonusShort: '+15% melee damage · −20% recruit cost · +50% conquest plunder',
    hpMult: 1, moraleMult: 1.05, incomeMult: 1, buildDiscount: 0,
    recruitDiscount: 0.20, meleeMult: 1.15, rangedMult: 1, moveBonus: 0, lootMult: 1.5,
    roster: ['raptor', 'dilo', 'carno', 'stego', 'tyranno'],
    capital: 'emberfall',
  },
  skytalon: {
    id: 'skytalon', name: 'Skytalon Imperium', short: 'Skytalon', people: 'Skytalon',
    leader: 'Skyqueen Zephyra', leaderTitle: 'Mistress of the High Winds',
    color: '#4d97c4', bright: '#8bd3f4', dark: '#1e3f58', css: 'skytalon',
    emblem: 'wing',
    difficulty: 'Normal', stars: 2,
    lore: 'Masters of wind and storm. Skytalon hosts strike further and faster than any earthbound empire can answer.',
    bonusName: 'Windborne',
    bonusShort: '+1 campaign movement · +20% ranged damage · flying legions',
    hpMult: 1, moraleMult: 1.02, incomeMult: 1, buildDiscount: 0,
    recruitDiscount: 0, meleeMult: 1, rangedMult: 1.20, moveBonus: 1, lootMult: 1,
    roster: ['ptera', 'raptor', 'dilo', 'stego', 'quetzal'],
    capital: 'skyreach',
  },
}

export const WILD_FACTION = {
  id: 'wild', name: 'Wild Beasts', short: 'Wild', people: 'Wild',
  color: '#a48d63', bright: '#dcc592', dark: '#3d3424', leader: '—', leaderTitle: '',
  roster: ['raptor', 'stego', 'trike'], hpMult: 1, moraleMult: 1.05, meleeMult: 1, rangedMult: 1,
  incomeMult: 1, buildDiscount: 0, recruitDiscount: 0, moveBonus: 0, lootMult: 1,
}

export function factionOf(id) {
  return id === 'wild' ? WILD_FACTION : FACTIONS[id]
}

// ── Units ────────────────────────────────────────────────────
// dmg = damage per second (melee) or per volley before 2s fire cycle.
// Campaign `power` is the abstract strength used for army comparisons.
export const UNITS = {
  raptor: {
    id: 'raptor', name: 'Raptor Pack', role: 'Shock Skirmishers', tier: 1, kind: 'melee',
    cost: 80, upkeep: 8, power: 78, models: 10, modelHp: 16, dmg: 11, armor: 0.05,
    speed: 94, range: 0, charge: 1.45, flying: false, spacing: 25, size: 0.78, reflect: 0,
    ability: { key: 'frenzy', name: 'Feeding Frenzy', desc: '+60% damage and speed for 6s.', cd: 26, type: 'self' },
    lore: 'Fast, vicious and numerous. They tear through archers and isolated flanks.',
  },
  trike: {
    id: 'trike', name: 'Triceratops Guard', role: 'Line Breakers', tier: 1, kind: 'melee',
    cost: 130, upkeep: 13, power: 140, models: 7, modelHp: 36, dmg: 19, armor: 0.28,
    speed: 58, range: 0, charge: 1.8, flying: false, spacing: 32, size: 0.96, reflect: 0,
    ability: { key: 'gore', name: 'Horn Charge', desc: 'Gore a nearby foe for heavy damage and hurl it back.', cd: 24, type: 'target' },
    lore: 'A living shield wall. Their horn charge shatters even the largest predators.',
  },
  para: {
    id: 'para', name: 'Parasaur Chorus', role: 'Standard Bearers', tier: 1, kind: 'melee',
    cost: 90, upkeep: 9, power: 96, models: 8, modelHp: 24, dmg: 13, armor: 0.10,
    speed: 68, range: 0, charge: 1.15, flying: false, spacing: 27, size: 0.84, reflect: 0,
    ability: { key: 'warhorn', name: 'War Horn', desc: 'Nearby allies gain +30 morale and +25% damage for 7s.', cd: 28, type: 'aura' },
    aura: { type: 'damage', value: 0.15, radius: 165, label: 'Rallying Call +15% dmg' },
    lore: 'Their crests trumpet across the field, steeling allies and shaking enemy nerve.',
  },
  dilo: {
    id: 'dilo', name: 'Dilophosaurus Spitters', role: 'Acid Skirmishers', tier: 1, kind: 'ranged',
    cost: 110, upkeep: 11, power: 108, models: 8, modelHp: 22, dmg: 34, armor: 0.05,
    speed: 64, range: 170, charge: 1.0, flying: false, spacing: 27, size: 0.82, reflect: 0,
    projectile: 'acid', meleeDmg: 8,
    ability: { key: 'acid_volley', name: 'Acid Volley', desc: 'Lob three caustic globs at a target area.', cd: 22, type: 'volley' },
    lore: 'Cunning pack hunters whose burning spittle eats through hide and bone.',
  },
  stego: {
    id: 'stego', name: 'Stegosaurus Phalanx', role: 'Spiked Bulwark', tier: 2, kind: 'melee',
    cost: 150, upkeep: 15, power: 162, models: 6, modelHp: 50, dmg: 22, armor: 0.38,
    speed: 42, range: 0, charge: 1.25, flying: false, spacing: 36, size: 1.05, reflect: 0.15,
    ability: { key: 'thagomize', name: 'Thagomizer', desc: 'Sweep the tail through nearby foes.', cd: 24, type: 'area' },
    lore: 'Slow to arrive, slower to die. Attackers wound themselves on the spiked tail.',
  },
  ankylo: {
    id: 'ankylo', name: 'Ankylosaurus Bulwark', role: 'Living Rampart', tier: 2, kind: 'melee',
    cost: 160, upkeep: 16, power: 172, models: 5, modelHp: 62, dmg: 17, armor: 0.50,
    speed: 40, range: 0, charge: 1.15, flying: false, spacing: 38, size: 1.0, reflect: 0.08,
    ability: { key: 'brace', name: 'Iron Hide', desc: 'Take 65% less damage for 6s.', cd: 28, type: 'self' },
    lore: 'A fortress with a heartbeat. Nothing shifts an Ankylosaurus line but time.',
  },
  carno: {
    id: 'carno', name: 'Carnotaurus Chargers', role: 'Shock Cavalry', tier: 2, kind: 'melee',
    cost: 170, upkeep: 17, power: 185, models: 6, modelHp: 44, dmg: 27, armor: 0.18,
    speed: 84, range: 0, charge: 2.2, flying: false, spacing: 32, size: 0.98, reflect: 0,
    ability: { key: 'rampage', name: 'Bull Rush', desc: 'Charge a target with devastating impact.', cd: 26, type: 'charge' },
    lore: 'Built like a battering ram, with a temper to match. Their charge ends battles.',
  },
  ptera: {
    id: 'ptera', name: 'Pteranodon Flight', role: 'Sky Skirmishers', tier: 1, kind: 'ranged',
    cost: 130, upkeep: 13, power: 124, models: 9, modelHp: 16, dmg: 25, armor: 0.0,
    speed: 112, range: 140, charge: 0.8, flying: true, spacing: 28, size: 0.82, reflect: 0,
    projectile: 'dart', meleeDmg: 6,
    ability: { key: 'dive', name: 'Dive Bomb', desc: 'Swoop onto a foe for heavy damage.', cd: 22, type: 'target' },
    lore: 'Uncatchable shadows overhead. They harry formations while the main line closes.',
  },
  quetzal: {
    id: 'quetzal', name: 'Quetzalcoatlus Titan', role: 'Sky Artillery', tier: 3, kind: 'ranged',
    cost: 230, upkeep: 23, power: 235, models: 4, modelHp: 46, dmg: 64, armor: 0.05,
    speed: 82, range: 235, charge: 0.8, flying: true, spacing: 44, size: 1.12, reflect: 0,
    projectile: 'bolt', meleeDmg: 9,
    ability: { key: 'sky_barrage', name: 'Sky Barrage', desc: 'Rain five stone-tipped bolts over a target area.', cd: 30, type: 'volley' },
    lore: 'A living siege engine. Whole regiments scatter beneath its shadow.',
  },
  tyranno: {
    id: 'tyranno', name: 'Tyrant Rex', role: 'Apex Predator', tier: 3, kind: 'melee',
    cost: 260, upkeep: 26, power: 265, models: 3, modelHp: 135, dmg: 48, armor: 0.30,
    speed: 68, range: 0, charge: 2.0, flying: false, spacing: 46, size: 1.28, reflect: 0,
    ability: { key: 'roar', name: 'Terrifying Roar', desc: 'Enemies nearby lose 32 morale and 25% damage for 6s.', cd: 32, type: 'fear' },
    aura: { type: 'fear', value: 0.12, radius: 165, label: 'Dread Aura −12% enemy dmg' },
    lore: 'The tyrant of the age. Where it walks, lesser creatures break and run.',
  },
  longneck: {
    id: 'longneck', name: 'Longneck Colossus', role: 'Titan of the Grove', tier: 3, kind: 'melee',
    cost: 220, upkeep: 22, power: 225, models: 4, modelHp: 90, dmg: 32, armor: 0.22,
    speed: 40, range: 0, charge: 1.5, flying: false, spacing: 44, size: 1.2, reflect: 0,
    ability: { key: 'quake', name: 'Titan Stomp', desc: 'Crush all enemies in a wide area around a target.', cd: 30, type: 'stomp' },
    lore: 'Mountains that remember. Their footfalls flatten shield walls and shake the earth.',
  },

  // ── Generals ──────────────────────────────────────────────
  // Legendary leaders who spawn as map units and command hosts in battle.
  // Each empire fields two: a High General and a trusted second.
  gen_verdant: {
    id: 'gen_verdant', name: 'General Sylvara', role: 'High General of the Concord', tier: 4, kind: 'melee',
    general: true, generalOf: 'verdant', art: 'trike', crown: [34, -35],
    cost: 320, upkeep: 14, power: 340, models: 5, modelHp: 88, dmg: 40, armor: 0.42,
    speed: 64, range: 0, charge: 2.1, flying: false, spacing: 34, size: 1.16, reflect: 0.08,
    ability: { key: 'warhorn', name: 'Rally the Line', desc: 'Nearby allies gain +30 morale and +25% damage for 7s.', cd: 26, type: 'aura' },
    aura: { type: 'damage', value: 0.18, radius: 210, label: 'Command Aura: nearby allies +18% damage' },
    lore: 'Chosen war-leader of the Matriarch. Where Sylvara plants her banner, the Concord line holds.',
  },
  gen_verdant2: {
    id: 'gen_verdant2', name: 'General Ordan', role: 'Grove Warden General', tier: 4, kind: 'melee',
    general: true, generalOf: 'verdant', art: 'longneck', crown: [40, -64],
    cost: 300, upkeep: 13, power: 318, models: 4, modelHp: 125, dmg: 36, armor: 0.32,
    speed: 46, range: 0, charge: 1.7, flying: false, spacing: 42, size: 1.22, reflect: 0,
    ability: { key: 'quake', name: 'Earthshaker', desc: 'Crush all enemies in a wide area around a target.', cd: 30, type: 'stomp' },
    aura: { type: 'damage', value: 0.14, radius: 210, label: 'Warden Aura: nearby allies +14% damage' },
    lore: 'An ancient warden whose tread splits stone. Ordan anchors any battle line he joins.',
  },
  gen_ashfang: {
    id: 'gen_ashfang', name: 'General Varkos', role: 'High General of the Dominion', tier: 4, kind: 'melee',
    general: true, generalOf: 'ashfang', art: 'tyranno', crown: [43, -42],
    cost: 340, upkeep: 15, power: 360, models: 4, modelHp: 140, dmg: 48, armor: 0.34,
    speed: 74, range: 0, charge: 2.2, flying: false, spacing: 42, size: 1.32, reflect: 0,
    ability: { key: 'roar', name: 'Dread Roar', desc: 'Enemies nearby lose 32 morale and 25% damage for 6s.', cd: 28, type: 'fear' },
    aura: { type: 'fear', value: 0.14, radius: 210, label: 'Dread Aura: nearby enemies −14% damage' },
    lore: 'The Ember Tyrant\'s fiercest commander. Varkos leads from the front, and the front rarely survives.',
  },
  gen_ashfang2: {
    id: 'gen_ashfang2', name: 'General Rhelka', role: 'Ashfang War-Commander', tier: 4, kind: 'melee',
    general: true, generalOf: 'ashfang', art: 'carno', crown: [37, -24],
    cost: 310, upkeep: 13, power: 335, models: 5, modelHp: 82, dmg: 38, armor: 0.22,
    speed: 90, range: 0, charge: 2.4, flying: false, spacing: 30, size: 1.16, reflect: 0,
    ability: { key: 'rampage', name: 'Shattering Charge', desc: 'Charge a target with devastating impact.', cd: 24, type: 'charge' },
    aura: { type: 'damage', value: 0.16, radius: 195, label: 'War-Commander Aura: nearby allies +16% damage' },
    lore: 'A scarred cavalry commander who believes every battle is won in the first thunderous charge.',
  },
  gen_skytalon: {
    id: 'gen_skytalon', name: 'General Aelith', role: 'High General of the Imperium', tier: 4, kind: 'ranged',
    general: true, generalOf: 'skytalon', art: 'quetzal', crown: [43, -23],
    cost: 330, upkeep: 14, power: 345, models: 4, modelHp: 100, dmg: 60, armor: 0.14,
    speed: 86, range: 232, charge: 0.9, flying: true, spacing: 44, size: 1.22, reflect: 0,
    projectile: 'bolt', meleeDmg: 14,
    ability: { key: 'sky_barrage', name: 'Storm Barrage', desc: 'Rain five stone-tipped bolts over a target area.', cd: 28, type: 'volley' },
    aura: { type: 'damage', value: 0.17, radius: 225, label: 'Sky-Command Aura: nearby allies +17% damage' },
    lore: 'The Skyqueen\'s high commander rides the storm itself, raining death before the legions close.',
  },
  gen_skytalon2: {
    id: 'gen_skytalon2', name: 'General Corvus', role: 'Sky-Commander', tier: 4, kind: 'ranged',
    general: true, generalOf: 'skytalon', art: 'ptera', crown: [26, -16],
    cost: 300, upkeep: 13, power: 318, models: 6, modelHp: 48, dmg: 40, armor: 0.08,
    speed: 114, range: 168, charge: 0.9, flying: true, spacing: 28, size: 1.14, reflect: 0,
    projectile: 'dart', meleeDmg: 10,
    ability: { key: 'dive', name: 'Talon Strike', desc: 'Swoop onto a foe for heavy damage.', cd: 20, type: 'target' },
    aura: { type: 'damage', value: 0.15, radius: 205, label: 'Sky-Commander Aura: nearby allies +15% damage' },
    lore: 'A razor-winged commander whose diving strikes break formations before the main flight arrives.',
  },
}

export const GENERAL_BY_FACTION = {
  verdant: ['gen_verdant', 'gen_verdant2'],
  ashfang: ['gen_ashfang', 'gen_ashfang2'],
  skytalon: ['gen_skytalon', 'gen_skytalon2'],
}

export const UNIT_LIST = Object.values(UNITS)

// ── Regions ──────────────────────────────────────────────────
export const CONTINENT = [
  [110, 360], [140, 270], [190, 200], [260, 145], [340, 115], [420, 125], [500, 85],
  [590, 70], [670, 85], [740, 65], [820, 95], [880, 130], [950, 150], [1010, 210],
  [1055, 280], [1045, 345], [1090, 410], [1065, 470], [1005, 500], [975, 555],
  [920, 600], [860, 635], [790, 660], [720, 640], [650, 660], [580, 640], [520, 625],
  [460, 590], [400, 585], [340, 550], [285, 530], [230, 490], [185, 450], [160, 410],
  [125, 390],
]

export const THEMES = {
  forest:   { ground: '#33452f', ground2: '#27392a', grass: '#496441', tuft: '#6b8c55', dirt: '#5b4a34', rock: '#6f7568', accent: '#d3b05c', fog: 'rgba(20,45,38,.28)', name: 'Temperate Forest' },
  volcan:   { ground: '#3c2d2a', ground2: '#2b2222', grass: '#54352c', tuft: '#7c4938', dirt: '#4a3831', rock: '#5e5450', accent: '#ff8a3c', fog: 'rgba(60,22,16,.30)', name: 'Volcanic Wastes' },
  tundra:   { ground: '#3c4b54', ground2: '#2c3a45', grass: '#516371', tuft: '#88a4b2', dirt: '#5a6368', rock: '#8aa0ab', accent: '#d6ebf3', fog: 'rgba(150,195,215,.18)', name: 'Frozen Highlands' },
  savanna:  { ground: '#5a4a2b', ground2: '#463820', grass: '#6f5c33', tuft: '#a88a4c', dirt: '#6b5330', rock: '#8c7a5c', accent: '#eac36c', fog: 'rgba(70,45,20,.22)', name: 'Golden Savanna' },
  marsh:    { ground: '#2f4036', ground2: '#22322d', grass: '#3d5a42', tuft: '#65845c', dirt: '#3f3a2c', rock: '#5d695e', accent: '#8fc7a1', fog: 'rgba(20,50,45,.32)', name: 'Sunken Wetlands' },
  coast:    { ground: '#46513c', ground2: '#334233', grass: '#5a6c46', tuft: '#8ca26a', dirt: '#756246', rock: '#8b8a77', accent: '#efcf8b', fog: 'rgba(30,60,60,.22)', name: 'Storm Coast' },
}

export const REGIONS = [
  {
    id: 'mistfall', name: 'Mistfall', seed: [215, 210], terrain: 'Misty Highlands', biome: 'forest',
    baseIncome: 26, defBonus: 0.10, initialOwner: 'wild', buildings: { hatchery: 0, walls: 1, market: 0 },
    wildUnits: ['raptor', 'stego', 'para'], desc: 'Cloud-wreathed uplands where wild herds vanish into the fog.',
  },
  {
    id: 'cinderpeak', name: 'Cinderpeak', seed: [370, 158], terrain: 'Volcanic Ridge', biome: 'volcan',
    baseIncome: 38, defBonus: 0.12, initialOwner: 'ashfang', buildings: { hatchery: 0, walls: 1, market: 0 },
    wildUnits: ['raptor', 'dilo', 'stego'], desc: 'Rivers of fire feed the Ashfang forges.',
  },
  {
    id: 'frostfang', name: 'Frostfang Ridge', seed: [545, 135], terrain: 'Glacier Spine', biome: 'tundra',
    baseIncome: 28, defBonus: 0.14, initialOwner: 'wild', buildings: { hatchery: 1, walls: 0, market: 0 },
    wildUnits: ['stego', 'ankylo', 'para'], desc: 'Ancient ice preserves the bones of forgotten titans.',
  },
  {
    id: 'amberwood', name: 'Amberwood', seed: [720, 155], terrain: 'Petrified Forest', biome: 'forest',
    baseIncome: 32, defBonus: 0.08, initialOwner: 'wild', buildings: { hatchery: 0, walls: 0, market: 1 },
    wildUnits: ['para', 'raptor', 'stego'], desc: 'A fossil forest rich with amber and old secrets.',
  },
  {
    id: 'skyreach', name: 'Skyreach Spire', seed: [880, 190], terrain: 'Windcarved Peaks', biome: 'tundra',
    baseIncome: 50, defBonus: 0.14, initialOwner: 'skytalon', capitalOf: 'skytalon', buildings: { hatchery: 1, walls: 1, market: 1 },
    wildUnits: ['ptera', 'stego', 'dilo'], desc: 'The aerie of the Skytalon queens, carved into a mountain crown.',
  },
  {
    id: 'verdant_crown', name: 'Verdant Crown', seed: [230, 330], terrain: 'Heartland Grove', biome: 'forest',
    baseIncome: 50, defBonus: 0.10, initialOwner: 'verdant', capitalOf: 'verdant', buildings: { hatchery: 1, walls: 1, market: 1 },
    wildUnits: ['trike', 'stego', 'para'], desc: 'The sacred grove where the first seed took root.',
  },
  {
    id: 'bonewater', name: 'Bonewater Marsh', seed: [410, 305], terrain: 'Sunken Fen', biome: 'marsh',
    baseIncome: 36, defBonus: 0.08, initialOwner: 'verdant', buildings: { hatchery: 0, walls: 1, market: 0 },
    wildUnits: ['dilo', 'para', 'stego'], desc: 'Warm shallows swallow the bones of careless armies.',
  },
  {
    id: 'great_rift', name: 'The Great Rift', seed: [575, 285], terrain: 'Chasmlands', biome: 'savanna',
    baseIncome: 30, defBonus: 0.12, initialOwner: 'wild', buildings: { hatchery: 0, walls: 0, market: 1 },
    wildUnits: ['carno', 'raptor', 'stego'], desc: 'A scar in the world, humming with heat and old bones.',
  },
  {
    id: 'emberfall', name: 'Emberfall', seed: [735, 290], terrain: 'Ashen Caldera', biome: 'volcan',
    baseIncome: 54, defBonus: 0.12, initialOwner: 'ashfang', capitalOf: 'ashfang', buildings: { hatchery: 1, walls: 1, market: 1 },
    wildUnits: ['dilo', 'carno', 'stego'], desc: 'The burning heart of the Ashfang Dominion.',
  },
  {
    id: 'thunder_plateau', name: 'Thunder Plateau', seed: [915, 320], terrain: 'Storm Mesa', biome: 'savanna',
    baseIncome: 38, defBonus: 0.10, initialOwner: 'skytalon', buildings: { hatchery: 0, walls: 1, market: 1 },
    wildUnits: ['ptera', 'para', 'stego'], desc: 'Lightning walks here, and the Skytalon ride its echoes.',
  },
  {
    id: 'mossback', name: 'Mossback Downs', seed: [265, 455], terrain: 'Rolling Fern Hills', biome: 'forest',
    baseIncome: 32, defBonus: 0.06, initialOwner: 'verdant', buildings: { hatchery: 0, walls: 0, market: 1 },
    wildUnits: ['trike', 'para', 'stego'], desc: 'Gentle hills fat with ferns and slow, sturdy herds.',
  },
  {
    id: 'tar_pits', name: 'Tar Pits', seed: [445, 435], terrain: 'Bitumen Lakes', biome: 'marsh',
    baseIncome: 34, defBonus: 0.06, initialOwner: 'wild', buildings: { hatchery: 1, walls: 0, market: 0 },
    wildUnits: ['ankylo', 'dilo', 'stego'], desc: 'Black lakes that keep whatever falls in.',
  },
  {
    id: 'obsidian_flats', name: 'Obsidian Flats', seed: [625, 425], terrain: 'Glass Wastes', biome: 'volcan',
    baseIncome: 38, defBonus: 0.05, initialOwner: 'ashfang', buildings: { hatchery: 1, walls: 0, market: 0 },
    wildUnits: ['raptor', 'carno', 'dilo'], desc: 'Mirror-black plains where warbands drill beneath the sun.',
  },
  {
    id: 'titans_rest', name: "Titan's Rest", seed: [805, 440], terrain: 'Bonewood', biome: 'coast',
    baseIncome: 36, defBonus: 0.10, initialOwner: 'skytalon', buildings: { hatchery: 1, walls: 0, market: 0 },
    wildUnits: ['ptera', 'ankylo', 'stego'], desc: 'Ribs of giants arc overhead like cathedral vaults.',
  },
  {
    id: 'storm_cape', name: 'Storm Cape', seed: [970, 445], terrain: 'Tempest Coast', biome: 'coast',
    baseIncome: 32, defBonus: 0.10, initialOwner: 'wild', buildings: { hatchery: 0, walls: 0, market: 1 },
    wildUnits: ['ptera', 'dilo', 'stego'], desc: 'A windswept headland where ships go to die.',
  },
  {
    id: 'shellshore', name: 'Shellshore', seed: [385, 535], terrain: 'Amber Beaches', biome: 'coast',
    baseIncome: 34, defBonus: 0.05, initialOwner: 'verdant', buildings: { hatchery: 1, walls: 0, market: 0 },
    wildUnits: ['para', 'trike', 'stego'], desc: 'Warm tidal pools and pearl-rich sands.',
  },
  {
    id: 'dust_basin', name: 'Dust Basin', seed: [555, 575], terrain: 'Red Badlands', biome: 'savanna',
    baseIncome: 32, defBonus: 0.06, initialOwner: 'ashfang', buildings: { hatchery: 0, walls: 0, market: 1 },
    wildUnits: ['carno', 'raptor', 'dilo'], desc: 'Red dust, redder teeth. A proving ground for young Ashfang packs.',
  },
  {
    id: 'serpent_coast', name: 'Serpent Coast', seed: [735, 585], terrain: 'Serpent Delta', biome: 'marsh',
    baseIncome: 36, defBonus: 0.08, initialOwner: 'skytalon', buildings: { hatchery: 0, walls: 0, market: 1 },
    wildUnits: ['ptera', 'dilo', 'para'], desc: 'A maze of mangrove channels patrolled by Skytalon wings.',
  },
]

export const REGION_MAP = Object.fromEntries(REGIONS.map(r => [r.id, r]))

export const STARTING_FORCES = {
  verdant: [
    { name: 'Rootlands Host', regionId: 'bonewater', general: 'gen_verdant', units: ['trike', 'para', 'stego', 'ankylo'] },
    { name: 'Thornwatch', regionId: 'mossback', general: 'gen_verdant2', units: ['trike', 'para', 'stego'] },
  ],
  ashfang: [
    { name: 'Ashfang Vanguard', regionId: 'obsidian_flats', general: 'gen_ashfang', units: ['carno', 'raptor', 'dilo', 'stego'] },
    { name: 'Cinder Claws', regionId: 'cinderpeak', general: 'gen_ashfang2', units: ['raptor', 'dilo', 'carno'] },
  ],
  skytalon: [
    { name: 'Stormwing', regionId: 'titans_rest', general: 'gen_skytalon', units: ['ptera', 'ptera', 'quetzal', 'stego'] },
    { name: 'Gale Talons', regionId: 'thunder_plateau', general: 'gen_skytalon2', units: ['ptera', 'raptor', 'dilo'] },
  ],
}

// ── Buildings ────────────────────────────────────────────────
export const BUILDINGS = {
  hatchery: {
    id: 'hatchery', name: 'Hatchery', max: 2, baseCost: 120, icon: 'egg',
    desc: 'Nesting grounds train and restore the garrison (+1 regiment per level).',
  },
  walls: {
    id: 'walls', name: 'Palisade', max: 2, baseCost: 100, icon: 'wall',
    desc: 'Timber ramparts and watchfires (+1 garrison regiment, +6% defense per level).',
  },
  market: {
    id: 'market', name: 'Amber Market', max: 2, baseCost: 110, icon: 'amber',
    desc: 'Trade in resin and relics (+30% province income per level).',
  },
}

export const BUILDING_LIST = Object.values(BUILDINGS)

export const ERAS = [
  { from: 1, name: 'The Long Drought' },
  { from: 5, name: 'The Age of Ash' },
  { from: 9, name: 'The Great Migration' },
  { from: 13, name: 'The Final Storm' },
  { from: 18, name: 'The Age of Titans' },
]

export function eraForTurn(turn) {
  let out = ERAS[0].name
  for (const e of ERAS) if (turn >= e.from) out = e.name
  return out
}

export const WIN_REGIONS = 12
export const MAX_ARMY_UNITS = 6
export const MAX_BATTLE_UNITS = 8
export const MUSTER_COST = 40
export const STARTING_AMBER = 460
