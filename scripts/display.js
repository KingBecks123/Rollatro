function updateDisplay() {
	updateDice();
	updateText();
}

function updateDice() {
	setDieFace("Die 1", save.diceValues[0]);
	setDieFace("Die 2", save.diceValues[1]);
}

function updateText() {
	roundGoal = rules.roundGoals[save.round - 1];
	currentRoll = save.diceValues[0] + save.diceValues[1];

	setText("Round Goal", `Round Goal: ${roundGoal}`);
	setText("Current Roll", `Current Roll: ${currentRoll}`)
	setText("Rolls Remaining", `Rolls Remaining: ${save.rollsRemaining}`)
	setText("Round Total", `Round Total: ${save.roundTotal}`)
}