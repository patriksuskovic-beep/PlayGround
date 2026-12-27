// Inline SVG icon set. All icons share a 24×24 viewBox and inherit currentColor.
const P = {
  amber: '<path d="M12 2.5 17 8l-5 13.5L7 8Z"/><path d="M7 8h10M12 2.5 9.6 8l2.4 13.5L14.4 8Z" opacity=".55"/>',
  shield: '<path d="M12 3 20 6v6c0 5-3.6 8.2-8 9.5C7.6 20.2 4 17 4 12V6Z"/><path d="M12 7v10" opacity=".5"/>',
  banner: '<path d="M6 21V4"/><path d="M6 4h12l-3 4 3 4H6"/>',
  hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
  swords: '<path d="m4 4 11 11M4 4h4l11 11 1 4-4-1L5 8ZM14 15l-4 4M10 15l4 4M18 4l2 2M15 9l-3-3"/>',
  scroll: '<path d="M6 4h12a2 2 0 0 1 2 2v2h-4M4 8V6a2 2 0 0 1 2-2M4 8h14v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M8 11h6M8 14h6M8 17h4"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 1 1 4.6 2.6c-1.2.7-1.8 1.3-1.8 2.4M12 17.5v.1"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  hammer: '<path d="m14 6 4 4M11 9l4-4 2-2 5 5-2 2-4 1-3 3M13 11 4 20l-1-1 9-9"/>',
  egg: '<path d="M12 3c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11Z"/><path d="m9 13 2 2 2-3 2 2" opacity=".6"/>',
  wall: '<path d="M3 21V8h3v3h3V8h3v3h3V8h3v3h3V21Z"/><path d="M3 17h18M9 21v-4h6v4"/>',
  crown: '<path d="m3 8 4 3 5-6 5 6 4-3-2 11H5Z"/><path d="M5 16h14"/>',
  arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  play: '<path d="M7 4.5v15l12-7.5Z" fill="currentColor" stroke="none"/>',
  fast: '<path d="M4 5v14l8-7ZM13 5v14l8-7Z" fill="currentColor" stroke="none"/>',
  flag: '<path d="M5 21V4M5 4c4-2 8 2 14 0v9c-6 2-10-2-14 0"/>',
  star: '<path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  dot: '<circle cx="12" cy="12" r="4" fill="currentColor"/>',
  boot: '<path d="M7 3v9l-2 4v5h14v-4c0-2-2-3-5-3H11V3Z"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15"/>',
  camp: '<path d="m12 4 8 16H4ZM12 4v16M8 20l4-6 4 6"/>',
  skull: '<path d="M12 3a8 8 0 0 0-8 8c0 3 2 4.5 3 5.5V20h10v-3.5c1-1 3-2.5 3-5.5a8 8 0 0 0-8-8Z"/><circle cx="9" cy="11" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="11" r="1.4" fill="currentColor" stroke="none"/><path d="M10 20v-3M14 20v-3"/>',
  warning: '<path d="M12 3 2.5 20h19Z"/><path d="M12 9v5M12 17v.1"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  handshake: '<path d="m3 12 5-5 4 3 4-3 5 5-4 5-3-2-2 2-2-2-3 2Z"/><path d="m8 7 4 4 4-4"/>',
  dove: '<path d="M3 12c4-1 6-3 8-7 1 4 4 5 10 5-2 4-6 8-11 8l-3 3-1-4-3-1Z"/><path d="M11 8c3 1 5 3 6 6" opacity=".55"/>',
}

export function icon(name, extra = '') {
  const body = P[name] || P.dot
  return `<svg class="ico ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
}

export function emblem(factionId) {
  if (factionId === 'verdant') {
    // Stylised triceratops crest
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M10 27c0-6 4-10 9-11l3-8 4 5 5-6 2 9c3 3 4 7 4 11l-5 3c-2 5-7 8-12 8s-10-3-12-8Z"/><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M31 29c2 1 4 3 4 6M12 28l-4 5M21 15l2 4"/></svg>`
  }
  if (factionId === 'ashfang') {
    // Roaring theropod skull
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M7 16c8-7 21-8 30-2 4 3 6 7 6 12l-9 1 2 7-9-3-4-5-6 9-4-10-7-2c3-2 3-5 1-7Zm22 6 5 1" /><path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" d="m20 26 1 5 4-3M26 27l2 5 3-4"/></svg>`
  }
  if (factionId === 'skytalon') {
    // Pterosaur in flight
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M24 9c2 8 8 12 20 12-6 4-12 5-17 3l-3 13-3-13c-5 2-11 1-17-3 12 0 18-4 20-12Zm-3 14 3 4 3-4"/></svg>`
  }
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="currentColor"/></svg>`
}
