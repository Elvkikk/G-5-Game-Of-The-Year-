import { GAME_CONFIGS } from "./game-modes";
import type { GameConfig } from "./declarations.d";

const config: GameConfig = GAME_CONFIGS["standard25"]; // byt till rätt mode
const result = config.rollDice();