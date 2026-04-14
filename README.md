# G-5-Game-Of-The-Year-

A simple browser Snake game built with **TypeScript**, **SCSS**, and **Vite** by a group of five students from Borås Higher Vocational Education.

## 🎮 How to Play

- Use **Arrow Keys** or **WASD** to steer the snake
- On mobile, **swipe** in the direction you want to go
- Eat the red food to grow longer and earn **10 points** per piece
- Avoid hitting the walls or your own tail!
- Your **best score** is saved between sessions

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher

### Install dependencies

```bash
npm install
```

### Run in development mode

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

The output is placed in the `dist/` folder.

### Preview the production build

```bash
npm run preview
```

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| [TypeScript](https://www.typescriptlang.org/) | Type-safe game logic |
| [SCSS](https://sass-lang.com/) | Styled components & responsive layout |
| [Vite](https://vitejs.dev/) | Lightning-fast bundler & dev server |

## 📁 Project Structure

```
src/
├── main.ts          # Entry point — renders DOM and starts the App
├── game.ts          # Pure game logic (state machine)
├── renderer.ts      # Canvas drawing
├── types.ts         # Shared TypeScript types & constants
└── styles/
    └── main.scss    # All styles
index.html           # HTML shell
vite.config.ts       # Vite configuration
tsconfig.json        # TypeScript configuration
```

## 👥 Group 5 — Borås HVE
