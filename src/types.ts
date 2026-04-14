export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Point {
  x: number;
  y: number;
}

export interface GameState {
  snake: Point[];
  food: Point;
  direction: Direction;
  nextDirection: Direction;
  score: number;
  highScore: number;
  isRunning: boolean;
  isGameOver: boolean;
}

export const GRID_SIZE = 20;
export const TILE_COUNT = 20;
