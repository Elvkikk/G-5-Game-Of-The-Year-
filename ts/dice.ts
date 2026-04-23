import rawDiceData from '../dice.json';

export const diceData = rawDiceData;

export default diceData;

interface DiceItem {
    id: string;
    diceNumber: number;
    image: string;
    count: number;
}

export const dice = [
    { id: "Dice 1", diceNumber: 1, image: "ts/img/dice1.png", count: 0 },
    { id: "Dice 2", diceNumber: 2, image: "ts/img/dice2.png", count: 0 },
    { id: "Dice 3", diceNumber: 3, image: "ts/img/dice3.png", count: 0 },
    { id: "Dice 4", diceNumber: 4, image: "ts/img/dice4.png", count: 0 },
    { id: "Dice 5", diceNumber: 5, image: "ts/img/dice5.png", count: 0 },
    { id: "Dice 6", diceNumber: 6, image: "ts/img/dice6.png", count: 0 }
] as DiceItem[];

export function diceCount(diceIndex: number): number {
    const rolledNumber = Math.floor(Math.random() * 6) + 1;
    const divCount = document.createElement('div');
    divCount.textContent = `You rolled a ${rolledNumber}`;
    document.body.appendChild(divCount);

    const selectedDie = dice[diceIndex];
    if (selectedDie && rolledNumber === selectedDie.diceNumber) {
        selectedDie.count++;
    }

    return rolledNumber;
}

export function initDiceRollButton(diceIndex: number): void {
    const rollBtn = document.createElement('button');
    rollBtn.textContent = 'Roll Dice';
    document.body.appendChild(rollBtn);

    rollBtn.addEventListener('click', () => {
        diceCount(diceIndex);
    });
}