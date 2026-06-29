import type { EventLogEntry, Player, Target } from "./types";

export const samplePlayers: Player[] = [
  {
    id: "barbarian",
    name: "Kara",
    role: "Barbarian",
    dice: [
      { id: "barbarian-black-d8", ownerId: "barbarian", color: "black", size: 8, value: null },
      { id: "barbarian-red-d6", ownerId: "barbarian", color: "red", size: 6, value: null },
    ],
  },
  {
    id: "rogue",
    name: "Vesper",
    role: "Rogue",
    dice: [
      { id: "rogue-white-d10-1", ownerId: "rogue", color: "white", size: 10, value: null },
      { id: "rogue-white-d10-2", ownerId: "rogue", color: "white", size: 10, value: null },
      { id: "rogue-white-d8", ownerId: "rogue", color: "white", size: 8, value: null },
      { id: "rogue-red-d6", ownerId: "rogue", color: "red", size: 6, value: null },
    ],
  },
  {
    id: "fighter",
    name: "Brann",
    role: "Fighter",
    dice: [
      { id: "fighter-red-d8-1", ownerId: "fighter", color: "red", size: 8, value: null },
      { id: "fighter-red-d8-2", ownerId: "fighter", color: "red", size: 8, value: null },
      { id: "fighter-white-d8", ownerId: "fighter", color: "white", size: 8, value: null },
    ],
  },
  {
    id: "marshal",
    name: "Sera",
    role: "Marshal",
    dice: [
      { id: "marshal-white-d12", ownerId: "marshal", color: "white", size: 12, value: null },
      { id: "marshal-red-d8", ownerId: "marshal", color: "red", size: 8, value: null },
    ],
  },
];

export const sampleTargets: Target[] = [
  {
    id: "bodyguard",
    name: "Orc Bodyguard",
    threshold: 4,
    clockMax: 4,
    progress: 0,
    allowedColors: ["red", "black"],
    consequence: "The bodyguard deals 2 harm if still standing.",
  },
  {
    id: "shaman",
    name: "Orc Shaman",
    threshold: 3,
    clockMax: 5,
    progress: 0,
    lockedBy: ["bodyguard"],
    consequence: "The shaman advances the ritual.",
  },
  {
    id: "warrior-a",
    name: "Orc Warrior A",
    threshold: 4,
    clockMax: 6,
    progress: 0,
    consequence: "Warrior A presses the front line.",
  },
  {
    id: "warrior-b",
    name: "Orc Warrior B",
    threshold: 4,
    clockMax: 6,
    progress: 0,
    consequence: "Warrior B flanks the party.",
  },
  {
    id: "incoming-threat",
    name: "Incoming Threat",
    threshold: 2,
    clockMax: 3,
    progress: 0,
    consequence: "Unblocked attacks hit the party.",
    resetEachRound: true,
  },
];

export const initialEventLog: EventLogEntry[] = [
  {
    id: "setup",
    message: "Scaffold loaded with sample characters and encounter targets.",
  },
];
