import { rollAll, MODE_WIN_TARGET } from "./game-score.ts";
import type { GameConfig } from "./game-score.ts";


export const GAME_CONFIGS: Record<string, GameConfig> = {
  standard: {
    mode: "standard30",
    label: "standard — mål 30",
    diceCount: 2,
    targetScore: MODE_WIN_TARGET.easy,
    rollDice: () => rollAll('normal'),
  },
  normal: {
    mode: "standard",
    label: "Standard — mål 50",
    diceCount: 2,
    targetScore: MODE_WIN_TARGET.normal,
    rollDice: () => rollAll('normal'),
  },
  hard: {
    mode: "double",
    label: "Dubbel — 2 tärningar, mål 50",
    diceCount: 2,
    targetScore: MODE_WIN_TARGET.hard,
    rollDice: () => rollAll('hard'),
  },
};