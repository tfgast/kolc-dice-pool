import type { Die, DieColor, DieSize } from "./types";

export const EFFECT_BY_COLOR: Record<DieColor, number> = {
  white: 1,
  red: 3,
  black: 5,
};

export function rollDie(size: DieSize): number {
  return Math.floor(Math.random() * size) + 1;
}

export function rollDicePool(dice: Die[]): Die[] {
  return dice.map((die) => ({
    ...die,
    value: rollDie(die.size),
    placedOn: undefined,
  }));
}

