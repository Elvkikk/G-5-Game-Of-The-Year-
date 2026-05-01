import { calcScore, applyScoreResult } from "./game-score.ts";
import type { Player, GameConfig } from "./game-score.ts";
import { GAME_CONFIGS } from "./game-modes.ts";
import { showScoreboard, saveScore } from "./scoreboard.ts";
import '../scss/game-preview.scss';

let selectedMode = null as keyof typeof GAME_CONFIGS | null;
let menuElement: HTMLDivElement | null = null;

interface LoggedInUser {
    id: string;
    username: string;
}

export function createMenu(user: LoggedInUser, onStart: { (config: GameConfig): void }) {
    menuElement = document.createElement("div");
    menuElement.id = "menu";

    // Titel
    const title = document.createElement("h1");
    title.textContent = "Tärningarna är kastad";
    menuElement.appendChild(title);

    // Mode-knappar
    const modeContainer = document.createElement("div");
    modeContainer.id = "mode-select";

    const standard30Btn = document.createElement("button");
    standard30Btn.textContent = "Easy 30";
    standard30Btn.addEventListener("click", function() {
        selectedMode = "standard";
        updateUI();
    });

    const standard50Btn = document.createElement("button");
    standard50Btn.textContent = "Standard 50";
    standard50Btn.addEventListener("click", function() {
        selectedMode = "normal";    // was "standard50"
        updateUI();
    });

    const doubleBtn = document.createElement("button");
    doubleBtn.textContent = "Hard 50";
    doubleBtn.addEventListener("click", function() {
        selectedMode = "hard";      // was "double"
        updateUI();
    });

    modeContainer.appendChild(standard30Btn);
    modeContainer.appendChild(standard50Btn);
    modeContainer.appendChild(doubleBtn);
    menuElement.appendChild(modeContainer);

    // Play-knapp
    const playBtn = document.createElement("button");
    playBtn.textContent = "Spela";
    playBtn.id = "play-btn";
    playBtn.disabled = true;

    playBtn.addEventListener("click", function() {
        if (selectedMode !== null) {
            const config = GAME_CONFIGS[selectedMode];
            hideMenu();
            createGameView(user, config);
            onStart(config);
        }
    });

    menuElement.appendChild(playBtn);

    const reglerBtn = document.createElement('button');
reglerBtn.textContent = 'Regler';
reglerBtn.id = 'regler-btn';
reglerBtn.addEventListener('click', function() {
    reglerOverlay.style.display = 'flex';
});
menuElement.appendChild(reglerBtn);

// Regler overlay
const reglerOverlay = document.createElement('div');
reglerOverlay.id = 'regler-overlay';

const reglerPanel = document.createElement('div');
reglerPanel.id = 'regler-panel';

const reglerTitle = document.createElement('h2');
reglerTitle.textContent = 'Regler';

const reglerClose = document.createElement('button');
reglerClose.id = 'regler-close';
reglerClose.textContent = '✕';
reglerClose.addEventListener('click', function() {
    reglerOverlay.style.display = 'none';
});

const reglerText = document.createElement('ul');

const rules = [
    'Två spelare turas om att rulla två tärningar.',
    'Inga par: summan läggs till din poäng.',
    'Par: summan dras från din poäng.',
    'Tre par i rad: din poäng nollställs!',
    'Först till målet vinner!',
    'hard mode är tärningarna speciella där sidorna är  1, 3, 6, -1, -3, -6'
];

rules.forEach(function(rule) {
    const li = document.createElement('li');
    li.textContent = rule;
    reglerText.appendChild(li);
});

reglerPanel.appendChild(reglerClose);
reglerPanel.appendChild(reglerTitle);
reglerPanel.appendChild(reglerText);
reglerOverlay.appendChild(reglerPanel);
document.body.appendChild(reglerOverlay);

reglerOverlay.addEventListener('click', function(e) {
    if (e.target === reglerOverlay) {
        reglerOverlay.style.display = 'none';
    }
});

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

    if (selectedMode === "standard") {
        buttons[0].classList.add("selected");
    } else if (selectedMode === "normal") {
        buttons[1].classList.add("selected");
    } else if (selectedMode === "hard") {
        buttons[2].classList.add("selected");
    }
}

export function hideMenu() {
    if (menuElement) {
        menuElement.style.display = "none";
    }
}

export function showMenu() {
    if (menuElement) {
        menuElement.style.display = "";
    }
}

export function createGameView(user: LoggedInUser, config: GameConfig): void {

    // State — must be declared first
    let players: [Player, Player] = [
        { id: 1, name: user.username,    type: 'human', score: 0, pairStreak: 0, totalRolls: 0, rollHistory: [] },
        { id: 2, name: 'spelare 2', type: 'human', score: 0, pairStreak: 0, totalRolls: 0, rollHistory: [] },
    ];
    let currentPlayerIndex = 0;

    const gameDiv = document.createElement("div");
    gameDiv.id = "game-view";

    const title = document.createElement("h1");
    title.className = "game-title";
    title.textContent = `Först till ${config.targetScore}`;
    document.title = title.textContent;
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

    const p1Label = document.createElement("button");
    p1Label.className = "player-label1";
    p1Label.textContent = user.username;
    p1Label.disabled = true;
    p1Card.appendChild(p1Label);

    const p2Label = document.createElement("button");
    p2Label.className = "player-label2";
    p2Label.textContent = "spelare 2";
    p2Label.disabled = true;
    p2Card.appendChild(p2Label);

    const msg1 = document.createElement("p");
    msg1.className = "game-msg";
    msg1.textContent = `${players[currentPlayerIndex].name} börjar!`;

    gameArea.appendChild(p1Card);
    gameArea.appendChild(diceContainer);
    gameArea.appendChild(p2Card);
    gameDiv.appendChild(gameArea);
    gameDiv.appendChild(rollBtn);
    gameDiv.appendChild(msg1);

    const updateActivePlayerHighlight = function() {
        p1Card.classList.toggle("active-player", currentPlayerIndex === 0);
        p2Card.classList.toggle("active-player", currentPlayerIndex === 1);
    };

    updateActivePlayerHighlight();

    const backBtn = document.createElement("button");
    backBtn.textContent = "Tillbaka till menyn";
    backBtn.id = "back-to-menu-btn";
    backBtn.addEventListener("click", function() {
        gameDiv.remove();
        document.title = "Tärningarna är kastad";
        showMenu();
    });
    gameDiv.appendChild(backBtn);

    const footer = document.querySelector('footer');
    if (footer) {
        document.body.insertBefore(gameDiv, footer);
    } else {
        document.body.appendChild(gameDiv);
    }

    rollBtn.addEventListener("click", function() {
        const dice   = config.rollDice();
        const player = players[currentPlayerIndex];
        const result = calcScore(dice, player.score, player.pairStreak, config.targetScore);

        players[currentPlayerIndex] = applyScoreResult(player, dice, result, 0);

        diceContainer.replaceChildren();
        dice.forEach(function(value) {
            const die = document.createElement("div");
            die.className = "die-face";
            die.textContent = String(value);
            diceContainer.appendChild(die);
        });

        p1Score.textContent = String(players[0].score);
        p2Score.textContent = String(players[1].score);
        msg1.textContent = result.description;

        // Apply style based on result type
        msg1.className = `game-msg result-${result.type}`;

        if (players[currentPlayerIndex].score >= config.targetScore) {
            const winner = players[currentPlayerIndex];
            msg1.textContent = `${winner.name} vinner! 🎉`;
            rollBtn.disabled = true;
            if (currentPlayerIndex === 0) {
                saveScore(user.id, winner.name, winner.score, config.label);
            }
            return;
        }

        currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
        updateActivePlayerHighlight();
    });

    
}