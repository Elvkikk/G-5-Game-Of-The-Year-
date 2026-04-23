import type { GameConfig } from "./declarations.d";

const standardDiceSides = [1, 2, 3, 4, 5, 6];
const specialDiceSides = [1, 3, 6, -1, -3, -6];

function rollStandardDice(): number {
  return standardDiceSides[Math.floor(Math.random() * standardDiceSides.length)];
}

function rollSpecialDice(): number {
  return specialDiceSides[Math.floor(Math.random() * specialDiceSides.length)];
}

export const GAME_CONFIGS: Record<string, GameConfig> = {
  standard25: {
    mode: "standard25",
    label: "Standard — mål 25",
    diceCount: 1,
    targetScore: 25,
    rollDice: () => rollStandardDice(),
  },
  standard50: {
    mode: "standard50",
    label: "Standard — mål 50",
    diceCount: 1,
    targetScore: 50,
    rollDice: () => rollStandardDice(),
  },
  double: {
    mode: "double",
    label: "Dubbel — 2 tärningar, mål 50",
    diceCount: 2,
    targetScore: 50,
    rollDice: () => rollStandardDice() + rollSpecialDice(),
  },
};