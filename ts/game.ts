import '../scss/game-preview.scss';

export interface GameConfig {
  id: 'standard25' | 'standard50' | 'double';
  label: string;
  winTarget: number;
}

const GAME_CONFIGS: Record<GameConfig['id'], GameConfig> = {
  standard25: { id: 'standard25', label: 'Standard 25', winTarget: 25 },
  standard50: { id: 'standard50', label: 'Standard 50', winTarget: 50 },
  double: { id: 'double', label: 'Dubbel', winTarget: 50 },
};

export class GameMenu {
  private readonly onStart: (config: GameConfig) => void;
  public readonly menuElement: HTMLDivElement;
  private selectedMode: GameConfig['id'] | null = null;

  constructor(onStart: (config: GameConfig) => void) {
    this.onStart = onStart;
    this.menuElement = document.createElement('div');
    this.menuElement.id = 'menu';
    this.buildMenu();
  }

  private buildMenu() {
    const title = document.createElement('h1');
    title.textContent = 'Dice Game';
    this.menuElement.appendChild(title);

    const modeContainer = document.createElement('div');
    modeContainer.id = 'mode-select';

    (Object.keys(GAME_CONFIGS) as Array<GameConfig['id']>).forEach((modeId) => {
      const modeBtn = document.createElement('button');
      modeBtn.textContent = GAME_CONFIGS[modeId].label;
      modeBtn.dataset.mode = modeId;
      modeBtn.addEventListener('click', () => {
        this.selectedMode = modeId;
        this.updateUI();
      });
      modeContainer.appendChild(modeBtn);
    });

    this.menuElement.appendChild(modeContainer);

    const playBtn = document.createElement('button');
    playBtn.textContent = 'Play';
    playBtn.id = 'play-btn';
    playBtn.disabled = true;

    playBtn.addEventListener('click', () => {
      if (!this.selectedMode) return;
      this.onStart(GAME_CONFIGS[this.selectedMode]);
    });

    this.menuElement.appendChild(playBtn);
  }

  private updateUI() {
    const playBtn = this.menuElement.querySelector('#play-btn') as HTMLButtonElement | null;
    if (playBtn) playBtn.disabled = this.selectedMode === null;

    const buttons = this.menuElement.querySelectorAll('#mode-select button');
    buttons.forEach((btn) => {
      btn.classList.remove('selected');
      if (btn instanceof HTMLButtonElement && btn.dataset.mode === this.selectedMode) {
        btn.classList.add('selected');
      }
    });
  }

  public hide() {
    this.menuElement.style.display = 'none';
  }
}

export function initGamePreview(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = '';

  const menu = new GameMenu((config) => {
    console.log('Startar spelet i lage:', config);
    menu.hide();
  });

  app.appendChild(menu.menuElement);
}
