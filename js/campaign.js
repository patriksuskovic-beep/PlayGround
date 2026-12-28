// Campaign rules: economy, diplomacy, armies, battles, AI and save games.
import {
  FACTIONS, WILD_FACTION, factionOf, UNITS, REGIONS, REGION_MAP, STARTING_FORCES,
  BUILDINGS, BUILDING_LIST, eraForTurn, WIN_REGIONS, MAX_ARMY_UNITS, MAX_BATTLE_UNITS,
  MUSTER_COST, STARTING_AMBER, THEMES,
} from './data.js'
import { REGION_NEIGHBORS } from './geo.js'

export const SAVE_KEY = 'saurian-empires-save-v2'
const SAVE_VERSION = 2

const ARMY_NAMES = {
  verdant: ['Briar Guard', 'Fernwardens', 'Rootbound Host', 'Thornmarch', 'Sunleaf Company', 'Mossback Militia', 'Greenwood Watch', 'Dawnherd'],
  ashfang: ['Cinder Pack', 'Emberfangs', 'Scorch Raiders', 'Ashclaw Band', 'Brimstone Host', 'Tarpit Reavers', 'Dust Devils', 'Pyre Guard'],
  skytalon: ['Gale Riders', 'Stormtalons', 'Mistwing Flight', 'Thunder Wing', 'Cloudreavers', 'Skyfire Flight', 'Windborne Talons', 'Tempest Aerie'],
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const rand = (lo = 0, hi = 1) => lo + Math.random() * (hi - lo)
const pick = arr => arr[Math.floor(Math.random() * arr.length)]

export function relKey(a, b) {
  return [a, b].sort().join('|')
}

// ── Creation ────────────────────────────────────────────────
export function createCampaign(playerFaction) {
  const regions = {}
  for (const r of REGIONS) {
    regions[r.id] = {
      owner: r.initialOwner,
      buildings: { ...r.buildings },
      construction: null,
    }
  }
  const armies = []
  let nextArmyId = 1
  for (const fid of ['verdant', 'ashfang', 'skytalon']) {
    for (const a of STARTING_FORCES[fid]) {
      armies.push({
        id: 'a' + nextArmyId++,
        faction: fid,
        name: a.name,
        regionId: a.regionId,
        moves: 1 + FACTIONS[fid].moveBonus,
        general: a.general || null,
        generalHp: a.general ? 100 : 0,
        units: a.units.map(type => ({ type, hp: 100 })),
      })
    }
  }
  const state = {
    version: SAVE_VERSION,
    playerFaction,
    turn: 1,
    amber: STARTING_AMBER,
    nextArmyId,
    regions,
    armies,
    relations: {
      [relKey('ashfang', 'verdant')]: { status: 'war', value: 6 },
      [relKey('ashfang', 'skytalon')]: { status: 'war', value: 6 },
      [relKey('verdant', 'skytalon')]: { status: 'peace', value: 58 },
    },
    log: [],
    stats: { battlesWon: 0, battlesLost: 0, unitsLost: 0, regionsCaptured: 0, goldEarned: 0 },
    gameOver: null,
    flags: { freePlay: false, introSeen: false },
    selection: { regionId: FACTIONS[playerFaction].capital, armyId: null },
  }
  addLog(state, `The ${FACTIONS[playerFaction].name} rises under ${FACTIONS[playerFaction].leader}. The long drought has broken the old peace.`, 'story')
  addLog(state, 'The Ashfang Dominion declares war on every rival. The continent holds its breath.', 'war')
  // Select a frontline host for the player so the first action is obvious.
  const frontline = ['verdant', 'skytalon', 'ashfang']
    .includes(playerFaction)
    ? armies.find(a => a.faction === playerFaction)
    : null
  if (frontline) {
    state.selection.armyId = frontline.id
    state.selection.regionId = frontline.regionId
  }
  return state
}

export function addLog(state, text, type = 'info') {
  state.log.unshift({ turn: state.turn, text, type })
  if (state.log.length > 60) state.log.length = 60
}

// ── Persistence ─────────────────────────────────────────────
export function saveGame(state) {
  try {
    const copy = { ...state, selection: { ...state.selection }, _savedAt: Date.now() }
    localStorage.setItem(SAVE_KEY, JSON.stringify(copy))
    return true
  } catch { return false }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || data.version !== SAVE_VERSION || !FACTIONS[data.playerFaction]) return null
    if (!data.regions || !data.armies || !data.relations) return null
    // Normalize general fields so saves from earlier builds keep working.
    for (const army of data.armies) {
      if (army.general) {
        if (!UNITS[army.general]?.general) { army.general = null; army.generalHp = 0 }
        else if (army.generalHp == null) army.generalHp = 100
      } else if (army.generalHp == null) {
        army.generalHp = 0
      }
    }
    return data
  } catch { return null }
}

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY) } catch { /* ignore */ }
}

// ── Relations ───────────────────────────────────────────────
export function getRelation(state, a, b) {
  if (a === b) return { status: 'self', value: 100 }
  return state.relations[relKey(a, b)] || { status: 'peace', value: 50 }
}

export function atWar(state, a, b) {
  if (a === b) return false
  if (a === 'wild' || b === 'wild') return true
  return getRelation(state, a, b).status === 'war'
}

export function factionLabel(id) {
  return factionOf(id).name
}

export function relationLabel(state, a, b) {
  const r = getRelation(state, a, b)
  if (r.status === 'war') return 'At War'
  if (r.status === 'pact') return 'Blood-Oath'
  if (r.value >= 75) return 'Warm Peace'
  if (r.value >= 45) return 'Uneasy Peace'
  return 'Cold Peace'
}

export function changeRelation(state, a, b, delta) {
  const r = getRelation(state, a, b)
  r.value = clamp(Math.round(r.value + delta), 0, 100)
  state.relations[relKey(a, b)] = r
  return r
}

export function declareWar(state, a, b) {
  if (a === 'wild' || b === 'wild' || a === b) return
  const r = getRelation(state, a, b)
  if (r.status === 'war') return
  state.relations[relKey(a, b)] = { status: 'war', value: Math.min(r.value, 12) }
  addLog(state, `${factionOf(a).name} declares war on ${factionOf(b).name}!`, 'war')
}

export function makePeace(state, a, b) {
  state.relations[relKey(a, b)] = { status: 'peace', value: 46 }
  addLog(state, `${factionOf(a).name} and ${factionOf(b).name} sign a peace accord.`, 'diplomacy')
}

export function makePact(state, a, b) {
  const r = getRelation(state, a, b)
  r.status = 'pact'
  r.value = clamp(r.value + 8, 0, 100)
  state.relations[relKey(a, b)] = r
  addLog(state, `${factionOf(a).name} and ${factionOf(b).name} swear a Blood-Oath of non-aggression.`, 'diplomacy')
}

// ── Region helpers ──────────────────────────────────────────
export function regionOwner(state, regionId) {
  return state.regions[regionId].owner
}

export function countRegions(state, factionId) {
  return Object.values(state.regions).filter(r => r.owner === factionId).length
}

export function ownedRegionIds(state, factionId) {
  return REGIONS.filter(r => state.regions[r.id].owner === factionId).map(r => r.id)
}

export function isCapital(state, regionId, factionId = state.regions[regionId].owner) {
  return REGION_MAP[regionId].capitalOf === factionId
}

export function regionIncome(state, regionId) {
  const info = REGION_MAP[regionId]
  const rs = state.regions[regionId]
  if (rs.owner === 'wild') return 0
  const mult = 1 + 0.30 * (rs.buildings.market || 0)
  return Math.round(info.baseIncome * mult * factionOf(rs.owner).incomeMult)
}

export function regionDefenseBonus(state, regionId) {
  const rs = state.regions[regionId]
  return (REGION_MAP[regionId].defBonus || 0) + 0.06 * (rs.buildings.walls || 0)
}

export function armyGeneralDef(army) {
  if (!army?.general) return null
  const def = UNITS[army.general]
  return def?.general ? def : null
}

export function armyGeneralHp(army) {
  if (!army?.general || !UNITS[army.general]?.general) return 0
  return clamp(army.generalHp ?? 100, 0, 100)
}

export function unitUpkeep(u) { return UNITS[u.type].upkeep }
export function getArmyUpkeep(army) {
  const g = armyGeneralDef(army)
  const generalUpkeep = g && armyGeneralHp(army) >= 10 ? g.upkeep : 0
  return army.units.reduce((s, u) => s + unitUpkeep(u), 0) + generalUpkeep
}

export function getFactionIncome(state, factionId) {
  if (factionId === 'wild') return { gross: 0, upkeep: 0, net: 0 }
  let gross = 0
  for (const r of REGIONS) if (state.regions[r.id].owner === factionId) gross += regionIncome(state, r.id)
  let upkeep = 0
  for (const a of state.armies) if (a.faction === factionId) upkeep += getArmyUpkeep(a)
  return { gross, upkeep, net: gross - upkeep }
}

export function buildingCost(state, regionId, type) {
  const rs = state.regions[regionId]
  const def = BUILDINGS[type]
  const lvl = rs.buildings[type] || 0
  const ownerF = factionOf(rs.owner)
  return Math.round(def.baseCost * (1 + 0.65 * lvl) * (1 - (ownerF.buildDiscount || 0)))
}

export function recruitCost(state, factionId, unitType) {
  const f = factionOf(factionId)
  return Math.round(UNITS[unitType].cost * (1 - (f.recruitDiscount || 0)))
}

export function canBuild(state, regionId, type) {
  const rs = state.regions[regionId]
  const def = BUILDINGS[type]
  if (!def) return { ok: false, reason: 'Unknown structure.' }
  if ((rs.buildings[type] || 0) >= def.max) return { ok: false, reason: 'Already at maximum level.' }
  if (rs.construction) return { ok: false, reason: 'Another project is already under construction.' }
  if (state.amber < buildingCost(state, regionId, type)) return { ok: false, reason: 'Not enough amber.' }
  return { ok: true }
}

export function maxMovesFor(factionId) {
  return 1 + (factionOf(factionId).moveBonus || 0)
}

// ── Armies ──────────────────────────────────────────────────
export function unitPower(u) {
  return UNITS[u.type].power * clamp(u.hp, 0, 100) / 100
}

export function getArmyPower(army) {
  const g = armyGeneralDef(army)
  const gp = g ? g.power * clamp(armyGeneralHp(army), 0, 100) / 100 : 0
  return Math.round(army.units.reduce((s, u) => s + unitPower(u), 0) + gp)
}

export function getArmiesAt(state, regionId, factionId = null) {
  return state.armies.filter(a => a.regionId === regionId && (!factionId || a.faction === factionId))
}

export function getArmy(state, armyId) {
  return state.armies.find(a => a.id === armyId) || null
}

export function getGarrisonTypes(state, regionId) {
  const info = REGION_MAP[regionId]
  const rs = state.regions[regionId]
  const owner = rs.owner
  if (owner === 'wild') return [...info.wildUnits]
  const def = BUILDINGS
  let count = 2 + (rs.buildings.hatchery || 0) + (rs.buildings.walls || 0) + (isCapital(state, regionId) ? 1 : 0)
  count = Math.min(count, 7)
  const roster = FACTIONS[owner].roster
  const types = []
  for (let i = 0; i < count; i++) types.push(roster[i % roster.length])
  return types
}

export function getGarrisonUnits(state, regionId) {
  return getGarrisonTypes(state, regionId).map(type => ({ type, hp: 100, origin: 'garrison' }))
}

export function getGarrisonPower(state, regionId) {
  return Math.round(getGarrisonTypes(state, regionId).reduce((s, t) => s + UNITS[t].power, 0))
}

export function getArmyCount(state, factionId) {
  return state.armies.filter(a => a.faction === factionId).length
}

function nextArmyName(state, factionId) {
  const names = ARMY_NAMES[factionId] || ['War Host']
  const used = new Set(state.armies.map(a => a.name))
  for (const n of names) if (!used.has(n)) return n
  let i = 2
  while (used.has(`${names[0]} ${i}`)) i++
  return `${names[0]} ${i}`
}

export function musterHost(state, regionId, factionId = state.playerFaction) {
  const rs = state.regions[regionId]
  if (rs.owner !== factionId) return { ok: false, reason: 'You do not control this province.' }
  if (getArmiesAt(state, regionId, factionId).length > 0) return { ok: false, reason: 'A host is already stationed here.' }
  if (state.amber < MUSTER_COST) return { ok: false, reason: 'Not enough amber to muster a host.' }
  state.amber -= MUSTER_COST
  const army = {
    id: 'a' + state.nextArmyId++,
    faction: factionId,
    name: nextArmyName(state, factionId),
    regionId,
    moves: maxMovesFor(factionId),
    units: [],
    emptyHost: true,
  }
  state.armies.push(army)
  if (factionId === state.playerFaction) addLog(state, `A new host is mustered at ${REGION_MAP[regionId].name}.`, 'army')
  return { ok: true, army }
}

export function disbandArmy(state, armyId) {
  const idx = state.armies.findIndex(a => a.id === armyId)
  if (idx >= 0) {
    const a = state.armies[idx]
    state.armies.splice(idx, 1)
    if (state.selection.armyId === armyId) state.selection.armyId = null
    return { ok: true, army: a }
  }
  return { ok: false }
}

export function recruitUnit(state, armyId, unitType, factionId = state.playerFaction) {
  const army = getArmy(state, armyId)
  const def = UNITS[unitType]
  if (!army) return { ok: false, reason: 'No host selected.' }
  if (army.faction !== factionId) return { ok: false, reason: 'You can only recruit for your own host.' }
  if (!def) return { ok: false, reason: 'Unknown regiment.' }
  const roster = factionOf(army.faction).roster || []
  if (!roster.includes(unitType)) return { ok: false, reason: 'Not available to your empire.' }
  if (army.units.length >= MAX_ARMY_UNITS) return { ok: false, reason: 'This host is at full strength (6 regiments).' }
  const rs = state.regions[army.regionId]
  if (rs.owner !== army.faction) return { ok: false, reason: 'Recruitment requires a friendly province.' }
  const cost = recruitCost(state, army.faction, unitType)
  if (state.amber < cost) return { ok: false, reason: 'Not enough amber.' }
  state.amber -= cost
  army.units.push({ type: unitType, hp: 100 })
  delete army.emptyHost
  if (army.faction === state.playerFaction) addLog(state, `${def.name} joins ${army.name} in ${REGION_MAP[army.regionId].name}.`, 'army')
  return { ok: true, cost }
}

export function healArmies(state, factionId, amount = 18) {
  for (const a of state.armies) {
    if (a.faction !== factionId) continue
    if (state.regions[a.regionId]?.owner === factionId) {
      for (const u of a.units) u.hp = Math.min(100, u.hp + amount)
      if (armyGeneralDef(a)) a.generalHp = Math.min(100, armyGeneralHp(a) + amount)
    }
  }
}

export function resetMoves(state, factionId) {
  const m = maxMovesFor(factionId)
  for (const a of state.armies) {
    if (a.faction === factionId) { a.moves = m; a.maxMoves = m }
  }
}

export function cleanupArmies(state) {
  for (const a of state.armies) {
    a.units = a.units.filter(u => u.hp >= 10)
    if (a.general) {
      const gdef = UNITS[a.general]
      if (!gdef?.general || armyGeneralHp(a) < 10) {
        if (gdef?.general && a.faction === state.playerFaction) addLog(state, `${gdef.name} has fallen in battle.`, 'defeat')
        a.general = null
        a.generalHp = 0
      } else if (a.generalHp == null) {
        a.generalHp = armyGeneralHp(a)
      }
    }
    if (a.units.length) delete a.emptyHost
  }
  // A host wiped out in battle takes its general with it.
  for (const a of state.armies) {
    if (a.units.length === 0 && !a.emptyHost && a.general) {
      const gdef = UNITS[a.general]
      if (gdef?.general && a.faction === state.playerFaction) addLog(state, `${gdef.name} has fallen with the host.`, 'defeat')
      a.general = null
      a.generalHp = 0
    }
  }
  // Freshly mustered hosts stay on the map (awaiting recruits) while their province is held.
  state.armies = state.armies.filter(a =>
    a.units.length > 0 || (a.emptyHost && state.regions[a.regionId]?.owner === a.faction))
  if (state.selection.armyId && !state.armies.some(a => a.id === state.selection.armyId)) state.selection.armyId = null
}

export function canMarchInto(state, factionId, regionId) {
  const owner = state.regions[regionId].owner
  if (owner === factionId) return true
  if (owner === 'wild') return true
  return atWar(state, factionId, owner)
}

// ── Buildings & turn upkeep ─────────────────────────────────
export function completeConstructions(state, factionId) {
  const done = []
  for (const r of REGIONS) {
    const rs = state.regions[r.id]
    if (rs.owner !== factionId || !rs.construction) continue
    rs.construction.turnsLeft -= 1
    if (rs.construction.turnsLeft <= 0) {
      const type = rs.construction.type
      rs.buildings[type] = Math.min(BUILDINGS[type].max, (rs.buildings[type] || 0) + 1)
      rs.construction = null
      done.push({ regionId: r.id, type })
    }
  }
  return done
}

export function beginFactionTurn(state, factionId) {
  const inc = factionId === 'wild' ? { gross: 0, upkeep: 0, net: 0 } : getFactionIncome(state, factionId)
  // Treasury accounting differs by caller: the player is credited in beginPlayerTurn,
  // while AI factions spend a separate notional war chest in runAiEconomy.
  const completed = completeConstructions(state, factionId)
  resetMoves(state, factionId)
  healArmies(state, factionId)
  cleanupArmies(state)
  return { income: inc, completed }
}

/** Start of a new player turn after the AI has acted. */
export function beginPlayerTurn(state) {
  const f = state.playerFaction
  const inc = getFactionIncome(state, f)
  state.amber = Math.max(0, state.amber + inc.net)
  state.stats.goldEarned += Math.max(0, inc.net)
  const completed = completeConstructions(state, f)
  for (const c of completed) addLog(state, `${BUILDINGS[c.type].name} completed in ${REGION_MAP[c.regionId].name}.`, 'build')
  resetMoves(state, f)
  healArmies(state, f, 20)
  cleanupArmies(state)
  state.turn += 1
  const event = rollEvent(state)
  return { income: inc, completed, event }
}

const RANDOM_EVENTS = [
  { text: 'Amber tides wash a fortune onto your shores. (+45 amber)', delta: 45, type: 'boon' },
  { text: 'A meteor shower lights the sky; your priests read it as a blessing. (+30 amber)', delta: 30, type: 'boon' },
  { text: 'A migrating herd is culled by your hunters. (+28 amber)', delta: 28, type: 'boon' },
  { text: 'Old bones are dug from the tar and sold to Skytalon alchemists. (+36 amber)', delta: 36, type: 'boon' },
  { text: 'A drought scorches the lowlands. Granaries must be refilled. (−22 amber)', delta: -22, type: 'warning' },
  { text: 'A sickness sweeps the nests. Offerings are made to the old gods. (−18 amber)', delta: -18, type: 'warning' },
]

function rollEvent(state) {
  if (state.turn < 3) return null
  if (Math.random() > 0.38) return null
  const ev = pick(RANDOM_EVENTS)
  state.amber = Math.max(0, state.amber + ev.delta)
  addLog(state, ev.text, ev.type)
  return ev
}

// ── Battle rosters ──────────────────────────────────────────
function makeRosterEntry(key, unit, opts) {
  return { key, type: unit.type, hp: clamp(Math.round(unit.hp), 0, 100), ...opts }
}

function hasBattleGeneral(army) {
  return !!armyGeneralDef(army) && armyGeneralHp(army) >= 10
}

function makeGeneralRosterEntry(key, army) {
  return {
    key,
    type: army.general,
    hp: clamp(Math.round(armyGeneralHp(army)), 0, 100),
    armyId: army.id,
    unitIndex: -1,
    origin: 'army',
    general: true,
  }
}

export function rosterPower(roster) {
  return roster.reduce((s, u) => s + UNITS[u.type].power * u.hp / 100, 0)
}

function collectDefenseRoster(state, regionId, factionId) {
  const roster = []
  let n = 0
  if (factionId !== 'wild') {
    // Stationed field armies first, then the settlement garrison.
    for (const army of getArmiesAt(state, regionId, factionId)) {
      if (roster.length >= MAX_BATTLE_UNITS) break
      if (hasBattleGeneral(army)) roster.push(makeGeneralRosterEntry('d' + n++, army))
      for (let i = 0; i < army.units.length; i++) {
        if (roster.length >= MAX_BATTLE_UNITS) break
        roster.push(makeRosterEntry('d' + n++, army.units[i], { armyId: army.id, unitIndex: i, origin: 'army' }))
      }
    }
  }
  if (roster.length < MAX_BATTLE_UNITS) {
    for (const g of getGarrisonUnits(state, regionId)) {
      if (roster.length >= MAX_BATTLE_UNITS) break
      roster.push(makeRosterEntry('d' + n++, g, { origin: 'garrison' }))
    }
  }
  return roster
}

function collectAttackRoster(army) {
  const roster = []
  let n = 0
  if (hasBattleGeneral(army) && roster.length < MAX_BATTLE_UNITS) {
    roster.push(makeGeneralRosterEntry('a' + n++, army))
  }
  const room = MAX_BATTLE_UNITS - roster.length
  army.units.slice(0, Math.max(0, room)).forEach((u, i) => {
    roster.push(makeRosterEntry('a' + n++, u, { armyId: army.id, unitIndex: i, origin: 'army' }))
  })
  return roster
}

function defenderNameFor(state, regionId, factionId) {
  const armies = factionId === 'wild' ? [] : getArmiesAt(state, regionId, factionId).filter(a => a.units.length > 0)
  if (!armies.length) return `${factionOf(factionId).short} Garrison`
  if (armies.length === 1) return `${armies[0].name} & Garrison`
  return `${armies[0].name} & Allies`
}

/** Setup for a player (or AI) army attacking an adjacent province. */
export function buildAttackSetup(state, armyId, targetId) {
  const army = getArmy(state, armyId)
  const rs = state.regions[targetId]
  const info = REGION_MAP[targetId]
  const defenderFaction = rs.owner
  const defRoster = collectDefenseRoster(state, targetId, defenderFaction)
  const attRoster = collectAttackRoster(army)
  const defBonus = regionDefenseBonus(state, targetId)
  return {
    kind: 'attack',
    regionId: targetId,
    regionName: info.name,
    fromRegionId: army.regionId,
    attackerFaction: army.faction,
    defenderFaction,
    attackerArmyId: army.id,
    attackerName: army.name,
    defenderName: defenderNameFor(state, targetId, defenderFaction),
    attackerRoster: attRoster,
    defenderRoster: defRoster,
    defBonus,
    isPlayerAttacker: army.faction === state.playerFaction,
    isPlayerDefender: defenderFaction === state.playerFaction,
    playerFaction: state.playerFaction,
    biome: info.biome,
    terrain: info.terrain,
  }
}

/** Setup for an AI warband descending on one of the player's provinces. */
export function buildDefenseSetup(state, pending) {
  const army = getArmy(state, pending.attackerArmyId)
  const rs = state.regions[pending.regionId]
  const info = REGION_MAP[pending.regionId]
  const defenderFaction = rs.owner
  const defRoster = collectDefenseRoster(state, pending.regionId, defenderFaction)
  const attRoster = collectAttackRoster(army)
  return {
    kind: 'defense',
    regionId: pending.regionId,
    regionName: info.name,
    fromRegionId: army.regionId,
    attackerFaction: army.faction,
    defenderFaction,
    attackerArmyId: army.id,
    attackerName: army.name,
    defenderName: defenderNameFor(state, pending.regionId, defenderFaction),
    attackerRoster: attRoster,
    defenderRoster: defRoster,
    defBonus: regionDefenseBonus(state, pending.regionId),
    isPlayerAttacker: false,
    isPlayerDefender: true,
    playerFaction: state.playerFaction,
    biome: info.biome,
    terrain: info.terrain,
  }
}

export function setupPower(setup) {
  return {
    attacker: Math.round(rosterPower(setup.attackerRoster)),
    defender: Math.round(rosterPower(setup.defenderRoster) * (1 + (setup.defBonus || 0))),
    defBonusPct: Math.round((setup.defBonus || 0) * 100),
  }
}

// ── Auto-resolve ────────────────────────────────────────────
export function autoResolveBattle(setup) {
  const attRaw = rosterPower(setup.attackerRoster)
  const defRaw = rosterPower(setup.defenderRoster) * (1 + (setup.defBonus || 0))
  const attRoll = attRaw * rand(0.86, 1.14)
  const defRoll = defRaw * rand(0.86, 1.14)
  const winner = attRoll >= defRoll ? 'attacker' : 'defender'
  const winRoster = winner === 'attacker' ? setup.attackerRoster : setup.defenderRoster
  const loseRoster = winner === 'attacker' ? setup.defenderRoster : setup.attackerRoster
  const ratio = clamp((winner === 'attacker' ? defRaw : attRaw) / Math.max(1, winner === 'attacker' ? attRaw : defRaw), 0, 1.25)
  const winLoss = clamp(0.20 + 0.46 * ratio, 0.12, 0.80)
  const survivors = {}
  for (const u of winRoster) {
    const loss = clamp(winLoss * rand(0.72, 1.28), 0.05, 0.92)
    const hp = Math.round(u.hp * (1 - loss))
    survivors[u.key] = hp >= 10 ? clamp(hp, 10, u.hp) : 0
  }
  const surviveChance = clamp(0.48 - 0.34 * ratio, 0.06, 0.5)
  for (const u of loseRoster) {
    if (Math.random() < surviveChance) survivors[u.key] = clamp(Math.round(u.hp * rand(0.16, 0.44)), 10, u.hp)
    else survivors[u.key] = 0
  }
  return {
    winner,
    survivors,
    auto: true,
    attackerPower: Math.round(attRaw),
    defenderPower: Math.round(defRaw),
  }
}

function applyRosterSurvivors(roster, survivors) {
  const updates = new Map()
  for (const e of roster) {
    if (e.origin !== 'army' || !e.armyId) continue
    if (!updates.has(e.armyId)) updates.set(e.armyId, new Map())
    updates.get(e.armyId).set(e.unitIndex, clamp(Math.round(survivors[e.key] ?? 0), 0, 100))
  }
  return updates
}

function applyArmyUpdates(state, updates) {
  for (const [armyId, map] of updates) {
    const army = state.armies.find(a => a.id === armyId)
    if (!army) continue
    for (const [idx, hp] of map) {
      if (idx === -1 && armyGeneralDef(army)) army.generalHp = hp >= 10 ? hp : 0
    }
    army.units = army.units.map((u, i) => {
      if (!map.has(i)) return u
      return { ...u, hp: map.get(i) }
    }).filter(u => u.hp >= 10)
  }
}

/**
 * Apply a finished battle to the campaign state. Handles survivors, retreats,
 * conquest, plunder and chronicle entries.
 */
export function applyBattleOutcome(state, setup, result) {
  const regionState = state.regions[setup.regionId]
  const info = REGION_MAP[setup.regionId]
  const playerF = state.playerFaction
  const winner = result.winner
  const priorAttackerHp = setup.attackerRoster.reduce((s, e) => s + (e.origin === 'army' ? e.hp : 0), 0)
  const priorDefenderHp = setup.defenderRoster.reduce((s, e) => s + (e.origin === 'army' ? e.hp : 0), 0)

  // Apply survivors to armies on both sides first.
  const attUpdates = applyRosterSurvivors(setup.attackerRoster, result.survivors)
  const defUpdates = applyRosterSurvivors(setup.defenderRoster, result.survivors)

  let plunder = 0
  let captured = false
  let playerWon = (winner === 'attacker') === !!setup.isPlayerAttacker

  if (winner === 'attacker') {
    // Defending field armies are scattered when the province falls.
    for (const army of state.armies) {
      if (army.faction === setup.defenderFaction && army.regionId === setup.regionId) army.units = []
    }
    applyArmyUpdates(state, attUpdates)
    const attackerArmy = state.armies.find(a => a.id === setup.attackerArmyId)
    if (attackerArmy) {
      attackerArmy.regionId = setup.regionId
      attackerArmy.moves = 0
    }
    regionState.owner = setup.attackerFaction
    regionState.construction = null
    regionState.buildings.walls = Math.max(0, (regionState.buildings.walls || 0) - 1)
    captured = true

    const defLabel = setup.defenderFaction === 'wild' ? 'the wild beasts' : factionOf(setup.defenderFaction).name
    if (setup.attackerFaction === playerF) {
      const gain = Math.round((58 + info.baseIncome * 2) * (FACTIONS[playerF].lootMult || 1))
      state.amber += gain
      plunder = gain
      state.stats.regionsCaptured += 1
      addLog(state, `${info.name} has fallen to ${setup.attackerName}! Plunder: ${gain} amber.`, 'victory')
    } else {
      addLog(state, `${factionOf(setup.attackerFaction).name} seizes ${info.name} from ${defLabel}.`, setup.defenderFaction === playerF ? 'defeat' : 'war')
    }
  } else {
    applyArmyUpdates(state, attUpdates)
    applyArmyUpdates(state, defUpdates)
    const attackerArmy = state.armies.find(a => a.id === setup.attackerArmyId)
    if (attackerArmy) {
      const fromOwner = state.regions[setup.fromRegionId]?.owner
      if (fromOwner === setup.attackerFaction && attackerArmy.units.length) {
        attackerArmy.regionId = setup.fromRegionId
      } else {
        attackerArmy.units = []
      }
      attackerArmy.moves = 0
    }
    const defLabel = setup.defenderFaction === 'wild' ? 'the wild beasts' : setup.defenderName
    if (setup.defenderFaction === playerF) {
      addLog(state, `${defLabel} hold ${info.name} against ${factionOf(setup.attackerFaction).name}!`, 'victory')
    } else if (setup.attackerFaction === playerF) {
      addLog(state, `${setup.attackerName} is thrown back from ${info.name} by ${defLabel}.`, 'defeat')
    } else if (setup.defenderFaction === 'wild') {
      addLog(state, `${factionOf(setup.attackerFaction).name}'s warband is mauled by wild beasts in ${info.name}.`, 'war')
    } else {
      addLog(state, `${factionOf(setup.defenderFaction).name} repels ${factionOf(setup.attackerFaction).name} at ${info.name}.`, 'war')
    }
  }

  if (setup.isPlayerAttacker || setup.isPlayerDefender) {
    if (playerWon) state.stats.battlesWon += 1
    else state.stats.battlesLost += 1
    // Count player regiments lost
    const afterAtt = setup.attackerFaction === playerF ? sumRosterHpByOrigin(setup.attackerRoster, result.survivors, state) : 0
    const afterDef = setup.defenderFaction === playerF ? sumRosterHpByOrigin(setup.defenderRoster, result.survivors, state) : 0
    const before = (setup.attackerFaction === playerF ? priorAttackerHp : 0) + (setup.defenderFaction === playerF ? priorDefenderHp : 0)
    if (captured && setup.defenderFaction === playerF) state.stats.unitsLost += Math.round(priorDefenderHp / 100)
    else if (!playerWon) state.stats.unitsLost += Math.max(0, Math.round((before - afterAtt - afterDef) / 100))
  }

  cleanupArmies(state)
  return { winner, captured, plunder, playerWon, regionName: info.name }
}

function sumRosterHpByOrigin(roster, survivors, state) {
  let sum = 0
  for (const e of roster) {
    if (e.origin !== 'army') continue
    const army = state.armies.find(a => a.id === e.armyId)
    if (!army) continue
    const u = army.units.find((_, i) => i === e.unitIndex)
    if (u) sum += u.hp
  }
  return sum
}

// ── Game over ───────────────────────────────────────────────
export function checkGameOver(state) {
  if (state.gameOver || state.flags.freePlay) return state.gameOver
  const p = state.playerFaction
  const pc = countRegions(state, p)
  if (pc === 0) return 'defeat'
  if (pc >= WIN_REGIONS) return 'victory'
  for (const fid of ['verdant', 'ashfang', 'skytalon']) {
    if (fid !== p && countRegions(state, fid) >= WIN_REGIONS) return 'defeat'
  }
  return null
}

export function factionEliminated(state, factionId) {
  if (factionId === 'wild') return false
  return countRegions(state, factionId) === 0 && state.armies.every(a => a.faction !== factionId)
}

// ── AI ──────────────────────────────────────────────────────
function aiDefensePower(state, regionId, defenderFaction) {
  const roster = collectDefenseRoster(state, regionId, defenderFaction)
  return rosterPower(roster) * (1 + regionDefenseBonus(state, regionId))
}

function chooseAiTarget(state, army) {
  const neighbors = REGION_NEIGHBORS[army.regionId] || []
  const ownPower = getArmyPower(army)
  let best = null
  let bestScore = -Infinity
  for (const targetId of neighbors) {
    const owner = state.regions[targetId].owner
    if (owner === army.faction) continue
    if (owner !== 'wild' && !atWar(state, army.faction, owner)) continue
    const defPower = aiDefensePower(state, targetId, owner)
    const threshold = owner === 'wild' ? 0.92 : 1.12
    const mood = rand(0.90, 1.12)
    if (ownPower * mood < defPower * threshold) continue
    const info = REGION_MAP[targetId]
    let score = defPower * 0.35 - ownPower * 0.12 + info.baseIncome * 0.55 + rand(0, 45)
    if (owner === state.playerFaction) score += 14
    if (info.capitalOf === owner) score += 18
    if (score > bestScore) { bestScore = score; best = targetId }
  }
  return best
}

function aiBuildAndRecruit(state, factionId, hooks) {
  const f = FACTIONS[factionId]
  // Construction: at most one project begun per turn, and only with a comfortable treasury.
  const buildCandidates = []
  for (const regionId of ownedRegionIds(state, factionId)) {
    const rs = state.regions[regionId]
    if (rs.construction) continue
    for (const b of BUILDING_LIST) {
      if ((rs.buildings[b.id] || 0) >= b.max) continue
      const cost = buildingCost(state, regionId, b.id)
      if (state.amber < cost + 120) continue
      let weight = 1
      if (b.id === 'market') weight = 1.25
      if (b.id === 'walls' && (REGION_MAP[regionId].capitalOf === factionId)) weight = 1.4
      if (b.id === 'hatchery') weight = 1.05
      buildCandidates.push({ regionId, type: b.id, cost, weight })
    }
  }
  if (buildCandidates.length && Math.random() < 0.75) {
    const weighted = buildCandidates.flatMap(c => Array(Math.ceil(c.weight * 4)).fill(c))
    const c = pick(weighted)
    if (state.amber >= c.cost + 100) {
      state.amber -= c.cost
      state.regions[c.regionId].construction = { type: c.type, turnsLeft: 1 }
    }
  }
  // Recruitment: reinforce hosts stationed in friendly provinces.
  let recruits = 0
  const armyCandidates = state.armies.filter(a => a.faction === factionId && a.regionId && state.regions[a.regionId].owner === factionId)
  for (let pass = 0; pass < 2 && recruits < 2; pass++) {
    for (const army of armyCandidates) {
      if (recruits >= 2) break
      if (!state.armies.includes(army) || army.units.length >= MAX_ARMY_UNITS) continue
      const affordable = f.roster.filter(t => recruitCost(state, factionId, t) + 55 <= state.amber)
      if (!affordable.length) continue
      // Prefer variety and stronger units when rich.
      const sorted = [...affordable].sort((a, b) => UNITS[b].power - UNITS[a].power)
      const has = new Set(army.units.map(u => u.type))
      const fresh = sorted.find(t => !has.has(t))
      const type = fresh && Math.random() < 0.65 ? fresh : pick(sorted)
      const cost = recruitCost(state, factionId, type)
      if (state.amber < cost) continue
      state.amber -= cost
      army.units.push({ type, hp: 100 })
      recruits++
    }
  }
  // Rebuild a destroyed host if the empire has the means.
  if (getArmyCount(state, factionId) < 2 && state.amber >= 150) {
    const home = ownedRegionIds(state, factionId).find(id => !getArmiesAt(state, id, factionId).length)
    if (home) {
      state.amber -= MUSTER_COST
      const army = {
        id: 'a' + state.nextArmyId++, faction: factionId, name: nextArmyName(state, factionId),
        regionId: home, moves: maxMovesFor(factionId), units: [],
      }
      state.armies.push(army)
      const t = f.roster.find(t => recruitCost(state, factionId, t) <= state.amber - 55)
      const t2 = f.roster.find(t => recruitCost(state, factionId, t) <= state.amber - 55) || t
      if (t) { state.amber -= recruitCost(state, factionId, t); army.units.push({ type: t, hp: 100 }) }
      if (t2) { state.amber -= recruitCost(state, factionId, t2); army.units.push({ type: t2, hp: 100 }) }
    }
  }
}

async function runAiFaction(state, factionId, hooks) {
  const f = FACTIONS[factionId]
  const pending = []
  // War declaration check against the player
  const playerF = state.playerFaction
  const rel = getRelation(state, factionId, playerF)
  if (rel.status === 'peace') {
    const myPower = estimateFactionPower(state, factionId)
    const theirPower = estimateFactionPower(state, playerF)
    if (rel.value < 36 && myPower > theirPower * 1.05 && Math.random() < 0.28) {
      declareWar(state, factionId, playerF)
      hooks.notify?.(`${f.name} has declared war on you!`, 'war')
    }
  }
  if (!ownedRegionIds(state, factionId).length) return pending

  // Income for the AI faction (abstracted treasury; amber in state represents the player's treasury)
  completeConstructions(state, factionId)
  resetMoves(state, factionId)
  healArmies(state, factionId, 18)
  cleanupArmies(state)
  hooks.onUpdate?.()
  await hooks.delay(180)

  // Build & recruit with a notional AI war chest (kept separate from the player's amber).
  runAiEconomy(state, factionId)
  hooks.onUpdate?.()
  await hooks.delay(120)

  const armyIds = state.armies.filter(a => a.faction === factionId).map(a => a.id)
  for (const armyId of armyIds) {
    let guard = 0
    while (guard++ < 4) {
      const army = getArmy(state, armyId)
      if (!army || !army.units.length || army.moves <= 0) break
      if (state.regions[army.regionId].owner !== factionId) {
        // Army was displaced by a counterattack
        if (state.regions[army.regionId]?.owner !== undefined) army.regionId = ownedRegionIds(state, factionId)[0] || army.regionId
      }
      const targetId = chooseAiTarget(state, army)
      if (!targetId) break
      const owner = state.regions[targetId].owner
      if (owner === playerF) {
        // Player chooses how to fight this battle later.
        army.moves = 0
        pending.push({ attackerArmyId: army.id, regionId: targetId, fromRegionId: army.regionId, attackerFaction: factionId })
        break
      }
      const setup = buildAttackSetup(state, army.id, targetId)
      hooks.onStatus?.(`${f.name} moves against ${REGION_MAP[targetId].name}…`)
      await hooks.delay(260)
      const result = autoResolveBattle(setup)
      applyBattleOutcome(state, setup, result)
      hooks.onUpdate?.()
      await hooks.delay(240)
      // Attacker that won has 0 moves left after applyBattleOutcome; skytalon armies have 2 moves but an attack consumes all.
    }
  }
  return pending
}

function estimateFactionPower(state, factionId) {
  let p = 0
  for (const a of state.armies) if (a.faction === factionId) p += getArmyPower(a)
  for (const r of REGIONS) {
    const rs = state.regions[r.id]
    if (rs.owner === factionId) p += getGarrisonPower(state, r.id) * 0.55
  }
  return p
}

/** AI factions spend a notional war chest tracked on state.aiTreasury. */
function runAiEconomy(state, factionId) {
  if (!state.aiTreasury) state.aiTreasury = {}
  const f = FACTIONS[factionId]
  const inc = getFactionIncome(state, factionId)
  state.aiTreasury[factionId] = Math.max(0, (state.aiTreasury[factionId] || 80) + inc.net)
  let gold = state.aiTreasury[factionId]
  // Build one structure if affordable with reserve
  const candidates = []
  for (const regionId of ownedRegionIds(state, factionId)) {
    const rs = state.regions[regionId]
    if (rs.construction) continue
    for (const b of BUILDING_LIST) {
      if ((rs.buildings[b.id] || 0) >= b.max) continue
      const cost = buildingCost(state, regionId, b.id)
      if (gold < cost + 40) continue
      candidates.push({ regionId, type: b.id, cost })
    }
  }
  if (candidates.length && Math.random() < 0.8) {
    const c = pick(candidates)
    gold -= c.cost
    state.regions[c.regionId].construction = { type: c.type, turnsLeft: 1 }
  }
  // Recruit up to two regiments
  let recruits = 0
  const hosts = state.armies.filter(a => a.faction === factionId && state.regions[a.regionId]?.owner === factionId)
  for (const army of hosts) {
    if (recruits >= 2) break
    if (army.units.length >= MAX_ARMY_UNITS) continue
    const affordable = f.roster.filter(t => recruitCost(state, factionId, t) + 30 <= gold)
    if (!affordable.length) continue
    const type = pick(affordable)
    gold -= recruitCost(state, factionId, type)
    army.units.push({ type, hp: 100 })
    recruits++
  }
  // Replace a shattered host
  if (hosts.length < 2 && gold >= 190) {
    const home = ownedRegionIds(state, factionId).find(id => !getArmiesAt(state, id, factionId).length) || FACTIONS[factionId].capital
    if (state.regions[home].owner === factionId) {
      gold -= MUSTER_COST
      const army = { id: 'a' + state.nextArmyId++, faction: factionId, name: nextArmyName(state, factionId), regionId: home, moves: maxMovesFor(factionId), units: [] }
      state.armies.push(army)
      for (let i = 0; i < 2; i++) {
        const t = f.roster.find(t => recruitCost(state, factionId, t) <= gold - 20)
        if (!t) break
        gold -= recruitCost(state, factionId, t)
        army.units.push({ type: t, hp: 100 })
      }
    }
  }
  state.aiTreasury[factionId] = gold
}

/**
 * Run every AI faction in sequence. `hooks` supplies UI integration:
 *  - onUpdate(): repaint campaign UI/map
 *  - delay(ms): async pause for readable pacing
 *  - notify(text, tone): toast
 *  - onStatus(text): AI phase banner text
 *  - resolvePendingDefense(pending): async, lets the player fight/auto-resolve
 */
export async function runAiPhase(state, hooks) {
  const order = ['ashfang', 'verdant', 'skytalon'].filter(id => id !== state.playerFaction)
  const pending = []
  if (!state.aiTreasury) {
    state.aiTreasury = { verdant: 120, ashfang: 70, skytalon: 110 }
  }
  for (const fid of order) {
    if (state.gameOver) break
    const hasLand = ownedRegionIds(state, fid).length > 0
    if (!hasLand) continue
    // reset AI seed income accounting handled inside runAiFaction/economy
    const p = await runAiFaction(state, fid, hooks)
    pending.push(...p)
    hooks.onUpdate?.()
    await hooks.delay(200)
  }
  for (const p of pending) {
    if (state.gameOver) break
    if (typeof hooks.resolvePendingDefense === 'function') {
      await hooks.resolvePendingDefense(p)
    }
    hooks.onUpdate?.()
    if (checkGameOver(state)) {
      state.gameOver = checkGameOver(state)
      break
    }
  }
  return pending
}

/** After AI phase: start the next player turn, advance clock and check end conditions. */
export function finishRound(state) {
  const res = beginPlayerTurn(state)
  state.selection.armyId = null
  return res
}

// Export some internals for UI/tests
export const __test = { collectDefenseRoster, applyRosterSurvivors }
