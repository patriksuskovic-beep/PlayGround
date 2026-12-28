// Story chapters for DINO CITY — five escalating jobs ending with Project Apex.
import { LOC } from '../world.js'

export const COLORS = {
  gold: 0xffd23f,
  cyan: 0x6fe9ff,
  green: 0x9dff5a,
  red: 0xff5a4f,
  pink: 0xff6fae,
}

const VINNY_POS = { x: LOC.vinny.x, z: LOC.vinny.z + 0.6 }
const vinnyMarker = { color: COLORS.gold, big: true }

export const CHAPTERS = [
  {
    id: 1,
    title: 'Welcome to the Food Chain',
    tag: 'STORY',
    reward: 1500,
    intro: { speaker: 'VINNY', text: "Rex, baby! You look hungry. Smash up two cars on this block and show this city who runs the food chain." },
    steps: [
      { type: 'wreck', count: 2, text: 'Wreck 2 cars to send a message', hint: 'Bite traffic with SPACE / CHOMP' },
      {
        type: 'goto', pos: VINNY_POS, radius: 4.8, marker: vinnyMarker,
        text: 'Return to Vinny', hint: 'Follow the yellow beam',
        onArrive: { speaker: 'VINNY', text: "Now THAT'S what I call customer service. Here's your cut, Rex — there's plenty more where that came from." },
      },
    ],
  },
  {
    id: 2,
    title: 'Egg Hunt',
    tag: 'SCORE',
    reward: 3000,
    intro: { speaker: 'VINNY', text: "My clients pay silly money for golden eggs. Find three of 'em around town — the glowing ones — and bring 'em back to me." },
    steps: [
      { type: 'eggs', count: 3, text: 'Collect 3 golden eggs', hint: 'Golden eggs glow around town' },
      {
        type: 'goto', pos: VINNY_POS, radius: 4.8, marker: vinnyMarker,
        text: 'Bring the golden eggs to Vinny', hint: 'Follow the yellow beam',
        onArrive: { speaker: 'VINNY', text: "Ooh, shiny. These'll fetch a fortune on the black market. Keep the change, big guy." },
      },
    ],
  },
  {
    id: 3,
    title: 'The Museum Job',
    tag: 'HEIST',
    reward: 6000,
    intro: { speaker: 'VINNY', text: "The Museum of Cretaceous History has a DNA crate with my name on it. Literally. Lift it off the front steps and bring it here." },
    steps: [
      {
        type: 'goto', pos: { x: -40, z: 65.5 }, radius: 5.5, marker: { color: COLORS.cyan, big: true },
        text: 'Steal the DNA crate from the museum', hint: 'Grab it from the front steps',
        onArrive: {
          speaker: 'VINNY', text: "That's the one! Silent alarm just tripped — shake the heat and get it to me.",
          alert: ['KRONOS SECURITY', 'SILENT ALARM TRIGGERED'], carry: 'crate', heat: 1.6,
        },
      },
      {
        type: 'goto', pos: VINNY_POS, radius: 4.8, marker: vinnyMarker, dropCarry: true,
        text: 'Deliver the DNA crate to Vinny', hint: 'Follow the yellow beam',
        onArrive: { speaker: 'VINNY', text: 'Pure Cretaceous gold. You just made us both rich, Rex.' },
      },
    ],
  },
  {
    id: 4,
    title: 'Kronos Break-In',
    tag: 'HEIST',
    reward: 12000,
    intro: { speaker: 'VINNY', text: "Kronos Bio is cooking something nasty in that lab. Swipe two green bio-canisters from their forecourt and haul 'em back to me." },
    steps: [
      {
        type: 'collect', item: 'canister', count: 2, points: [{ x: 104, z: -27 }, { x: 136, z: -27 }], markerColor: COLORS.green,
        text: 'Steal 2 bio-canisters from Kronos Bio', hint: 'They glow green in the forecourt',
        onPickup: { alert: ['KRONOS BIO', 'BIO-CANISTER STOLEN'], heat: 1.1 },
      },
      {
        type: 'goto', pos: VINNY_POS, radius: 4.8, marker: vinnyMarker, dropCarry: true,
        text: 'Deliver the bio-canisters to Vinny', hint: 'Follow the yellow beam',
        onArrive: { speaker: 'VINNY', text: 'Green gold! Kronos is gonna be furious. Perfect. I know just who wants this stuff.' },
      },
    ],
  },
  {
    id: 5,
    title: 'Project Apex',
    tag: 'FINALE',
    reward: 25000,
    intro: { speaker: 'VINNY', text: 'The buyer wants to meet at Pangaea Plaza. Bring your appetite... and maybe a backup appetite.' },
    steps: [
      {
        type: 'goto', pos: { x: LOC.plaza.x, z: LOC.plaza.z + 3 }, radius: 9, marker: { color: COLORS.red, big: true },
        text: 'Meet the buyer at Pangaea Plaza', hint: 'Something big is waiting downtown',
        onArrive: {
          speaker: 'VINNY', text: "That ain't a buyer, Rex — that's PROJECT APEX! Knock it down and rip out its core!",
          alert: ['KRONOS BIO', 'PROJECT APEX DEPLOYED'], spawnBoss: true, clearHeat: true,
        },
      },
      { type: 'boss', text: 'Destroy Project Apex', hint: 'Chomp its reactor — ROAR to break its charge' },
    ],
  },
]

export const EGG_SPOTS = [
  { x: -180, z: 95.5, label: 'Promenade West' },
  { x: 62, z: 128, label: 'Lifeguard Tower' },
  { x: -66, z: 128, label: 'Pier Boardwalk' },
  { x: -66, z: 172, label: 'Ferris Wheel' },
  { x: -120, z: -26, label: 'Cretaceous Park' },
  { x: -64, z: 66, label: 'Museum Steps' },
  { x: 58, z: -108, label: 'Pangaea Plaza' },
  { x: 96, z: -30, label: 'Kronos Forecourt' },
  { x: 150, z: 125, label: 'East Beach' },
  { x: -160, z: -80, label: 'Westside Crossing' },
  { x: 120, z: 0, label: 'Kronos Corner' },
  { x: 200, z: -160, label: 'Uptown Crossing' },
]

export const RADIO_TRACKS = [
  { name: 'Bite the Night', artist: 'T-Wrecks' },
  { name: 'Mesozoic Nights', artist: 'The Raptors' },
  { name: 'Extinction Event', artist: 'Amber Alert' },
  { name: 'Pangaea Heat', artist: 'Vinny & The Fixers' },
  { name: 'Apex Predator', artist: 'Kronos Bio' },
]
