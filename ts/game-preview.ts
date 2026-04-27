import type { GameConfig } from "./declarations";
import { GAME_CONFIGS } from "./game-modes";
import { showScoreboard } from "./scoreboard";
import '../scss/game-preview.scss';
import '../scss/game-score.scss';

let selectedMode = null as keyof typeof GAME_CONFIGS | null;
let menuElement: HTMLDivElement | null = null;


export function createMenu(onStart: { (config: GameConfig): void }) {
    menuElement = document.createElement("div");
    menuElement.id = "menu";

    // Titel
    const title = document.createElement("h1");
    title.textContent = "Dice Game";
    menuElement.appendChild(title);

    // Mode-knappar
    const modeContainer = document.createElement("div");
    modeContainer.id = "mode-select";

    const standard25Btn = document.createElement("button");
    standard25Btn.textContent = "Standard 25";
    standard25Btn.addEventListener("click", function() {
        selectedMode = "standard25";
        updateUI();
    });

    const standard50Btn = document.createElement("button");
    standard50Btn.textContent = "Standard 50";
    standard50Btn.addEventListener("click", function() {
        selectedMode = "standard50";
        updateUI();
    });

    const doubleBtn = document.createElement("button");
    doubleBtn.textContent = "Dubbel";
    doubleBtn.addEventListener("click", function() {
        selectedMode = "double";
        updateUI();
    });

    modeContainer.appendChild(standard25Btn);
    modeContainer.appendChild(standard50Btn);
    modeContainer.appendChild(doubleBtn);
    menuElement.appendChild(modeContainer);

    // Play-knapp
    const playBtn = document.createElement("button");
    playBtn.textContent = "Play";
    playBtn.id = "play-btn";
    playBtn.disabled = true;

    playBtn.addEventListener("click", function() {
        if (selectedMode !== null) {
            const config = GAME_CONFIGS[selectedMode];
            onStart(config);
            hideMenu;
        }
    });

    menuElement.appendChild(playBtn);

    // Scoreboard-knapp
    const scoreboardBtn = document.createElement('button');
    scoreboardBtn.textContent = 'Topplista';
    scoreboardBtn.id = 'scoreboard-btn';
    scoreboardBtn.addEventListener('click', showScoreboard);
    menuElement.appendChild(scoreboardBtn);

    // Lägger till menyn
    const footer = document.querySelector('footer');
    if (footer) {
        document.body.insertBefore(menuElement, footer);
    } else {
        document.body.appendChild(menuElement);
    }
}

function updateUI() {
    if (!menuElement) {
        return;
    }

    const playBtn = document.getElementById("play-btn") as HTMLButtonElement;
    playBtn.disabled = selectedMode === null;

    const buttons = menuElement.querySelectorAll("button");
    buttons.forEach(function (btn) {
        btn.classList.remove("selected");
    });

    if (selectedMode === "standard25") {
        buttons[0].classList.add("selected");
    } 
    else if (selectedMode === "standard50") {
        buttons[1].classList.add("selected");
    }
    else if (selectedMode === "double") {
        buttons[2].classList.add("selected");
    }
}

export function hideMenu() {
    if (menuElement) {
        menuElement.style.display = "none";
    }
}

