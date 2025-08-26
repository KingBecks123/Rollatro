window.addEventListener("DOMContentLoaded", () => handleEvent(init));

function init() {
	addClick("Roll Dice", rollDice);

	save.remainingRolls = rules.baseRemainingRolls;
}

function rollDice() {
	if (save.rollsRemaining === 0) return;

	save.rollsRemaining -= 1;

	save.diceValues[0] = rollDie();
	save.diceValues[1] = rollDie();
}
