window.addEventListener("DOMContentLoaded", () => handleEvent(init));

function init() {
	addClick("Roll Dice", rollDice);
}

function updateDisplay() {
	setDieFace("Die 1", session.die1Value);
	setDieFace("Die 2", session.die2Value);
}

function rollDice() {
	session.die1Value = rollDie();
	session.die2Value = rollDie();
}
