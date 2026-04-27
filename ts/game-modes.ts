import type { GameConfig } from "./declarations.d.ts";
import { rollAll, MODE_WIN_TARGET } from "./game-score.ts";



export const GAME_CONFIGS: Record<string, GameConfig> = {
  easy: {
    mode: "easy",
    label: "Lätt — mål 30",
    diceCount: 2,
    targetScore: MODE_WIN_TARGET.easy,
    rollDice: () => rollAll('normal'),
  },
  normal: {
    mode: "normal",
    label: "Normal — mål 50",
    diceCount: 2,
    targetScore: MODE_WIN_TARGET.normal,
    rollDice: () => rollAll('normal'),
  },
  hard: {
    mode: "hard",
    label: "Svår — mål 50, special tärningar",
    diceCount: 2,
    targetScore: MODE_WIN_TARGET.hard,
    rollDice: () => rollAll('hard'),
  },
};