export interface GameConfig {
	mode: string;
	label: string;
	diceCount: number;
	targetScore: number;
	rollDice: () => number [];
}

declare module '*.scss';
declare module '*.css';
