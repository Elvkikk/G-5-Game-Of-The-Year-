import type { Point, Direction, GameState } from "./types";
import { TILE_COUNT } from "./types";

function randomPosition(): Point {
  return {
    x: Math.floor(Math.random() * TILE_COUNT),
    y: Math.floor(Math.random() * TILE_COUNT),
  };
}

function isOnSnake(point: Point, snake: Point[]): boolean {
  return snake.some((s) => s.x === point.x && s.y === point.y);
}

function spawnFood(snake: Point[]): Point {
  let food: Point;
  do {
    food = randomPosition();
  } while (isOnSnake(food, snake));
  return food;
}

export function createInitialState(): GameState {
  const snake: Point[] = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  return {
    snake,
    food: spawnFood(snake),
    direction: "RIGHT",
    nextDirection: "RIGHT",
    score: 0,
    highScore: parseInt(localStorage.getItem("snakeHighScore") ?? "0", 10),
    isRunning: false,
    isGameOver: false,
  };
}

function moveHead(head: Point, direction: Direction): Point {
  switch (direction) {
    case "UP":
      return { x: head.x, y: head.y - 1 };
    case "DOWN":
      return { x: head.x, y: head.y + 1 };
    case "LEFT":
      return { x: head.x - 1, y: head.y };
    case "RIGHT":
      return { x: head.x + 1, y: head.y };
  }
}

function isOutOfBounds(point: Point): boolean {
  return (
    point.x < 0 ||
    point.x >= TILE_COUNT ||
    point.y < 0 ||
    point.y >= TILE_COUNT
  );
}

function collidesWithSelf(head: Point, snake: Point[]): boolean {
  return snake.slice(0, -1).some((s) => s.x === head.x && s.y === head.y);
}

export function step(state: GameState): GameState {
  if (!state.isRunning || state.isGameOver) return state;

  const direction = state.nextDirection;
  const newHead = moveHead(state.snake[0], direction);

  if (isOutOfBounds(newHead) || collidesWithSelf(newHead, state.snake)) {
    const highScore = Math.max(state.score, state.highScore);
    localStorage.setItem("snakeHighScore", String(highScore));
    return { ...state, isRunning: false, isGameOver: true, highScore };
  }

  const ateFood = newHead.x === state.food.x && newHead.y === state.food.y;
  const newSnake = [newHead, ...state.snake];
  if (!ateFood) newSnake.pop();

  const newScore = ateFood ? state.score + 10 : state.score;
  const newFood = ateFood ? spawnFood(newSnake) : state.food;
  const newHighScore = Math.max(newScore, state.highScore);

  return {
    ...state,
    snake: newSnake,
    food: newFood,
    direction,
    score: newScore,
    highScore: newHighScore,
    isRunning: true,
    isGameOver: false,
  };
}

export function changeDirection(
  state: GameState,
  direction: Direction
): GameState {
  const { direction: current } = state;
  const opposites: Record<Direction, Direction> = {
    UP: "DOWN",
    DOWN: "UP",
    LEFT: "RIGHT",
    RIGHT: "LEFT",
  };
  if (opposites[current] === direction) return state;
  return { ...state, nextDirection: direction };
}
