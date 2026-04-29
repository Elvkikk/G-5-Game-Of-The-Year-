export type GameMode      = 'easy' | 'normal' | 'hard';
export type PlayerType    = 'human' | 'bot';
export type GameStatus    = 'lobby' | 'playing' | 'gameover';
export type RollEventType = 'normal' | 'pair' | 'bonus' | 'reset' | 'win' | 'reroll';




export interface DiceConfig {
  count: 2;
  sides: 6;
}

export interface RollRecord {
  dice:        number[];
  delta:       number;
  scoreAfter:  number;
  type:        RollEventType;
  rerollIndex: number;
  timestamp:   number;
}

export interface Player {
  id:          number;
  name:        string;
  type:        PlayerType;
  score:       number;
  pairStreak:  number;
  totalRolls:  number;
  rollHistory: RollRecord[];
}

export interface TurnState {
  playerId:    number;
  dice:        number[];
  keptIndices: number[];
  rerollsUsed: number;
  phase:       'idle' | 'rolled' | 'done';
}

export interface GameState {
  players:            Player[];
  currentPlayerIndex: number;
  turn:               TurnState;
  mode:               GameMode;
  winTarget:          number;
  status:             GameStatus;
  winnerId:           number | null;
  round:              number;
}

export interface HighscoreEntry {
  playerName: string;
  rolls:      number;
  winBonus:   number;
  mode:       GameMode;
  date:       string;
}

export interface UserAccount {
  username:    string;
  createdAt:   string;
  gamesPlayed: number;
  gamesWon:    number;
}

export interface ScoreResult {
  delta:       number;
  type:        RollEventType;
  description: string;
  isPair:      boolean;
  streakAfter: number;
  willReset:   boolean;
}

export interface HardmodeDice{
  side1 : number;
  side2 : number;
  side3 : number;
  side4 : number;
  side5 : number;
  side6 : number;
}

const HardmodeDice = {
  side1: 1,
  side2: 3,
  side3: 6,
  side4: -1,
  side5: -3,
  side6: -6,
};

export interface GameConfig {
  mode: string;
  label: string;
  diceCount: number;
  targetScore: number;
  rollDice:    () => number[];
}


export const DICE_COUNT  = 2 as const;
export const DICE_SIDES  = 6 as const;
export const MAX_REROLLS = 3;

export const MODE_WIN_TARGET: Record<GameMode, number> = {
  easy:   30,
  normal: 50,
  hard:   50,
};

// hur tärningarna rullas och adderas 

export const rollOne = (mode: GameMode = 'normal'): number => {
  if (mode === 'hard') {
    const hardValues = [1, 3, 6, -1, -3, -6];
    return hardValues[Math.floor(Math.random() * hardValues.length)];
  }
  return Math.floor(Math.random() * DICE_SIDES) + 1;
};

export const rollAll = (mode: GameMode = 'normal'): number[] =>
  [rollOne(mode), rollOne(mode)];

export const totalSum = (dice: number[]): number =>
  dice.reduce((a, b) => a + b, 0);

export const hasPair = (dice: number[]): boolean =>
  dice[0] === dice[1];

export const pairSum = (dice: number[]): number =>
  hasPair(dice) ? dice[0] + dice[1] : 0;

export const pairIndices = (dice: number[]): number[] =>
  hasPair(dice) ? [0, 1] : [];

export const rerollDice = (current: number[], kept: number[], mode: GameMode = 'normal'): number[] =>
  current.map((v, i) => kept.includes(i) ? v : rollOne(mode));

export function countValues(dice: number[]): Record<number, number> {
  return dice.reduce<Record<number, number>>(
    (acc, d) => { acc[d] = (acc[d] || 0) + 1; return acc; },
    {}
  );
}


// kalkylerar pongängen 
export function calcScore(
  dice:      number[],
  score:     number,
  streak:    number,
  winTarget: number
): ScoreResult {
  const isPairRoll  = hasPair(dice);
  const streakAfter = isPairRoll ? streak + 1 : 0;
  const willReset   = streakAfter >= 3;

  if (willReset) {
    return {
      delta:       -score,
      type:        'reset',
      description: '3 par i rad — poängen nollställs!',
      isPair:      true,
      streakAfter: 0,
      willReset:   true,
    };
  }

  if (!isPairRoll) {
    return {
      delta:       totalSum(dice),
      type:        'normal',
      description: `Inga par — +${totalSum(dice)} poäng`,
      isPair:      false,
      streakAfter: 0,
      willReset:   false,
    };
  }

  if (score >= winTarget) {
    return {
      delta:       pairSum(dice),
      type:        'bonus',
      description: `Par ≥ ${winTarget} — bonusregel +${pairSum(dice)}`,
      isPair:      true,
      streakAfter,
      willReset:   false,
    };
  }

  return {
    delta:       -pairSum(dice),
    type:        'pair',
    description: `Par — −${pairSum(dice)} poäng`,
    isPair:      true,
    streakAfter,
    willReset:   false,
  };
}

export function applyScoreResult(
  player:      Player,
  dice:        number[],
  result:      ScoreResult,
  rerollIndex: number
): Player {
  const newScore = result.willReset
    ? 0
    : Math.max(0, player.score + result.delta);
 
  const record: RollRecord = {
    dice:        [...dice],
    delta:       result.willReset ? -player.score : result.delta,
    scoreAfter:  newScore,
    type:        result.type,
    rerollIndex,
    timestamp:   Date.now(),
  };

  return {
    ...player,
    score:       newScore,
    pairStreak:  result.streakAfter,
    totalRolls:  player.totalRolls + 1,
    rollHistory: [...player.rollHistory, record],
  };
}

export const calcWinBonus = (
  finalScore: number,
  totalRolls: number,
  winTarget:  number
): number =>
  Math.round((winTarget / Math.max(1, totalRolls)) * 100) +
  Math.max(0, finalScore - winTarget);

export const recentHistory = (player: Player, n = 5): RollRecord[] =>
  player.rollHistory.slice(-n);

export const totalPairsRolled = (player: Player): number =>
  player.rollHistory.filter(r => r.type === 'pair' || r.type === 'bonus').length;