import type { GameConfig } from "./declarations";
import { GAME_CONFIGS } from "./game-modes";

export class GameMenu {
    onStart: { (config: GameConfig): void };
    menuElement: HTMLDivElement;
    selectedMode: keyof typeof GAME_CONFIGS | null = null;

    constructor(onStart: { (config: GameConfig): void }) {
        this.onStart = onStart;
        this.menuElement = document.createElement("div");
        this.menuElement.id = "menu";
        this.buildMenu();
    }

    private buildMenu() {
        const self = this;
        // Titel
        const title = document.createElement("h1");
        title.textContent = "Dice Game";
        this.menuElement.appendChild(title);

        // Mode-knappar
        const modeContainer = document.createElement("div");
        modeContainer.id = "mode-select";

        const standard25Btn = document.createElement("button");
        standard25Btn.textContent = "Standard 25";
        standard25Btn.addEventListener("click", function() {
            self.selectedMode = "standard25";
            self.updateUI();
        });

        const standard50Btn = document.createElement("button");
        standard50Btn.textContent = "Standard 50";
        standard50Btn.addEventListener("click", function() {
            self.selectedMode = "standard50";
            self.updateUI();
        });

        const doubleBtn = document.createElement("button");
        doubleBtn.textContent = "Dubbel";
        doubleBtn.addEventListener("click", function() {
            self.selectedMode = "double";
            self.updateUI();
        });

        modeContainer.appendChild(standard25Btn);
        modeContainer.appendChild(standard50Btn);
        modeContainer.appendChild(doubleBtn);
        this.menuElement.appendChild(modeContainer);

        // Play-knapp
        const playBtn = document.createElement("button");
        playBtn.textContent = "Play";
        playBtn.id = "play-btn";
        playBtn.disabled = true;

        playBtn.addEventListener("click", function() {
            if (self.selectedMode) {
            const config = GAME_CONFIGS[self.selectedMode];
            self.onStart(config);
            }
        });

        this.menuElement.appendChild(playBtn);

        // Lägger till menyn
        document.body.appendChild(this.menuElement);
    }

    private updateUI() {
        const playBtn = document.getElementById("play-btn") as HTMLButtonElement;
        playBtn.disabled = this.selectedMode === null;

        const buttons = this.menuElement.querySelectorAll("button");
        buttons.forEach((btn) => btn.classList.remove("selected"));

        if (this.selectedMode === "easy") {
            buttons[0].classList.add("selected");
            } 
            else if (this.selectedMode === "hard") {
            buttons[1].classList.add("selected");
            }
    }

    public hide() {
        this.menuElement.style.display = "none";
    }
}

// Visar hur menyn används
const menu = new GameMenu(function (mode) {
    console.log("Startar spelet i läge:", mode);
    menu.hide();

    // startGame(mode);
});