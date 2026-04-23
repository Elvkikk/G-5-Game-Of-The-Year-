type GameMode = "easy" | "hard" | null;

export class GameMenu {
    onStart: { (mode: GameMode): void };
    menuElement: HTMLDivElement;
    selectedMode: GameMode = null;

    constructor(onStart: { (mode: GameMode): void }) {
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

        const easyBtn = document.createElement("button");
        easyBtn.textContent = "Easy";
        easyBtn.addEventListener("click", function() {
            self.selectedMode = "easy";
            self.updateUI();
        });

        const hardBtn = document.createElement("button");
        hardBtn.textContent = "Hard";
        hardBtn.addEventListener("click", function() {
            self.selectedMode = "hard";
            self.updateUI();
        });

        modeContainer.appendChild(easyBtn);
        modeContainer.appendChild(hardBtn);
        this.menuElement.appendChild(modeContainer);

        // Play-knapp
        const playBtn = document.createElement("button");
        playBtn.textContent = "Play";
        playBtn.id = "play-btn";
        playBtn.disabled = true;

        playBtn.addEventListener("click", function() {
            if (self.selectedMode) {
            self.onStart(self.selectedMode);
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