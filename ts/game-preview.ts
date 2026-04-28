import type { GameConfig } from "./game-score.ts";
import { GAME_CONFIGS } from "./game-modes";
import { showScoreboard } from "./scoreboard";
import '../scss/game-preview.scss';
import '../scss/game-score.scss';
import '../scss/game-preview.scss';

let selectedMode = null as keyof typeof GAME_CONFIGS | null;
let menuElement: HTMLDivElement | null = null;


export function createMenu(username: string, onStart: { (config: GameConfig): void }) {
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
            hideMenu();
            createGameView(username, config);
            onStart(config);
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

export function createGameView(username: string ,config: GameConfig):void{

    const gameDiv = document.createElement("div");
    gameDiv.id = "game-view";

    const title = document.createElement("h1");
    title.className = "game-title";
    title.textContent = 'Game of the year';
    gameDiv.appendChild(title);
    
    const gameArea = document.createElement("div");
    gameArea.id = "game-area";

    const p1Card = document.createElement("div");
    p1Card.className = "player-card";

    const p1Score = document.createElement("div");
    p1Score.className = "score-number";
    p1Score.textContent = "0";
    p1Card.appendChild(p1Score);

    const diceContainer = document.createElement("div");
    diceContainer.id = "dice-container";

    const rollBtn = document.createElement("button");
    rollBtn.className = "roll-btn";
    rollBtn.textContent = "Rolla tärningarna";

    const p2Card = document.createElement("div");
    p2Card.className = "player-card";

    const p2Score = document.createElement("div");
    p2Score.className = "score-number";
    p2Score.textContent = "0";
    p2Card.appendChild(p2Score);

    gameArea.appendChild(p1Card);
    gameArea.appendChild(diceContainer);
    gameArea.appendChild(p2Card);
    gameDiv.appendChild(gameArea);
    gameDiv.appendChild(rollBtn);

    const footer = document.querySelector('footer');
    if (footer) {
        document.body.insertBefore(gameDiv, footer);
    } else {
        document.body.appendChild(gameDiv);
    }

    const p1Lable = document.createElement("button")
    p1Lable.className = "player-label1";
    p1Lable.textContent = username;
    p1Lable.disabled = true;
    p1Card.appendChild(p1Lable);

    const p2Lable = document.createElement("button")
    p2Lable.className = "player-label2";
    p2Lable.textContent = "spelare 2";
    p2Lable.disabled = true;
    p2Card.appendChild(p2Lable);

    const msg1 = document.createElement("p");
    msg1.className = "game-msg";
    gameDiv.appendChild(msg1);

    rollBtn.addEventListener("click", function() {
        const dice = config.rollDice();

        diceContainer.replaceChildren();
        dice.forEach(function(value) {
            const die = document.createElement("div");
            die.className = "die-face";
            die.textContent = String(value);
            diceContainer.appendChild(die);
    });
    
    msg1.textContent = `Du slog ${dice[0]} och ${dice[1]}`;
    });
}