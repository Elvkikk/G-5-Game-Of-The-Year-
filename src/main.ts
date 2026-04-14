import "./styles/main.scss";
import { createInitialState, step, changeDirection } from "./game";
import { Renderer } from "./renderer";
import type { GameState, Direction } from "./types";

const KEY_MAP: Record<string, Direction> = {
  ArrowUp: "UP",
  ArrowDown: "DOWN",
  ArrowLeft: "LEFT",
  ArrowRight: "RIGHT",
  w: "UP",
  s: "DOWN",
  a: "LEFT",
  d: "RIGHT",
};

const SPEED = 150; // ms per step

class App {
  private state: GameState;
  private renderer: Renderer;
  private intervalId: ReturnType<typeof setInterval> | null = null;

  private scoreEl: HTMLElement;
  private highScoreEl: HTMLElement;
  private overlay: HTMLElement;
  private overlayTitle: HTMLElement;
  private overlayMessage: HTMLElement;
  private startBtn: HTMLElement;

  constructor() {
    this.state = createInitialState();

    const canvas = document.getElementById("game-canvas") as HTMLCanvasElement;
    this.renderer = new Renderer(canvas);

    this.scoreEl = document.getElementById("score")!;
    this.highScoreEl = document.getElementById("high-score")!;
    this.overlay = document.getElementById("overlay")!;
    this.overlayTitle = document.getElementById("overlay-title")!;
    this.overlayMessage = document.getElementById("overlay-message")!;
    this.startBtn = document.getElementById("start-btn")!;

    this.setupControls();
    this.updateScoreDisplay();
    this.renderer.draw(this.state);
  }

  private setupControls(): void {
    document.addEventListener("keydown", (e: KeyboardEvent) => {
      const dir = KEY_MAP[e.key];
      if (dir) {
        e.preventDefault();
        if (!this.state.isRunning && !this.state.isGameOver) {
          this.startGame();
        }
        this.state = changeDirection(this.state, dir);
      }
    });

    this.startBtn.addEventListener("click", () => this.startGame());

    // Mobile swipe support
    let touchStartX = 0;
    let touchStartY = 0;
    const gameCanvas = document.getElementById("game-canvas")!;

    gameCanvas.addEventListener(
      "touchstart",
      (e: TouchEvent) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        e.preventDefault();
      },
      { passive: false }
    );

    gameCanvas.addEventListener(
      "touchend",
      (e: TouchEvent) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);

        if (Math.max(absDx, absDy) < 10) return;

        let dir: Direction;
        if (absDx > absDy) {
          dir = dx > 0 ? "RIGHT" : "LEFT";
        } else {
          dir = dy > 0 ? "DOWN" : "UP";
        }

        if (!this.state.isRunning && !this.state.isGameOver) {
          this.startGame();
        }
        this.state = changeDirection(this.state, dir);
        e.preventDefault();
      },
      { passive: false }
    );
  }

  private startGame(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
    this.state = createInitialState();
    this.state = { ...this.state, isRunning: true };
    this.overlay.classList.add("hidden");
    this.intervalId = setInterval(() => this.tick(), SPEED);
  }

  private tick(): void {
    this.state = step(this.state);
    this.renderer.draw(this.state);
    this.updateScoreDisplay();

    if (this.state.isGameOver) {
      clearInterval(this.intervalId!);
      this.intervalId = null;
      this.showGameOver();
    }
  }

  private updateScoreDisplay(): void {
    this.scoreEl.textContent = String(this.state.score);
    this.highScoreEl.textContent = String(this.state.highScore);
  }

  private showGameOver(): void {
    this.overlayTitle.textContent = "Game Over";
    this.overlayMessage.textContent = `You scored ${this.state.score} points!`;
    this.startBtn.textContent = "Play Again";
    this.overlay.classList.remove("hidden");
  }
}

// Build the DOM inside #app and start
const app = document.getElementById("app")!;
app.innerHTML = `
  <header class="game-header">
    <h1>🐍 Snake</h1>
    <div class="scoreboard">
      <div class="score-item">
        <span class="score-label">Score</span>
        <span class="score-value" id="score">0</span>
      </div>
      <div class="score-item">
        <span class="score-label">Best</span>
        <span class="score-value" id="high-score">0</span>
      </div>
    </div>
  </header>

  <main class="game-area">
    <div class="canvas-wrapper">
      <canvas id="game-canvas"></canvas>
      <div id="overlay" class="overlay">
        <h2 id="overlay-title">Snake Game</h2>
        <p id="overlay-message">Use arrow keys or WASD to move. On mobile, swipe!</p>
        <button id="start-btn" class="btn-start">Start Game</button>
      </div>
    </div>
  </main>

  <footer class="game-footer">
    <p>Made with ❤️ by Group 5 — Borås HVE</p>
  </footer>
`;

new App();
