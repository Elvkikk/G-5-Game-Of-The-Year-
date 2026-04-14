import type { GameState } from "./types";
import { GRID_SIZE, TILE_COUNT } from "./types";

const CANVAS_SIZE = GRID_SIZE * TILE_COUNT;

export class Renderer {
  private ctx: CanvasRenderingContext2D;

  constructor(private canvas: HTMLCanvasElement) {
    this.canvas.width = CANVAS_SIZE;
    this.canvas.height = CANVAS_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Cannot get 2D context");
    this.ctx = ctx;
  }

  draw(state: GameState): void {
    this.clear();
    this.drawGrid();
    this.drawFood(state);
    this.drawSnake(state);
  }

  private clear(): void {
    this.ctx.fillStyle = "#1a1a2e";
    this.ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  }

  private drawGrid(): void {
    this.ctx.strokeStyle = "rgba(255,255,255,0.04)";
    this.ctx.lineWidth = 0.5;
    for (let i = 0; i <= TILE_COUNT; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(i * GRID_SIZE, 0);
      this.ctx.lineTo(i * GRID_SIZE, CANVAS_SIZE);
      this.ctx.stroke();

      this.ctx.beginPath();
      this.ctx.moveTo(0, i * GRID_SIZE);
      this.ctx.lineTo(CANVAS_SIZE, i * GRID_SIZE);
      this.ctx.stroke();
    }
  }

  private drawFood(state: GameState): void {
    const { food } = state;
    const cx = food.x * GRID_SIZE + GRID_SIZE / 2;
    const cy = food.y * GRID_SIZE + GRID_SIZE / 2;
    const r = GRID_SIZE / 2 - 2;

    this.ctx.fillStyle = "#e94560";
    this.ctx.beginPath();
    this.ctx.arc(cx, cy, r, 0, Math.PI * 2);
    this.ctx.fill();

    // Shine
    this.ctx.fillStyle = "rgba(255,255,255,0.4)";
    this.ctx.beginPath();
    this.ctx.arc(cx - r * 0.3, cy - r * 0.3, r * 0.3, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawSnake(state: GameState): void {
    const { snake } = state;
    snake.forEach((segment, index) => {
      const ratio = 1 - index / snake.length;
      const green = Math.floor(180 + ratio * 75);
      this.ctx.fillStyle =
        index === 0 ? "#00e676" : `rgb(0, ${green}, ${Math.floor(ratio * 80)})`;

      const padding = index === 0 ? 1 : 2;
      this.ctx.beginPath();
      this.roundRect(
        segment.x * GRID_SIZE + padding,
        segment.y * GRID_SIZE + padding,
        GRID_SIZE - padding * 2,
        GRID_SIZE - padding * 2,
        index === 0 ? 4 : 3
      );
      this.ctx.fill();

      // Draw eyes on head
      if (index === 0) {
        this.drawEyes(segment, state.direction);
      }
    });
  }

  private drawEyes(
    head: { x: number; y: number },
    direction: GameState["direction"]
  ): void {
    const cx = head.x * GRID_SIZE + GRID_SIZE / 2;
    const cy = head.y * GRID_SIZE + GRID_SIZE / 2;
    const eyeOffset = 4;
    const eyeRadius = 2;

    let eye1: { x: number; y: number };
    let eye2: { x: number; y: number };

    switch (direction) {
      case "RIGHT":
        eye1 = { x: cx + 4, y: cy - eyeOffset };
        eye2 = { x: cx + 4, y: cy + eyeOffset };
        break;
      case "LEFT":
        eye1 = { x: cx - 4, y: cy - eyeOffset };
        eye2 = { x: cx - 4, y: cy + eyeOffset };
        break;
      case "UP":
        eye1 = { x: cx - eyeOffset, y: cy - 4 };
        eye2 = { x: cx + eyeOffset, y: cy - 4 };
        break;
      case "DOWN":
        eye1 = { x: cx - eyeOffset, y: cy + 4 };
        eye2 = { x: cx + eyeOffset, y: cy + 4 };
        break;
    }

    this.ctx.fillStyle = "#fff";
    this.ctx.beginPath();
    this.ctx.arc(eye1.x, eye1.y, eyeRadius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.beginPath();
    this.ctx.arc(eye2.x, eye2.y, eyeRadius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private roundRect(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ): void {
    if (this.ctx.roundRect) {
      this.ctx.roundRect(x, y, w, h, r);
    } else {
      this.ctx.rect(x, y, w, h);
    }
  }
}
