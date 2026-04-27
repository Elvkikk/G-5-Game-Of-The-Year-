declare module '*.scss'; 
declare module '*.css';

export interface GameConfig {
  mode: string;
  label: string;
  diceCount: number;
  targetScore: number;
  rollDice:    () => number[];
}
