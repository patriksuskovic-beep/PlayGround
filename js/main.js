// Saurian Empires — application shell: title flow, campaign UI, battles, saves.
import {
  FACTIONS, UNITS, REGION_MAP, BUILDINGS, BUILDING_LIST, THEMES, factionOf,
  eraForTurn, WIN_REGIONS, MAX_ARMY_UNITS, MUSTER_COST,
} from './data.js'
import { REGION_NEIGHBORS } from './geo.js'
import {
  createCampaign, loadGame, saveGame, clearSave,
  getRelation, atWar, relationLabel, declareWar, makePeace, makePact, changeRelation,
  regionIncome, regionDefenseBonus, getFactionIncome, buildingCost, recruitCost, canBuild,
  getArmiesAt, getArmy, getGarrisonTypes, getGarrisonPower, getArmyPower, getArmyCount,
  armyGeneralDef, armyGeneralHp,
  ownedRegionIds, isCapital, countRegions, musterHost, disbandArmy, recruitUnit,
  canMarchInto, maxMovesFor, addLog, buildAttackSetup, buildDefenseSetup, setupPower,
  autoResolveBattle, applyBattleOutcome, runAiPhase, finishRound, checkGameOver, factionEliminated,
} from './campaign.js'
import { CampaignMap } from './campaign-map.js'
import { Battle } from './battle.js'
import { icon, emblem } from './icons.js'
import { sfx, toggleMute, isMuted } from './audio.js'
import { dinoPortrait } from './art.js'

const $ = id => document.getElementById(id)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const NARROW = () => window.innerWidth <= 900

// ── App state ───────────────────────────────────────────────
let state = null
let map = null
let battle = null
let campaignActive = false
let aiBusy = false
let selectedFaction = 'verdant'
let modalType = null
let modalClosable = true
let pendingBattle = null
let pendingConfirm = null
let lastPanelKey = ''
let lastFocusKey = ''

try {
  const savedPick = localStorage.getItem('saurian-empires-picked')
  if (savedPick && FACTIONS[savedPick]) selectedFaction = savedPick
} catch { /* ignore */ }

// ── Small helpers ───────────────────────────────────────────
const ownerLabel = fid => (fid === 'wild' ? 'Wild Beasts' : factionOf(fid).name)
const rosterEntry = (type, fid, opts = {}) => dinoPortrait(type, fid, opts)

function toast(text, tone = 'info') {
  const root = campaignActive ? $('toasts') : $('toasts-global')
  if (!root) return
  while (root.children.length >= 4) root.firstElementChild.remove()
  const el = document.createElement('div')
  el.className = `toast toast-${tone}`
  el.textContent = text
  root.appendChild(el)
  setTimeout(() => {
    el.classList.add('out')
    setTimeout(() => el.remove(), 340)
  }, 3600)
}

function movePipsHtml(army, maxM) {
  const n = Math.max(1, maxM || 1)
  let s = '<span class="move-pips">'
  for (let i = 0; i < n; i++) s += `<i class="${i < army.moves ? 'on' : ''}"></i>`
  return s + '</span>'
}

function statBar(cls, pct) {
  return `<span class="bar ${cls}"><i style="width:${clamp(pct, 0, 100).toFixed(0)}%"></i></span>`
}

// ── Title screen ────────────────────────────────────────────
function previewStateFor(factionId) {
  const s = createCampaign(factionId)
  s.selection = { regionId: FACTIONS[factionId].capital, armyId: null }
  return s
}

function renderFactionSelect() {
  const root = $('faction-select')
  if (!root) return
  root.innerHTML = Object.values(FACTIONS).map(f => {
    const sel = f.id === selectedFaction
    const stars = '★'.repeat(f.stars) + '☆'.repeat(3 - f.stars)
    return `<button class="faction-card f-${f.id} ${sel ? 'is-selected' : ''}" type="button" role="radio"
      aria-checked="${sel}" tabindex="${sel ? 0 : -1}" data-faction="${f.id}"
      style="--fc:${f.color};--fb:${f.bright};--fd:${f.dark}">
      <span class="fc-glow" aria-hidden="true"></span>
      <span class="fc-top">
        <span class="fc-emblem">${emblem(f.id)}</span>
        <span class="fc-diff" title="Campaign difficulty">${f.difficulty}<em>${stars}</em></span>
      </span>
      <span class="fc-body">
        <span class="fc-name">${esc(f.name)}</span>
        <span class="fc-leader">${esc(f.leader)} · ${esc(f.leaderTitle)}</span>
        <span class="fc-lore">${esc(f.lore)}</span>
        <span class="fc-bonus"><b>${esc(f.bonusName)}</b>${esc(f.bonusShort)}</span>
      </span>
      <span class="fc-foot">
        <span class="fc-cap">Capital · ${esc(REGION_MAP[f.capital].name)}</span>
        <span class="fc-check">${icon('check')}</span>
      </span>
    </button>`
  }).join('')
}

function refreshTitle() {
  const save = validSave()
  const cont = $('btn-continue')
  if (cont) {
    if (save) {
      cont.classList.remove('hidden')
      cont.textContent = `Continue ${FACTIONS[save.playerFaction].short} · Turn ${save.turn}`
    } else {
      cont.classList.add('hidden')
      cont.textContent = 'Continue Campaign'
    }
  }
  const f = FACTIONS[selectedFaction]
  const foot = $('title-foot')
  if (foot) {
    foot.textContent = save
      ? `New campaign: lead the ${f.name} (${f.difficulty}). Or continue your saved war.`
      : `You will lead the ${f.name} · ${f.difficulty} campaign.`
  }
}

function validSave() {
  const s = loadGame()
  if (!s || s.gameOver) return null
  if (!FACTIONS[s.playerFaction] || !s.regions || !s.armies) return null
  return s
}

function selectFaction(id, opts = {}) {
  if (!FACTIONS[id]) return
  selectedFaction = id
  try { localStorage.setItem('saurian-empires-picked', id) } catch { /* ignore */ }
  renderFactionSelect()
  refreshTitle()
  if (map && !campaignActive) {
    const prev = previewStateFor(id)
    map.setState(prev)
    map.setUI({ selectedRegionId: null, selectedArmyId: null, moveTargets: null })
  }
  if (!opts.silent) sfx('select')
}

function initTitle() {
  renderFactionSelect()
  refreshTitle()
  if (map && !campaignActive) map.setState(previewStateFor(selectedFaction))

  $('faction-select')?.addEventListener('click', e => {
    const card = e.target.closest('.faction-card')
    if (card) selectFaction(card.dataset.faction)
  })
  $('faction-select')?.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    const ids = Object.keys(FACTIONS)
    const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1
    const next = ids[(ids.indexOf(selectedFaction) + dir + ids.length) % ids.length]
    selectFaction(next)
    $('faction-select')?.querySelector(`[data-faction="${next}"]`)?.focus()
  })
  $('btn-play')?.addEventListener('click', () => {
    sfx('click')
    startCampaign(selectedFaction)
  })
  $('btn-continue')?.addEventListener('click', () => {
    const save = validSave()
    if (!save) { refreshTitle(); return }
    sfx('click')
    startCampaign(save.playerFaction, save)
  })
  $('btn-title-help')?.addEventListener('click', () => { sfx('click'); openHelp() })
}

// ── Campaign lifecycle ──────────────────────────────────────
function startCampaign(factionId, save = null) {
  closeModal(true)
  state = save || createCampaign(factionId)
  campaignActive = true
  aiBusy = false
  battle = null
  pendingBattle = null
  lastPanelKey = ''
  lastFocusKey = ''
  document.body.classList.remove('title-mode', 'ai-phase', 'modal-open')
  document.body.classList.add('campaign-mode')
  if (NARROW()) document.body.classList.add('sheet-collapsed')
  else document.body.classList.remove('sheet-collapsed')
  $('title-screen')?.classList.add('hidden')
  $('campaign-ui')?.classList.remove('hidden')
  if (!state.selection || !REGION_MAP[state.selection.regionId]) {
    state.selection = { regionId: FACTIONS[state.playerFaction].capital, armyId: null }
  }
  sanitizeSelection()
  map.setState(state)
  requestAnimationFrame(() => {
    if (map) map.layout()
    lastFocusKey = ''
    renderAll()
  })
  renderAll()
  saveGame(state)
  sfx(save ? 'select' : 'horn')
  if (!save) {
    toast(`${FACTIONS[state.playerFaction].name} rises. Claim ${WIN_REGIONS} provinces to rule the continent.`, 'story')
  } else {
    toast(`Welcome back, ${FACTIONS[state.playerFaction].leader}. Turn ${state.turn} awaits.`, 'story')
  }
}

function sanitizeSelection() {
  if (!state) return
  const player = state.playerFaction
  if (!state.selection) state.selection = { regionId: FACTIONS[player].capital, armyId: null }
  let army = state.selection.armyId ? getArmy(state, state.selection.armyId) : null
  if (army && army.faction !== player) {
    state.selection.armyId = null
    army = null
  }
  if (army) {
    state.selection.regionId = army.regionId
  } else if (!state.selection.regionId || !state.regions[state.selection.regionId]) {
    state.selection.regionId = ownedRegionIds(state, player)[0] || FACTIONS[player].capital
  }
}

function mergeMapUI() {
  if (!map || !state) return
  map.setState(state)
  const army = state.selection?.armyId ? getArmy(state, state.selection.armyId) : null
  let targets = []
  if (army && army.faction === state.playerFaction && army.moves > 0 && army.units.length) {
    targets = (REGION_NEIGHBORS[army.regionId] || []).filter(id =>
      id !== army.regionId && canMarchInto(state, army.faction, id))
  }
  map.setUI({
    selectedRegionId: state.selection?.regionId || null,
    selectedArmyId: army ? army.id : null,
    moveTargets: targets,
  })
  // When zoomed in (phones open zoomed toward the selected province), glide the
  // view so the newly selected province / host stays in the middle of the map.
  const focusKey = army ? `army:${army.id}` : `region:${state.selection?.regionId || ''}`
  if (focusKey !== lastFocusKey) {
    const first = lastFocusKey === ''
    lastFocusKey = focusKey
    if (state.selection?.regionId && map.zoom > 1.001) map.focusRegion(state.selection.regionId, !first)
  }
}

function updateZoomButtons(zoom) {
  const z = zoom || 1
  const zin = document.querySelector('[data-action="map-zoom-in"]')
  const zout = document.querySelector('[data-action="map-zoom-out"]')
  const fit = document.querySelector('[data-action="map-fit"]')
  if (zin) zin.disabled = z >= 3.19
  if (zout) zout.disabled = z <= 1.001
  if (fit) fit.classList.toggle('is-active', z <= 1.001)
}

function renderAll() {
  if (!state) return
  sanitizeSelection()
  mergeMapUI()
  renderTopBar()
  renderPanel()
  renderFoot()
}

// ── Top bar ─────────────────────────────────────────────────
function renderTopBar() {
  const bar = $('top-bar')
  if (!bar || !state) return
  const f = FACTIONS[state.playerFaction]
  const inc = getFactionIncome(state, state.playerFaction)
  const regions = countRegions(state, state.playerFaction)
  const armies = getArmyCount(state, state.playerFaction)
  const era = eraForTurn(state.turn)
  const netSign = inc.net >= 0 ? '+' : '−'
  bar.innerHTML = `
    <div class="tb-faction" style="--fb:${f.bright};--fd:${f.dark}">
      <span class="tb-crest">${emblem(state.playerFaction)}</span>
      <span class="tb-title"><b>${esc(f.name)}</b><span>${esc(f.leader)} · ${esc(era)}</span></span>
    </div>
    <div class="tb-stats">
      <div class="tb-stat tb-amber" title="Amber treasury (net income per turn)">
        <span class="tb-ico">${icon('amber')}</span>
        <span class="tb-val"><b>${state.amber.toLocaleString()}</b><em class="${inc.net < 0 ? 'neg' : 'pos'}">${netSign}${Math.abs(inc.net)} / turn</em></span>
      </div>
      <div class="tb-stat" title="Provinces held — control ${WIN_REGIONS} to win">
        <span class="tb-ico">${icon('banner')}</span>
        <span class="tb-val"><b>${regions}<small>/${WIN_REGIONS}</small></b><em>provinces</em></span>
      </div>
      <div class="tb-stat tb-hide-sm" title="Field hosts">
        <span class="tb-ico">${icon('camp')}</span>
        <span class="tb-val"><b>${armies}</b><em>hosts</em></span>
      </div>
      <div class="tb-stat tb-hide-md" title="Turn and age">
        <span class="tb-ico">${icon('hourglass')}</span>
        <span class="tb-val"><b>Turn ${state.turn}</b><em>${esc(era)}</em></span>
      </div>
    </div>
    <div class="tb-actions">
      <button class="tb-btn" type="button" data-action="diplomacy" title="Diplomacy" aria-label="Diplomacy">${icon('handshake')}<span>Diplomacy</span></button>
      <button class="tb-btn tb-chronicle" type="button" data-action="chronicle" title="Chronicle" aria-label="Chronicle">${icon('scroll')}<span>Chronicle</span></button>
      <button class="tb-btn" type="button" data-action="help" title="How to play" aria-label="How to play">${icon('help')}</button>
      <button class="tb-btn" type="button" data-action="mute" title="${isMuted() ? 'Unmute sound' : 'Mute sound'}" aria-label="${isMuted() ? 'Unmute sound' : 'Mute sound'}">${icon(isMuted() ? 'mute' : 'sound')}</button>
      <button class="tb-btn" type="button" data-action="menu" title="Campaign menu" aria-label="Campaign menu">${icon('camp')}<span>Menu</span></button>
    </div>`
}

// ── Side panel: region view ─────────────────────────────────
function regionPanelHtml(regionId) {
  const info = REGION_MAP[regionId]
  const rs = state.regions[regionId]
  const owner = rs.owner
  const player = state.playerFaction
  const own = owner === player
  const ownerF = factionOf(owner)
  const isCap = !!info.capitalOf && info.capitalOf === owner
  const theme = THEMES[info.biome] || THEMES.forest
  const armiesHere = state.armies
    .filter(a => a.regionId === regionId && (a.units.length > 0 || a.faction === player))
    .sort((a, b) => (b.faction === player ? 1 : 0) - (a.faction === player ? 1 : 0))
  const playerArmies = armiesHere.filter(a => a.faction === player)
  const others = armiesHere.filter(a => a.faction !== player)
  const garrison = getGarrisonTypes(state, regionId)
  const gPower = getGarrisonPower(state, regionId)
  const war = owner !== 'wild' && !own && atWar(state, player, owner)
  const rel = owner !== 'wild' && !own && !war ? getRelation(state, player, owner) : null
  const relText = own ? 'Your Realm' : owner === 'wild' ? 'Unclaimed Wilds' : war ? 'At War' : rel.status === 'pact' ? 'Blood-Oath' : relationLabel(state, player, owner)
  const relCls = own ? 'own' : owner === 'wild' ? 'wild' : war ? 'war' : rel.status === 'pact' ? 'pact' : 'peace'
  const income = regionIncome(state, regionId)

  let html = `
    <div class="panel-head" style="--oc:${ownerF.bright || ownerF.color || '#d8c697'};--od:${ownerF.dark || '#3d3424'}">
      <div class="ph-top">
        <span class="ph-badge">${owner === 'wild' ? icon('camp') : emblem(owner)}</span>
        <div class="ph-titles">
          <span class="eyebrow">${isCap ? 'Capital Province' : own ? 'Your Province' : owner === 'wild' ? 'Wild Province' : 'Foreign Province'} · ${esc(theme.name)}</span>
          <h2>${esc(info.name)}</h2>
          <span class="ph-sub">${esc(info.terrain)} · ${esc(ownerLabel(owner))}</span>
        </div>
        <span class="ph-rel ${relCls}">${esc(relText)}</span>
      </div>
      <p class="ph-desc">${esc(info.desc)}</p>
      <div class="stat-row">
        <div class="stat"><span>Income</span><b>${income ? `${own ? '+' : ''}${income}` : '—'}</b><em>${owner === 'wild' ? 'no overlord' : own ? 'amber / turn' : `to ${ownerF.short}`}</em></div>
        <div class="stat"><span>Defense</span><b>+${Math.round(regionDefenseBonus(state, regionId) * 100)}%</b><em>province bonus</em></div>
        <div class="stat"><span>Garrison</span><b>${garrison.length} rgts</b><em>power ${gPower}</em></div>
      </div>
    </div>`

  if (rs.construction) {
    const b = BUILDINGS[rs.construction.type]
    html += `<div class="notice construction">${icon('hammer')}<span><b>${esc(b.name)}</b> under construction · completes in ${rs.construction.turnsLeft} turn${rs.construction.turnsLeft === 1 ? '' : 's'}</span></div>`
  }

  if (!own && owner !== 'wild') {
    html += `<div class="notice ${war ? 'war' : 'peace'}">
      ${icon(war ? 'swords' : 'handshake')}
      <span>${war ? `You are at war with the ${esc(ownerF.name)}. March a host across the border to take this land.` : `You are at peace with the ${esc(ownerF.name)}.`}</span>
      ${war ? '' : `<button class="btn btn-xs btn-danger-ghost" type="button" data-action="declare-war" data-faction="${owner}" ${aiBusy ? 'disabled' : ''}>Declare War</button>`}
    </div>`
  } else if (!own && owner === 'wild') {
    html += `<div class="notice wild">${icon('camp')}<span>Wild beasts roam these lands. Any host on a bordering province may march in and claim it.</span></div>`
  }

  if (own) {
    html += `<section class="sec">
      <div class="sec-head"><h3>${icon('camp')} Your Hosts</h3><span class="sec-note">${playerArmies.length ? `${playerArmies.length} host${playerArmies.length === 1 ? '' : 's'} here` : 'No host stationed'}</span></div>
      ${playerArmies.map(a => armyRowHtml(a)).join('')}`
    if (!playerArmies.length) {
      const canM = state.amber >= MUSTER_COST && !aiBusy
      html += `<button class="btn btn-ghost btn-block muster-btn" type="button" data-action="muster" data-region="${regionId}" ${canM ? '' : 'disabled'} title="${state.amber < MUSTER_COST ? `Need ${MUSTER_COST} amber` : aiBusy ? 'The rivals are moving' : 'Muster a new host'}">
          ${icon('camp')} Muster a Host <span class="price">${icon('amber')} ${MUSTER_COST}</span>
        </button>
        <p class="hint-line">${state.amber >= MUSTER_COST ? 'A new host begins empty — recruit regiments to fill its ranks.' : `You need ${MUSTER_COST} amber to muster a host.`}</p>`
    }
    html += `</section>`

    html += `<section class="sec">
      <div class="sec-head"><h3>${icon('hammer')} Buildings</h3><span class="sec-note">${rs.construction ? '1 project in progress' : 'One project at a time'}</span></div>
      ${BUILDING_LIST.map(b => buildCardHtml(regionId, b)).join('')}
    </section>`
  }

  if (others.length) {
    html += `<section class="sec">
      <div class="sec-head"><h3>${icon(owner === 'wild' ? 'camp' : 'swords')} Other Armies Present</h3><span class="sec-note">${others.length}</span></div>
      ${others.map(a => armyRowHtml(a)).join('')}
    </section>`
  }

  html += `<section class="sec">
    <div class="sec-head"><h3>${icon('shield')} Garrison</h3><span class="sec-note">Power ${gPower}${!own && owner === 'wild' ? ' · wild' : ''}</span></div>
    <div class="garrison-grid">${garrison.map((type, i) => {
      const def = UNITS[type]
      return `<span class="g-chip" title="${esc(def.name)} · ${esc(def.role)}"><img src="${rosterEntry(type, owner, { w: 96, h: 72, size: 'gchip' })}" alt=""><span>${esc(def.name)}</span></span>`
    }).join('')}</div>
  </section>`

  return html
}

function buildCardHtml(regionId, b) {
  const rs = state.regions[regionId]
  const lvl = rs.buildings[b.id] || 0
  const maxed = lvl >= b.max
  const cost = buildingCost(state, regionId, b.id)
  const chk = canBuild(state, regionId, b.id)
  const buildingThis = rs.construction && rs.construction.type === b.id
  const reason = !chk.ok ? chk.reason : ''
  const disabled = !chk.ok || aiBusy
  const showReason = !maxed && !rs.construction && state.amber < cost
  return `<div class="build-card ${chk.ok && !aiBusy ? 'can-build' : ''} ${buildingThis ? 'is-building' : ''}">
    <div class="bc-head">
      <span class="bc-ico">${icon(b.icon)}</span>
      <div class="bc-title">
        <b>${esc(b.name)}</b>
        <span class="pips">${Array.from({ length: b.max }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}<em>${maxed ? 'Max level' : `Level ${lvl}/${b.max}`}</em></span>
      </div>
      ${maxed
        ? `<span class="bc-max">${icon('check')} Built</span>`
        : `<button class="btn btn-xs ${chk.ok && !aiBusy ? 'btn-gold' : ''}" type="button" data-action="build" data-region="${regionId}" data-type="${b.id}" ${disabled ? 'disabled' : ''} title="${esc(chk.ok ? `Begin construction (${cost} amber)` : reason)}">${buildingThis ? 'Building…' : `${icon('hammer')} Build · ${cost}`}</button>`}
    </div>
    <p class="bc-desc">${esc(b.desc)}</p>
    ${showReason ? `<span class="bc-reason">${esc(reason)}</span>` : ''}
  </div>`
}

function armyRowHtml(army) {
  const f = factionOf(army.faction)
  const own = army.faction === state.playerFaction
  const maxM = maxMovesFor(army.faction)
  const gdef = armyGeneralDef(army)
  const first = army.units[0]
  const artType = gdef ? army.general : first?.type
  const art = artType
    ? `<img src="${rosterEntry(artType, army.faction, { w: 104, h: 84, size: 'armyrow' })}" alt="">`
    : `<span class="ar-empty">${emblem(army.faction)}</span>`
  const summary = gdef
    ? `${esc(f.short)} · ${esc(gdef.name)} · ${army.units.length} rgt${army.units.length === 1 ? '' : 's'} · Power ${getArmyPower(army)}`
    : first
      ? `${esc(f.short)} · ${army.units.length} rgt${army.units.length === 1 ? '' : 's'} · Power ${getArmyPower(army)}`
      : `${esc(f.short)} · Empty host · Awaiting recruits`
  const tag = own
    ? `<span class="ar-go">${icon('chevronRight')}</span>`
    : `<span class="ar-tag">${army.faction === 'wild' || atWar(state, state.playerFaction, army.faction) ? 'Hostile' : 'Foreign'}</span>`
  const inner = `<span class="ar-art">${art}${gdef ? `<span class="ar-crown" title="Led by ${esc(gdef.name)}">${icon('crown')}</span>` : ''}</span>
    <span class="ar-info">
      <b>${esc(army.name)}</b>
      <span>${summary}</span>
      ${own ? `<span class="ar-meta">${movePipsHtml(army, maxM)}<em>${army.moves}/${maxM} movement</em></span>` : ''}
    </span>${tag}`
  if (own) {
    return `<button class="army-row interactive" type="button" data-action="select-army" data-army="${army.id}" style="--ac:${f.bright || f.color}">${inner}</button>`
  }
  return `<div class="army-row" style="--ac:${f.bright || f.color}">${inner}</div>`
}

// ── Side panel: army view ───────────────────────────────────
function unitRowHtml(army, u) {
  const def = UNITS[u.type]
  const hp = clamp(u.hp, 0, 100)
  const ab = def.ability || { name: '—', desc: '' }
  return `<div class="unit-row">
    <div class="ur-art" style="--uc:${(FACTIONS[army.faction] || {}).bright || '#ecc37c'}"><img src="${rosterEntry(u.type, army.faction, { w: 136, h: 104, size: 'unitrow' })}" alt=""></div>
    <div class="ur-main">
      <div class="ur-top"><b>${esc(def.name)}</b><span class="ur-tier">T${def.tier}</span></div>
      <span class="ur-role">${esc(def.role)} · ${def.kind === 'ranged' ? `Range ${def.range}` : `Charge ×${def.charge}`} · Armor ${Math.round(def.armor * 100)}%</span>
      <div class="ur-bars">${statBar('hp', hp)}<em>${Math.round(hp)}%</em></div>
      <span class="ur-ability">${icon('star')}<span><b>${esc(ab.name)}</b> — ${esc(ab.desc)}</span></span>
    </div>
  </div>`
}

function targetRowHtml(army, targetId, canMove) {
  const info = REGION_MAP[targetId]
  const owner = state.regions[targetId].owner
  const player = state.playerFaction
  const own = owner === player
  const wild = owner === 'wild'
  const tf = factionOf(owner)
  const gTypes = getGarrisonTypes(state, targetId)
  const gPower = getGarrisonPower(state, targetId)
  const field = getArmiesAt(state, targetId, owner).filter(a => a.units.length > 0)
  const fieldPower = field.reduce((s, a) => s + getArmyPower(a), 0)
  const defPct = Math.round(regionDefenseBonus(state, targetId) * 100)
  let cls, sub, btnLabel, btnCls, enabled = canMove, extra = ''

  if (own) {
    cls = 'friendly'
    sub = field.length ? `Your province · ${field.length} host${field.length === 1 ? '' : 's'} stationed` : `Your province${gTypes.length ? ` · garrison ${gTypes.length} rgts` : ''}`
    btnLabel = 'March'
    btnCls = 'march'
  } else if (wild) {
    cls = 'hostile'
    sub = `Wild Beasts · ${gTypes.length} rgt garrison · power ${gPower} (+${defPct}% def)`
    btnLabel = 'Invade'
    btnCls = 'attack'
  } else if (atWar(state, player, owner)) {
    cls = 'hostile'
    sub = `${tf.short} · defenders ≈ ${gPower + fieldPower} · +${defPct}% def`
    btnLabel = 'Attack'
    btnCls = 'attack'
  } else {
    cls = 'peace'
    sub = `${tf.short} · at peace${field.length ? ` · ${field.length} host${field.length === 1 ? '' : 's'}` : ''}`
    btnLabel = 'At Peace'
    btnCls = ''
    enabled = false
    extra = `<button class="btn btn-xs btn-danger-ghost" type="button" data-action="declare-war" data-faction="${owner}" ${aiBusy ? 'disabled' : ''}>Declare War</button>`
  }
  const emptyHost = !army.units.length
  const disabledReason = emptyHost ? 'Recruit a regiment before marching' : own ? 'No movement left this turn' : btnLabel
  return `<div class="target-row ${cls}" style="--tc:${tf.bright || tf.color || '#d8c697'}">
    <span class="target-dot" aria-hidden="true"></span>
    <div class="target-info"><b>${esc(info.name)}</b><span>${esc(sub)}</span></div>
    <div class="target-actions">
      ${extra}
      <button class="btn btn-xs ${btnCls}" type="button" data-action="march" data-army="${army.id}" data-region="${targetId}" ${enabled && !aiBusy ? '' : 'disabled'} title="${enabled ? (own ? 'March into this province' : 'Attack this province') : disabledReason}">${btnLabel}</button>
    </div>
  </div>`
}

function generalCardHtml(army) {
  const def = armyGeneralDef(army)
  if (!def) return ''
  const hp = clamp(armyGeneralHp(army), 0, 100)
  const ab = def.ability || { name: '—', desc: '' }
  const f = factionOf(army.faction)
  const traits = [
    `Power ${def.power}`,
    `Tier ${def.tier}`,
    def.kind === 'ranged' ? `Range ${def.range}` : `Charge ×${def.charge}`,
    `Armor ${Math.round(def.armor * 100)}%`,
    def.flying ? 'Flying' : '',
  ].filter(Boolean)
  return `<div class="general-card" style="--gc:${f.bright || f.color || '#ecc37c'}">
    <div class="gc-art">
      <img src="${rosterEntry(army.general, army.faction, { w: 150, h: 112, size: 'general' })}" alt="">
      <span class="gc-badge">${icon('crown')}</span>
    </div>
    <div class="gc-main">
      <span class="gc-eyebrow">${esc(def.role)}</span>
      <b class="gc-name">${esc(def.name)}</b>
      <div class="gc-traits">${traits.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      <div class="gc-bars">${statBar('hp', hp)}<em>${Math.round(hp)}% strength</em></div>
      <span class="gc-ability">${icon('star')}<span><b>${esc(ab.name)}</b> — ${esc(ab.desc)}</span></span>
      ${def.aura ? `<span class="gc-aura">${icon('banner')} ${esc(def.aura.label || 'Command aura')}</span>` : ''}
    </div>
  </div>`
}

function armyPanelHtml(army) {
  const player = state.playerFaction
  const f = FACTIONS[player]
  const info = REGION_MAP[army.regionId]
  const locOwner = state.regions[army.regionId]?.owner
  const friendly = locOwner === player
  const maxM = maxMovesFor(player)
  const hasTroops = army.units.length > 0
  const gdef = armyGeneralDef(army)
  const canMove = army.moves > 0 && !aiBusy && hasTroops
  const neighbors = (REGION_NEIGHBORS[army.regionId] || []).filter(id => id !== army.regionId)
  const roster = f.roster || []
  const full = army.units.length >= MAX_ARMY_UNITS

  let html = `
    <div class="panel-head army-head" style="--oc:${f.bright};--od:${f.dark}">
      <button class="back-link" type="button" data-action="select-region" data-region="${army.regionId}">${icon('chevronRight')} Back to ${esc(info.name)}</button>
      <div class="ph-top">
        <span class="ph-badge">${emblem(player)}</span>
        <div class="ph-titles">
          <span class="eyebrow">Your Host · ${esc(info.name)}</span>
          <h2>${esc(army.name)}</h2>
          <span class="ph-sub">${gdef ? `${esc(gdef.name)} commands · ` : ''}${army.units.length}/${MAX_ARMY_UNITS} regiments · Power ${getArmyPower(army)}</span>
        </div>
      </div>
      <div class="move-meter">
        <span class="mm-label">Movement</span>
        ${movePipsHtml(army, maxM)}
        <b>${army.moves}/${maxM}</b>
        <em>${!hasTroops ? 'Recruit a regiment below before this host can march.' : army.moves > 0 ? 'Order a march or attack below or on the map.' : 'This host has no movement left this turn.'}</em>
      </div>
    </div>`

  if (gdef) {
    html += `<section class="sec general-sec">
      <div class="sec-head"><h3>${icon('crown')} Army General</h3><span class="sec-note">Leads this host in battle</span></div>
      ${generalCardHtml(army)}
    </section>`
  }

  if (!hasTroops) {
    html += `<div class="notice ${friendly ? 'construction' : 'war'}">${icon('plus')}<span>${friendly ? 'This host is empty. Recruit its first regiment below before marching.' : 'This host is empty and outside your provinces. Recruitment requires friendly ground.'}</span></div>`
  } else if (state.regions[army.regionId]?.owner !== player) {
    html += `<div class="notice war">${icon('warning')}<span>This host stands outside your provinces. Recruitment requires friendly ground.</span></div>`
  }

  html += `<section class="sec">
    <div class="sec-head"><h3>${icon('map')} March & Attack</h3><span class="sec-note">${neighbors.length} bordering province${neighbors.length === 1 ? '' : 's'}</span></div>
    ${neighbors.length ? neighbors.map(id => targetRowHtml(army, id, canMove)).join('') : '<div class="empty-card">No land borders here.</div>'}
  </section>`

  html += `<section class="sec">
    <div class="sec-head"><h3>${icon('shield')} Regiments</h3><span class="sec-note">${army.units.length} of ${MAX_ARMY_UNITS}</span></div>
    ${army.units.length ? army.units.map(u => unitRowHtml(army, u)).join('') : '<div class="empty-card">This host has no regiments yet. Recruit below to fill its ranks.</div>'}
  </section>`

  html += `<section class="sec">
    <div class="sec-head"><h3>${icon('plus')} Recruit Regiments</h3><span class="sec-note">${friendly ? `Treasury ${state.amber} amber` : 'Needs friendly province'}</span></div>
    <div class="recruit-list">${roster.map(type => {
      const def = UNITS[type]
      const cost = recruitCost(state, player, type)
      let reason = ''
      if (!friendly) reason = 'Recruit in a friendly province.'
      else if (full) reason = 'This host is at full strength (6 regiments).'
      else if (state.amber < cost) reason = 'Not enough amber.'
      const disabled = !!reason || aiBusy
      return `<div class="recruit-row ${disabled ? 'is-disabled' : ''}">
        <img src="${rosterEntry(type, player, { w: 120, h: 84, size: 'recruit' })}" alt="">
        <div class="rr-info"><b>${esc(def.name)}</b><span>T${def.tier} · ${esc(def.role)} · Power ${def.power}</span></div>
        <button class="btn btn-xs ${disabled ? '' : 'btn-gold'} recruit-btn" type="button" data-action="recruit" data-army="${army.id}" data-type="${type}" ${disabled ? 'disabled' : ''} title="${esc(reason || `Recruit for ${cost} amber`)}">${icon('plus')} ${cost}</button>
      </div>`
    }).join('')}</div>
  </section>`

  html += `<div class="army-foot-actions">
    <button class="btn btn-xs btn-danger-ghost" type="button" data-action="disband" data-army="${army.id}" ${aiBusy ? 'disabled' : ''}>${icon('trash')} Disband Host</button>
  </div>`
  return html
}

function renderPanel() {
  const scroller = $('panel-scroll')
  if (!scroller || !state) return
  const army = state.selection?.armyId ? getArmy(state, state.selection.armyId) : null
  const regionId = state.selection?.regionId || FACTIONS[state.playerFaction].capital
  const key = army ? `army:${army.id}` : `region:${regionId}`
  const prevTop = scroller.scrollTop
  scroller.innerHTML = army ? armyPanelHtml(army) : regionPanelHtml(regionId)
  scroller.scrollTop = key === lastPanelKey ? prevTop : 0
  lastPanelKey = key
}

function renderFoot() {
  if (!state) return
  const army = state.selection?.armyId ? getArmy(state, state.selection.armyId) : null
  const regionId = state.selection?.regionId || FACTIONS[state.playerFaction].capital
  const region = REGION_MAP[regionId]
  const era = eraForTurn(state.turn)
  const eyebrow = $('foot-eyebrow'), title = $('foot-title'), sub = $('btn-end-sub'), btn = $('btn-end-turn')
  if (eyebrow) eyebrow.textContent = `TURN ${state.turn} · ${era.toUpperCase()}`
  if (title) title.textContent = army ? army.name : region ? region.name : 'Command'
  if (sub) sub.textContent = aiBusy ? 'The rivals are marching…' : 'Rivals move when you end the turn'
  if (btn) btn.disabled = aiBusy || !!battle
  updateSheetUI()
}

function updateSheetUI() {
  const peek = $('sheet-peek')
  const chev = $('sheet-chev')
  if (peek && state) {
    const army = state.selection?.armyId ? getArmy(state, state.selection.armyId) : null
    const regionId = state.selection?.regionId
    peek.textContent = army ? `${army.name} · ${army.moves} move${army.moves === 1 ? '' : 's'}` : regionId ? REGION_MAP[regionId].name : 'Command'
  }
  if (chev) chev.textContent = document.body.classList.contains('sheet-collapsed') ? '▲' : '▼'
}

// ── Map layout & sheet ──────────────────────────────────────
function computeInset() {
  const vw = window.innerWidth, vh = window.innerHeight
  if (!campaignActive) return { top: 20, right: 20, bottom: 20, left: 20 }
  if (vw <= 900) {
    const top = ($('top-bar')?.offsetHeight || 56) + 8
    const collapsed = document.body.classList.contains('sheet-collapsed')
    const panel = $('side-panel')
    const bottom = collapsed ? 76 : Math.min(Math.round(vh * 0.48), panel?.offsetHeight || 360) + 18
    return { top, right: 8, bottom, left: 8 }
  }
  const top = ($('top-bar')?.offsetHeight || 64) + 10
  const panelW = $('side-panel')?.offsetWidth || 376
  return { top, right: panelW + 26, bottom: 14, left: 14 }
}

function setSheetCollapsed(collapsed) {
  document.body.classList.toggle('sheet-collapsed', collapsed)
  updateSheetUI()
  if (map) map.layout()
}

function toggleSheet() {
  setSheetCollapsed(!document.body.classList.contains('sheet-collapsed'))
  sfx('click')
}

function expandSheetIfNarrow() {
  if (NARROW() && document.body.classList.contains('sheet-collapsed')) {
    document.body.classList.remove('sheet-collapsed')
    updateSheetUI()
    if (map) map.layout()
  }
}

// ── Selection & orders ──────────────────────────────────────
function selectRegion(regionId, opts = {}) {
  if (!state || !REGION_MAP[regionId] || aiBusy) return
  state.selection.regionId = regionId
  state.selection.armyId = null
  if (opts.expand !== false) expandSheetIfNarrow()
  sfx('select')
  renderAll()
  if (NARROW() && opts.expand !== false) requestAnimationFrame(() => renderAll())
}

function selectArmy(armyId) {
  if (!state || aiBusy) return
  const army = getArmy(state, armyId)
  if (!army || army.faction !== state.playerFaction) return
  state.selection.armyId = army.id
  state.selection.regionId = army.regionId
  expandSheetIfNarrow()
  sfx('select')
  renderAll()
  if (NARROW()) requestAnimationFrame(() => renderAll())
}

function onMapArmyClick(armyId) {
  if (!state || aiBusy || battle || modalType) return
  const army = getArmy(state, armyId)
  if (!army) return
  if (army.faction === state.playerFaction) {
    selectArmy(army.id)
  } else {
    selectRegion(army.regionId)
  }
}

function onMapRegionClick(regionId) {
  if (!state || aiBusy || battle || modalType) return
  const army = state.selection?.armyId ? getArmy(state, state.selection.armyId) : null
  if (army && army.faction === state.playerFaction) {
    const neighbors = REGION_NEIGHBORS[army.regionId] || []
    if (regionId !== army.regionId && neighbors.includes(regionId)) {
      orderMarch(army.id, regionId)
      return
    }
  }
  selectRegion(regionId)
}

function orderMarch(armyId, regionId) {
  if (!state || aiBusy || battle || pendingBattle || modalType) return
  const army = getArmy(state, armyId)
  if (!army || army.faction !== state.playerFaction) return
  const player = state.playerFaction
  if (!REGION_MAP[regionId]) return
  if (!army.units.length) {
    sfx('warning'); toast('Recruit at least one regiment before marching this host.', 'warning'); return
  }
  if (army.moves <= 0) {
    sfx('warning'); toast('This host has no movement left this turn.', 'warning'); return
  }
  if (!(REGION_NEIGHBORS[army.regionId] || []).includes(regionId)) {
    sfx('warning'); toast(`${REGION_MAP[regionId].name} does not border ${REGION_MAP[army.regionId].name}.`, 'warning'); return
  }
  const owner = state.regions[regionId].owner
  if (!canMarchInto(state, player, regionId)) {
    sfx('warning')
    toast(`${ownerLabel(owner)} is at peace with you. Declare war before marching on ${REGION_MAP[regionId].name}.`, 'warning')
    return
  }
  if (owner === player) {
    army.regionId = regionId
    army.moves = Math.max(0, army.moves - 1)
    addLog(state, `${army.name} marches into ${REGION_MAP[regionId].name}.`, 'army')
    state.selection.regionId = regionId
    sfx('order')
    saveGame(state)
    renderAll()
    return
  }
  const setup = buildAttackSetup(state, army.id, regionId)
  openBattlePrompt(setup, 'attack')
}

function doMuster(regionId) {
  if (!state || aiBusy) return
  const res = musterHost(state, regionId)
  if (!res.ok) { sfx('warning'); toast(res.reason || 'Cannot muster here.', 'warning'); return }
  state.selection.regionId = regionId
  state.selection.armyId = res.army.id
  sfx('build')
  toast(`A new host musters at ${REGION_MAP[regionId].name}. Recruit regiments to fill its ranks.`, 'army')
  saveGame(state)
  expandSheetIfNarrow()
  renderAll()
}

function doBuild(regionId, type) {
  if (!state || aiBusy) return
  const chk = canBuild(state, regionId, type)
  if (!chk.ok) { sfx('warning'); toast(chk.reason, 'warning'); return }
  const cost = buildingCost(state, regionId, type)
  const def = BUILDINGS[type]
  state.amber -= cost
  state.regions[regionId].construction = { type, turnsLeft: 1 }
  addLog(state, `Construction begins on a ${def.name} in ${REGION_MAP[regionId].name}.`, 'build')
  sfx('build')
  toast(`${def.name} under construction in ${REGION_MAP[regionId].name} (−${cost} amber).`, 'build')
  saveGame(state)
  renderAll()
}

function doRecruit(armyId, type) {
  if (!state || aiBusy) return
  const res = recruitUnit(state, armyId, type)
  if (!res.ok) { sfx('warning'); toast(res.reason || 'Cannot recruit.', 'warning'); return }
  const def = UNITS[type]
  sfx('gold')
  toast(`${def.name} joins the host (−${res.cost} amber).`, 'army')
  saveGame(state)
  renderAll()
}

function askDisband(armyId) {
  const army = getArmy(state, armyId)
  if (!army || aiBusy) return
  const body = army.units.length
    ? `The <b>${esc(army.name)}</b> and its ${army.units.length} regiment${army.units.length === 1 ? '' : 's'} will be disbanded permanently.`
    : `The empty <b>${esc(army.name)}</b> will be disbanded. Its ${MUSTER_COST} amber muster cost is not refunded.`
  openConfirm({
    title: 'Disband this host?',
    body,
    confirmLabel: 'Disband Host',
    danger: true,
    onConfirm: () => {
      const regionId = army.regionId
      disbandArmy(state, armyId)
      addLog(state, `${army.name} is disbanded at ${REGION_MAP[regionId].name}.`, 'army')
      state.selection.regionId = regionId
      state.selection.armyId = null
      sfx('click')
      saveGame(state)
      renderAll()
    },
  })
}

function askDeclareWar(factionId, after = null) {
  if (!state || !FACTIONS[factionId] || aiBusy) return
  const f = FACTIONS[factionId]
  if (atWar(state, state.playerFaction, factionId)) return
  openConfirm({
    title: `Declare war on the ${f.name}?`,
    body: `Your hosts will be free to invade ${f.short} provinces. Their armies will answer in kind.`,
    confirmLabel: 'Declare War',
    danger: true,
    onConfirm: () => {
      declareWar(state, state.playerFaction, factionId)
      sfx('horn')
      toast(`War is declared on the ${f.name}.`, 'war')
      saveGame(state)
      renderAll()
      if (modalType === 'diplomacy' || after === 'diplomacy') openDiplomacy()
    },
  })
}

// ── Modals ──────────────────────────────────────────────────
function openModal(html, type = 'generic', opts = {}) {
  const root = $('modal-root')
  if (!root) return
  modalType = type
  modalClosable = opts.closable !== false
  root.className = 'modal-root'
  root.innerHTML = `<div class="modal-backdrop" data-action="modal-close" data-backdrop="1">
    <div class="modal-card ${opts.className || ''}" role="document">
      ${modalClosable ? `<button class="modal-x" type="button" data-action="modal-close" aria-label="Close">${icon('close')}</button>` : ''}
      ${html}
    </div>
  </div>`
  document.body.classList.add('modal-open')
  const scroller = root.querySelector('.modal-card')
  if (scroller) scroller.scrollTop = 0
}

function closeModal(force = false) {
  if (!modalType) return
  if (!force && !modalClosable) return
  const root = $('modal-root')
  if (root) {
    root.className = 'modal-root hidden'
    root.innerHTML = ''
  }
  modalType = null
  modalClosable = true
  pendingBattle = null
  pendingConfirm = null
  document.body.classList.remove('modal-open')
}

function openConfirm({ title, body, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false, onConfirm }) {
  pendingConfirm = onConfirm
  openModal(`<div class="modal-simple">
    <div class="modal-eyebrow">Confirm</div>
    <h2 class="modal-title">${title}</h2>
    <p class="modal-lede">${body}</p>
    <div class="modal-actions">
      <button class="btn btn-ghost btn-md" type="button" data-action="confirm-no">${esc(cancelLabel)}</button>
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'} btn-md" type="button" data-action="confirm-yes">${esc(confirmLabel)}</button>
    </div>
  </div>`, 'confirm', { closable: true })
  // openModal resets pendingConfirm, so store it afterwards.
  pendingConfirm = onConfirm
}

function runPendingConfirm() {
  const fn = pendingConfirm
  pendingConfirm = null
  closeModal(true)
  if (typeof fn === 'function') fn()
}

// ── Battle prompts & resolution ─────────────────────────────
function promptRosterHtml(roster, fid) {
  const f = factionOf(fid)
  return `<div class="bp-battle-side" style="--sc:${f.bright || f.color || '#d8c697'};--sd:${f.dark || '#333'}">
    <div class="bp-side-head">
      <span class="bp-side-crest">${fid === 'wild' ? icon('camp') : emblem(fid)}</span>
      <div><b>${esc(f.name)}</b><span>${esc(roster[0]?.name || '')}</span></div>
    </div>
    <div class="bp-side-roster">
      ${roster.map(e => {
        const U = UNITS[e.type]
        return `<div class="bp-side-unit" title="${esc(U.name)} · ${esc(U.role)}">
          <img src="${rosterEntry(e.type, fid, { w: 104, h: 76, size: 'bprompt' })}" alt="">
          <div><b>${esc(U.name)}</b><span>${Math.round(e.hp)}% · Pwr ${Math.round(U.power * e.hp / 100)}</span></div>
        </div>`
      }).join('') || '<div class="empty-card">No regiments — only dust and silence.</div>'}
    </div>
  </div>`
}

function openBattlePrompt(setup, mode, resolve = null) {
  pendingBattle = { setup, mode, resolve }
  const pf = factionOf(setup.attackerFaction), df = factionOf(setup.defenderFaction)
  const power = setupPower(setup)
  const playerIsAttacker = !!setup.isPlayerAttacker
  const ownFaction = playerIsAttacker ? setup.attackerFaction : setup.defenderFaction
  const foeFaction = playerIsAttacker ? setup.defenderFaction : setup.attackerFaction
  const own = playerIsAttacker
    ? { faction: setup.attackerFaction, name: setup.attackerName, roster: setup.attackerRoster, power: power.attacker, bonus: 0, fac: pf }
    : { faction: setup.defenderFaction, name: setup.defenderName, roster: setup.defenderRoster, power: power.defender, bonus: power.defBonusPct, fac: df }
  const foe = playerIsAttacker
    ? { faction: setup.defenderFaction, name: setup.defenderName, roster: setup.defenderRoster, power: power.defender, bonus: power.defBonusPct, fac: df }
    : { faction: setup.attackerFaction, name: setup.attackerName, roster: setup.attackerRoster, power: power.attacker, bonus: 0, fac: pf }
  const theme = THEMES[setup.biome] || THEMES.forest
  const title = mode === 'defense' ? `${REGION_MAP[setup.regionId].name} Is Under Attack!` : `Battle for ${REGION_MAP[setup.regionId].name}`
  const lede = mode === 'defense'
    ? `The ${esc(foe.fac.name)} is marching on your province. Take command of the defense in real time, or let your generals settle it.`
    : `Your host stands on the border of ${esc(REGION_MAP[setup.regionId].name)}. Command the assault in real time, or let your generals settle it.`
  const html = `
    <div class="battle-prompt">
      <div class="modal-eyebrow">${esc(theme.name)} · ${esc(setup.terrain || '')}</div>
      <h2 class="modal-title">${esc(title)}</h2>
      <p class="modal-lede">${lede}</p>
      <div class="bp-battle-grid">
        <div class="bp-battle-col">
          <div class="bp-col-label you">Your Forces</div>
          ${promptRosterHtml(own.roster, own.faction)}
          <div class="bp-power"><span>Your strength</span><b>${Math.round(own.power)}</b>${own.bonus ? `<em>includes +${own.bonus}% defense</em>` : ''}</div>
        </div>
        <div class="bp-battle-vs">VS</div>
        <div class="bp-battle-col">
          <div class="bp-col-label foe">Enemy Forces</div>
          ${promptRosterHtml(foe.roster, foe.faction)}
          <div class="bp-power"><span>Enemy strength</span><b>${Math.round(foe.power)}</b>${foe.bonus ? `<em>includes +${foe.bonus}% defense</em>` : ''}</div>
        </div>
      </div>
      <div class="bp-auto-note">${icon('warning')} Auto-resolve is quicker but rolls the dice of war — real-time command gives you direct control of every regiment.</div>
      <div class="battle-choices">
        <button class="btn btn-primary choice-btn" type="button" data-action="battle-fight">
          <b>Fight Battle</b><span>Command your regiments in real time</span>
        </button>
        <button class="btn btn-ghost choice-btn" type="button" data-action="battle-auto">
          <b>Auto-Resolve</b><span>Let your generals settle it</span>
        </button>
      </div>
      ${mode === 'attack' ? `<div class="modal-actions"><button class="btn btn-ghost btn-sm" type="button" data-action="battle-cancel">Withdraw Order</button></div>` : ''}
    </div>`
  openModal(html, 'battle', { closable: false, className: 'modal-battle' })
}

function cancelBattlePrompt() {
  if (!pendingBattle || pendingBattle.mode !== 'attack') return
  pendingBattle = null
  closeModal(true)
  sfx('click')
}

function chooseBattle(choice) {
  const pb = pendingBattle
  if (!pb) return
  const { setup, mode, resolve } = pb
  closeModal(true)
  if (choice === 'fight') {
    startBattle(setup, resolve)
  } else {
    const result = autoResolveBattle(setup)
    completeBattle(setup, result, resolve, mode)
  }
}

function startBattle(setup, resolve = null) {
  battle = new Battle(setup, {
    sfx: (name, vol) => sfx(name, vol),
    onFinish: result => {
      battle = null
      completeBattle(setup, result, resolve)
    },
  })
}

function completeBattle(setup, result, resolve = null, mode = null) {
  const outcome = applyBattleOutcome(state, setup, result)
  // Focus the contested province after the dust settles.
  state.selection.regionId = setup.regionId
  state.selection.armyId = null
  sanitizeSelection()
  if (!battle) expandSheetIfNarrow()
  const tone = outcome.playerWon ? 'victory' : 'defeat'
  const msg = outcome.playerWon
    ? outcome.captured
      ? `${outcome.regionName} is yours! Plunder: +${outcome.plunder} amber.`
      : `${outcome.regionName} holds against the ${factionLabelFor(setup.attackerFaction)}!`
    : outcome.captured
      ? `${outcome.regionName} has fallen. The enemy digs in.`
      : `Your attack on ${outcome.regionName} is thrown back.`
  toast(msg, tone)
  if (!battle) sfx(outcome.playerWon ? 'victory' : 'defeat')
  saveGame(state)
  renderAll()
  const over = checkGameOver(state)
  if (over) showGameOver(over)
  if (typeof resolve === 'function') resolve(outcome)
}

function factionLabelFor(fid) {
  return fid === 'wild' ? 'wild beasts' : factionOf(fid).name
}

function showGameOver(kind) {
  state.gameOver = kind
  saveGame(state)
  const f = FACTIONS[state.playerFaction]
  const regions = countRegions(state, state.playerFaction)
  const st = state.stats
  const win = kind === 'victory'
  const rival = win ? null : Object.keys(FACTIONS).find(id => id !== state.playerFaction && countRegions(state, id) >= WIN_REGIONS)
  const title = win ? 'The Age Belongs to You' : 'The Empire Has Fallen'
  const lede = win
    ? `The ${esc(f.name)} rules ${regions} provinces from the frozen ridges to the burning caldera. The Long Drought is over, and its dawn is yours.`
    : rival
      ? `The ${esc(FACTIONS[rival].name)} has seized ${WIN_REGIONS} provinces and forged a new order. The ${esc(f.name)} must yield the age to a stronger power.`
      : `Every province of the ${esc(f.name)} has been lost to war and wild beasts. Its banners are folded, its chronicle closed.`
  openModal(`<div class="gameover ${win ? 'win' : 'loss'}">
      <div class="go-emblem">${emblem(state.playerFaction)}</div>
      <div class="modal-eyebrow">${win ? 'Victory' : 'Defeat'} · Turn ${state.turn}</div>
      <h2 class="modal-title go-title">${title}</h2>
      <p class="modal-lede">${lede}</p>
      <div class="go-stats">
        <div><b>${regions}</b><span>Provinces held</span></div>
        <div><b>${st.battlesWon}</b><span>Battles won</span></div>
        <div><b>${st.regionsCaptured}</b><span>Provinces taken</span></div>
        <div><b>${state.amber.toLocaleString()}</b><span>Amber treasury</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost btn-md" type="button" data-action="gameover-continue">Keep Playing</button>
        <button class="btn btn-primary btn-md" type="button" data-action="gameover-new">Found a New Empire</button>
      </div>
    </div>`, 'gameover', { closable: false, className: 'modal-gameover' })
  sfx(win ? 'victory' : 'defeat')
}

// ── End turn & AI phase ─────────────────────────────────────
const wait = ms => new Promise(r => setTimeout(r, ms))

async function endTurn() {
  if (!state || aiBusy || battle || pendingBattle || modalType) return
  if (checkGameOver(state)) { showGameOver(checkGameOver(state)); return }
  aiBusy = true
  sfx('turn')
  document.body.classList.add('ai-phase')
  const banner = $('ai-banner'), aiText = $('ai-text')
  if (banner) banner.classList.remove('hidden')
  if (aiText) aiText.textContent = 'The rival empires take their turn…'
  renderFoot()
  mergeMapUI()
  try {
    await runAiPhase(state, {
      onUpdate: () => {
        if (!state) return
        sanitizeSelection()
        mergeMapUI()
        renderTopBar()
        renderPanel()
      },
      delay: wait,
      notify: (text, tone) => toast(text, tone || 'war'),
      onStatus: text => { if (aiText) aiText.textContent = text },
      resolvePendingDefense: pending => new Promise(resolve => {
        const setup = buildDefenseSetup(state, pending)
        openBattlePrompt(setup, 'defense', () => resolve())
      }),
    })
    const over = checkGameOver(state)
    if (over) {
      showGameOver(over)
    } else {
      const res = finishRound(state)
      afterTurnStart(res)
    }
  } catch (err) {
    console.error('AI phase failed', err)
    toast('The rival empires faltered — the turn was paused.', 'warning')
  } finally {
    aiBusy = false
    document.body.classList.remove('ai-phase')
    if (banner) banner.classList.add('hidden')
    if (state) {
      sanitizeSelection()
      saveGame(state)
      renderAll()
    }
  }
}

function afterTurnStart(res) {
  const f = FACTIONS[state.playerFaction]
  const era = eraForTurn(state.turn)
  const sign = res.income.net >= 0 ? '+' : '−'
  sfx('turn')
  toast(`Turn ${state.turn} · ${era}. Treasury ${sign}${Math.abs(res.income.net)} amber.`, 'turn')
  if (res.event) toast(res.event.text, res.event.type || 'info')
  for (const c of res.completed || []) {
    // Already logged by the rules engine; surface it as a toast for visibility.
    toast(`${BUILDINGS[c.type].name} completed in ${REGION_MAP[c.regionId].name}.`, 'build')
  }
  if (f && res.event?.type === 'boon') sfx('gold')
}

// ── Diplomacy modal ─────────────────────────────────────────
function openDiplomacy() {
  if (!state) return
  const player = state.playerFaction
  const rivals = Object.keys(FACTIONS).filter(id => id !== player)
  const cards = rivals.map(id => {
    const f = FACTIONS[id]
    const r = getRelation(state, player, id)
    const war = r.status === 'war'
    const pact = r.status === 'pact'
    const label = war ? 'At War' : pact ? 'Blood-Oath' : relationLabel(state, player, id)
    const statusCls = war ? 'war' : pact ? 'pact' : 'peace'
    return `<div class="dip-card ${statusCls}" style="--fc:${f.bright};--fd:${f.dark}">
      <div class="dip-head">
        <span class="dip-emblem">${emblem(id)}</span>
        <div class="dip-title"><b>${esc(f.name)}</b><span>${esc(f.leader)} · ${esc(f.leaderTitle)}</span></div>
        <span class="ph-rel ${statusCls}">${esc(label)}</span>
      </div>
      <div class="dip-meter" title="Relations: ${r.value}/100"><span>Relations</span><div class="dip-bar"><i style="width:${clamp(r.value, 0, 100)}%"></i></div><em>${r.value}</em></div>
      <p class="dip-note">${war
        ? `Hostile armies may invade your provinces and vice versa. Sue for peace with tribute.`
        : pact
          ? `A binding non-aggression pact. Their hosts will not march on you — unless you break it.`
          : `An uneasy peace. Poor relations and a stronger rival may tempt them into war.`}</p>
      <div class="dip-actions">
        ${war
          ? `<button class="btn btn-xs btn-gold" type="button" data-action="diplomacy-peace" data-faction="${id}" ${state.amber < 60 || aiBusy ? 'disabled' : ''} title="${state.amber < 60 ? 'Need 60 amber' : 'Pay 60 amber tribute for peace'}">${icon('dove')} Sue for Peace · 60</button>`
          : `<button class="btn btn-xs btn-gold" type="button" data-action="diplomacy-pact" data-faction="${id}" ${pact || state.amber < 80 || aiBusy ? 'disabled' : ''} title="${pact ? 'Pact already sworn' : state.amber < 80 ? 'Need 80 amber' : 'Swear a non-aggression pact'}">${icon('handshake')} Blood-Oath · 80</button>
             <button class="btn btn-xs" type="button" data-action="diplomacy-tribute" data-faction="${id}" ${state.amber < 40 || aiBusy ? 'disabled' : ''} title="${state.amber < 40 ? 'Need 40 amber' : 'Improve relations by +12'}">${icon('amber')} Tribute · 40</button>
             <button class="btn btn-xs btn-danger-ghost" type="button" data-action="diplomacy-war" data-faction="${id}" ${aiBusy ? 'disabled' : ''}>${icon('swords')} Declare War</button>`}
      </div>
    </div>`
  }).join('')
  const wildCount = REGIONS_FILTER_WILD()
  openModal(`<div class="diplomacy">
    <div class="modal-eyebrow">Diplomacy</div>
    <h2 class="modal-title">Powers of the Sundered Continent</h2>
    <p class="modal-lede">Your treasury holds <b>${state.amber.toLocaleString()} amber</b>. Treaties cost amber, but can buy the time an empire needs.</p>
    <div class="dip-list">${cards}</div>
    <div class="dip-wild">${icon('camp')} <span><b>Wild Beasts</b> hold ${wildCount} unclaimed province${wildCount === 1 ? '' : 's'}. They bargain with no one, but their lands are free for any host to take.</span></div>
    <div class="modal-actions"><button class="btn btn-ghost btn-md" type="button" data-action="modal-close">Close</button></div>
  </div>`, 'diplomacy', { closable: true, className: 'modal-wide' })
}

function REGIONS_FILTER_WILD() {
  return Object.values(state.regions).filter(r => r.owner === 'wild').length
}

function diploPeace(fid) {
  if (!state || aiBusy || !FACTIONS[fid]) return
  if (state.amber < 60) { sfx('warning'); toast('You need 60 amber to offer tribute for peace.', 'warning'); return }
  state.amber -= 60
  makePeace(state, state.playerFaction, fid)
  sfx('gold')
  toast(`Peace with the ${FACTIONS[fid].name} (−60 amber).`, 'diplomacy')
  saveGame(state)
  renderAll()
  openDiplomacy()
}

function diploTribute(fid) {
  if (!state || aiBusy || !FACTIONS[fid]) return
  if (state.amber < 40) { sfx('warning'); toast('You need 40 amber to send tribute.', 'warning'); return }
  state.amber -= 40
  changeRelation(state, state.playerFaction, fid, 12)
  sfx('gold')
  toast(`Tribute sent to the ${FACTIONS[fid].name}. Relations improve.`, 'diplomacy')
  saveGame(state)
  renderAll()
  openDiplomacy()
}

function diploPact(fid) {
  if (!state || aiBusy || !FACTIONS[fid]) return
  if (atWar(state, state.playerFaction, fid)) return
  if (state.amber < 80) { sfx('warning'); toast('You need 80 amber to seal a Blood-Oath.', 'warning'); return }
  state.amber -= 80
  makePact(state, state.playerFaction, fid)
  sfx('gold')
  toast(`Blood-Oath sworn with the ${FACTIONS[fid].name} (−80 amber).`, 'diplomacy')
  saveGame(state)
  renderAll()
  openDiplomacy()
}

// ── Help, chronicle, menu ───────────────────────────────────
function openHelp() {
  const html = `<div class="help">
    <div class="modal-eyebrow">How to Play</div>
    <h2 class="modal-title">Command an Empire of Tooth and Claw</h2>
    <p class="modal-lede">Claim <b>${WIN_REGIONS} of ${Object.keys(REGION_MAP).length} provinces</b> to win the age. Lose every province and your empire is dust.</p>
    <div class="help-grid">
      <div class="help-card"><h3>${icon('map')} The Campaign Map</h3><p>Click any province to inspect it. Click a highlighted border province while a host is selected to march or attack. Each host has 1–2 movement points per turn. Use the map's + / − buttons (or pinch, drag and the mouse wheel) to zoom and pan.</p></div>
      <div class="help-card"><h3>${icon('camp')} Your Hosts &amp; Generals</h3><p>Starting hosts are led by powerful Generals, marked with a crown on the map. Click a General or host to open its command panel, then recruit up to 6 regiments from your roster and order marches. You can also Muster a new host in any owned province.</p></div>
      <div class="help-card"><h3>${icon('swords')} War & Battles</h3><p>Marching into a hostile or wild province offers a choice: <b>Fight Battle</b> to command in real time, or <b>Auto-Resolve</b> to settle it instantly. Defenders enjoy a province defense bonus.</p></div>
      <div class="help-card"><h3>${icon('hammer')} Buildings & Amber</h3><p>Amber buys regiments, buildings and diplomacy. Markets raise income, Hatcheries and Palisades strengthen garrisons, and each province builds one project per turn.</p></div>
      <div class="help-card"><h3>${icon('handshake')} Diplomacy</h3><p>Send tribute to mend relations, swear a Blood-Oath of non-aggression, sue for peace, or declare war. Poor relations tempt stronger rivals to attack you.</p></div>
      <div class="help-card"><h3>${icon('flag')} Real-Time Tactics</h3><p>In battle, click a regiment then click the field to march or an enemy to attack. Drag to box-select, <kbd>E</kbd> selects all, <kbd>Q</kbd> triggers a regiment's special ability, and <kbd>Space</kbd> pauses.</p></div>
    </div>
    <div class="help-keys">
      <span><kbd>Esc</kbd> Close / deselect</span>
      <span><kbd>D</kbd> Diplomacy</span>
      <span><kbd>C</kbd> Chronicle</span>
      <span><kbd>H</kbd> Help</span>
      <span><kbd>M</kbd> Mute</span>
      <span><kbd>Space</kbd> Pause battle</span>
    </div>
    <div class="modal-actions"><button class="btn btn-primary btn-md" type="button" data-action="modal-close">Understood</button></div>
  </div>`
  openModal(html, 'help', { closable: true, className: 'modal-wide' })
  sfx('click')
}

function openChronicle() {
  if (!state) return
  const st = state.stats
  const f = FACTIONS[state.playerFaction]
  const log = state.log || []
  const toneOf = t => ({ victory: 'victory', defeat: 'defeat', war: 'war', diplomacy: 'diplomacy', build: 'build', army: 'army', story: 'story', boon: 'build', warning: 'warning' }[t] || 'info')
  const html = `<div class="chronicle">
    <div class="modal-eyebrow">Chronicle · ${esc(f.name)}</div>
    <h2 class="modal-title">Turn ${state.turn} · ${esc(eraForTurn(state.turn))}</h2>
    <div class="chron-stats">
      <div><b>${countRegions(state, state.playerFaction)}/${WIN_REGIONS}</b><span>Provinces</span></div>
      <div><b>${st.battlesWon}</b><span>Battles won</span></div>
      <div><b>${st.battlesLost}</b><span>Battles lost</span></div>
      <div><b>${st.regionsCaptured}</b><span>Provinces taken</span></div>
      <div><b>${st.unitsLost}</b><span>Regiments lost</span></div>
    </div>
    <div class="chron-list">
      ${log.length ? log.map(e => `<div class="chron-entry tone-${toneOf(e.type)}"><span class="chron-turn">T${e.turn}</span><p>${esc(e.text)}</p></div>`).join('') : '<div class="empty-card">The chronicle is yet unwritten.</div>'}
    </div>
    <div class="modal-actions"><button class="btn btn-ghost btn-md" type="button" data-action="modal-close">Close</button></div>
  </div>`
  openModal(html, 'chronicle', { closable: true, className: 'modal-wide' })
  sfx('click')
}

function openMenu() {
  if (!state) return
  const save = loadGame()
  const saveNote = save ? `Autosaved · Turn ${save.turn}` : 'Not saved yet'
  const html = `<div class="menu-modal">
    <div class="modal-eyebrow">Campaign Menu</div>
    <h2 class="modal-title">${esc(FACTIONS[state.playerFaction].name)}</h2>
    <p class="modal-lede">Turn ${state.turn} · ${esc(eraForTurn(state.turn))} · ${saveNote}</p>
    <div class="menu-list">
      <button class="menu-item" type="button" data-action="modal-close">${icon('play')}<span><b>Resume Campaign</b><em>Return to the map</em></span></button>
      <button class="menu-item" type="button" data-action="menu-save">${icon('scroll')}<span><b>Save Campaign</b><em>Store progress in this browser</em></span></button>
      <button class="menu-item" type="button" data-action="menu-diplomacy">${icon('handshake')}<span><b>Diplomacy</b><em>Treaties, tribute and war</em></span></button>
      <button class="menu-item" type="button" data-action="menu-chronicle">${icon('flag')}<span><b>Chronicle</b><em>Your empire's remembered deeds</em></span></button>
      <button class="menu-item" type="button" data-action="menu-help">${icon('help')}<span><b>How to Play</b><em>Rules and controls</em></span></button>
      <button class="menu-item" type="button" data-action="menu-mute">${icon(isMuted() ? 'mute' : 'sound')}<span><b>${isMuted() ? 'Unmute Sound' : 'Mute Sound'}</b><em>Procedural effects</em></span></button>
      <button class="menu-item danger" type="button" data-action="menu-title">${icon('close')}<span><b>Return to Title</b><em>Your campaign is saved before leaving</em></span></button>
    </div>
    <div class="modal-actions"><button class="btn btn-ghost btn-md" type="button" data-action="modal-close">Close</button></div>
  </div>`
  openModal(html, 'menu', { closable: true, className: 'modal-menu' })
  sfx('click')
}

function manualSave() {
  if (!state) return
  const ok = saveGame(state)
  if (ok) { sfx('gold'); toast('Campaign saved to this browser.', 'build') }
  else { sfx('warning'); toast('Saving failed — browser storage is unavailable.', 'warning') }
  closeModal(true)
  renderAll()
}

function returnToTitle() {
  if (state) saveGame(state)
  closeModal(true)
  campaignActive = false
  aiBusy = false
  state = null
  pendingBattle = null
  lastPanelKey = ''
  lastFocusKey = ''
  document.body.classList.remove('campaign-mode', 'ai-phase', 'modal-open', 'sheet-collapsed')
  document.body.classList.add('title-mode')
  $('campaign-ui')?.classList.add('hidden')
  $('title-screen')?.classList.remove('hidden')
  renderFactionSelect()
  refreshTitle()
  if (map) {
    map.autoZoomDone = false
    map.resetView()
    map.setState(previewStateFor(selectedFaction))
    map.setUI({ selectedRegionId: null, selectedArmyId: null, moveTargets: null })
    map.layout()
  }
  const ai = $('ai-banner'); if (ai) ai.classList.add('hidden')
  sfx('click')
}

function gameOverContinue() {
  if (!state) return
  state.flags.freePlay = true
  state.gameOver = null
  closeModal(true)
  saveGame(state)
  sfx('select')
  toast('Free play: the chronicle continues beyond victory and defeat.', 'story')
  renderAll()
}

function gameOverNew() {
  clearSave()
  state = null
  closeModal(true)
  returnToTitle()
}

// ── Global action routing ───────────────────────────────────
function onDocumentClick(e) {
  const el = e.target.closest('[data-action]')
  if (!el) return
  if (el.dataset.backdrop === '1' && e.target !== el) return
  const action = el.dataset.action
  switch (action) {
    case 'sheet-toggle': toggleSheet(); break
    case 'end-turn': endTurn(); break
    case 'select-region': selectRegion(el.dataset.region); break
    case 'select-army': selectArmy(el.dataset.army); break
    case 'march': orderMarch(el.dataset.army, el.dataset.region); break
    case 'muster': doMuster(el.dataset.region); break
    case 'build': doBuild(el.dataset.region, el.dataset.type); break
    case 'recruit': doRecruit(el.dataset.army, el.dataset.type); break
    case 'disband': askDisband(el.dataset.army); break
    case 'declare-war': askDeclareWar(el.dataset.faction); break
    case 'diplomacy': if (!aiBusy && !battle) { sfx('click'); openDiplomacy() } break
    case 'chronicle': if (!aiBusy && !battle) openChronicle(); break
    case 'help': if (!aiBusy && !battle) openHelp(); break
    case 'mute': toggleMute(); renderTopBar(); if (modalType === 'menu') openMenu(); break
    case 'menu': if (!aiBusy && !battle) openMenu(); break
    case 'menu-mute': toggleMute(); renderTopBar(); openMenu(); break
    case 'menu-save': manualSave(); break
    case 'menu-title': returnToTitle(); break
    case 'menu-diplomacy': openDiplomacy(); break
    case 'menu-chronicle': openChronicle(); break
    case 'menu-help': openHelp(); break
    case 'modal-close': closeModal(); break
    case 'confirm-yes': runPendingConfirm(); break
    case 'confirm-no': closeModal(true); break
    case 'diplomacy-peace': diploPeace(el.dataset.faction); break
    case 'diplomacy-tribute': diploTribute(el.dataset.faction); break
    case 'diplomacy-pact': diploPact(el.dataset.faction); break
    case 'diplomacy-war': askDeclareWar(el.dataset.faction, 'diplomacy'); break
    case 'map-zoom-in': if (map && campaignActive && !battle) { sfx('click'); map.zoomBy(1.28) } break
    case 'map-zoom-out': if (map && campaignActive && !battle) { sfx('click'); map.zoomBy(0.78) } break
    case 'map-fit': if (map && campaignActive && !battle) { sfx('click'); map.resetView() } break
    case 'battle-fight': chooseBattle('fight'); break
    case 'battle-auto': chooseBattle('auto'); break
    case 'battle-cancel': cancelBattlePrompt(); break
    case 'gameover-continue': gameOverContinue(); break
    case 'gameover-new': gameOverNew(); break
    default: break
  }
}

function onKeyDown(e) {
  const tag = (e.target?.tagName || '').toLowerCase()
  const typing = tag === 'input' || tag === 'textarea' || tag === 'select'
  if (typing) return
  if (e.key === 'Escape') {
    if (modalType) { closeModal(); return }
    if (!campaignActive || aiBusy || battle) return
    if (state?.selection?.armyId) { state.selection.armyId = null; sfx('click'); renderAll() }
    else if (NARROW() && !document.body.classList.contains('sheet-collapsed')) setSheetCollapsed(true)
    return
  }
  if (!campaignActive || aiBusy || battle || modalType || e.ctrlKey || e.metaKey || e.altKey) return
  const k = e.key.toLowerCase()
  if (k === 'd') { e.preventDefault(); openDiplomacy() }
  else if (k === 'c') { e.preventDefault(); openChronicle() }
  else if (k === 'h' || k === '?') { e.preventDefault(); openHelp() }
  else if (k === 'm') { e.preventDefault(); toggleMute(); renderTopBar(); toast(isMuted() ? 'Sound muted.' : 'Sound on.', 'info') }
}

// ── Boot ────────────────────────────────────────────────────
function boot() {
  map = new CampaignMap($('campaign-map'), {
    getInset: computeInset,
    onRegionClick: onMapRegionClick,
    onArmyClick: onMapArmyClick,
    isActive: () => campaignActive && !battle && !document.body.classList.contains('in-battle'),
    onZoomChange: updateZoomButtons,
  })
  initTitle()
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeyDown)
  $('sheet-toggle')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSheet() }
  })
  window.addEventListener('resize', () => {
    if (modalType) return
    if (map && campaignActive) map.layout()
  })
  // Set initial layout once fonts/styles settle.
  requestAnimationFrame(() => {
    if (map) map.layout()
    renderAll()
  })
}

boot()

// Expose a tiny debug surface for smoke tests (harmless in production).
window.__saurian = {
  getState: () => state,
  getMap: () => map,
  getBattle: () => battle,
  startCampaign,
  endTurn,
  selectRegion,
  selectArmy,
  orderMarch,
  renderAll,
  saveGame: () => state && saveGame(state),
  openHelp,
  openDiplomacy,
  openChronicle,
  openMenu,
  closeModal,
  chooseBattle,
  getPendingBattle: () => pendingBattle,
  getModalType: () => modalType,
}
