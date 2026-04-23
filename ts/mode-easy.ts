import '../scss/mode-easy.scss';

//
const DICE_FACE: Record<number, string> = {
    1: 'ts/img/dice1.png',
    2: 'ts/img/dice2.png',
    3: 'ts/img/dice3.png',
    4: 'ts/img/dice4.png',
    5: 'ts/img/dice5.png',
    6: 'ts/img/dice6.png'
};

function rollDie(): number {
    return Math.floor(Math.random() * 6) + 1;
}

export function initEasyModeDiceRoll(): void {
    const app = document.getElementById('app');
    if (!app) return;

    app.replaceChildren(); // Clear previous content

    const card = document.createElement('section');
    card.className = 'easy-dice-card';
    card.setAttribute('aria-live', 'polite'); //

    const title = document.createElement('h2');
    title.textContent = 'Easy Mode Dice Roll';

    const subtitle = document.createElement('p');
    subtitle.textContent = 'Roll the die and track your latest values.';

    const faceEl = document.createElement('div');
    faceEl.className = 'easy-dice-face';
    faceEl.id = 'easy-dice-face';
    const initialFace = document.createElement('img');
    initialFace.src = DICE_FACE[1];
    initialFace.alt = 'Dice face 1';
    faceEl.appendChild(initialFace);

    const valueEl = document.createElement('div');
    valueEl.className = 'easy-dice-value';
    valueEl.id = 'easy-dice-value';
    valueEl.textContent = 'Rolled: 1';

    const rollBtn = document.createElement('button');
    rollBtn.type = 'button';
    rollBtn.id = 'easy-roll-btn';
    rollBtn.textContent = 'Roll Dice';

    const historyEl = document.createElement('div');
    historyEl.className = 'easy-roll-history';
    historyEl.id = 'easy-roll-history';
    historyEl.textContent = 'History: 1';

    card.append(title, subtitle, faceEl, valueEl, rollBtn, historyEl);
    app.appendChild(card);

    if (!rollBtn || !faceEl || !valueEl || !historyEl) return;

    const history: number[] = [1];

    rollBtn.addEventListener('click', () => {
        const value = rollDie();
        history.push(value);

        faceEl.textContent = DICE_FACE[value];
        valueEl.textContent = `Rolled: ${value}`;
        historyEl.textContent = `History: ${history.slice(-10).join(', ')}`;
    });
}