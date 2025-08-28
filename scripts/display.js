function updateDisplay() {
	updateDice();
	updateButtons();
	updateText();
}

function updateDice() {
	setDieFace("Die 1", save.diceValues[0]);
	setDieFace("Die 2", save.diceValues[1]);
}

function updateButtons() {
	if (save.roundTotal >= rules.roundGoals[save.round - 1]) {
		element("Next Round").style.backgroundColor = '#1D2B53';
	}
	else {
		element("Next Round").style.backgroundColor = '#83769C';
	}

	if (save.rollsRemaining) {
		element("Roll Dice").style.backgroundColor = '#1D2B53';
	}
	else {
		element("Roll Dice").style.backgroundColor = '#83769C';
	}
}

function updateText() {

	roundGoal = rules.roundGoals[save.round - 1];

	rollTotal = save.diceValues[0] + save.diceValues[1];
	currentRoll = `${save.diceValues[0]} + ${save.diceValues[1]}`;

	setText("Round Goal", `Round Goal: ${roundGoal}`);
	setText("Current Roll", `${currentRoll} = ${rollTotal}`);
	setText("Rolls Remaining", `Rolls Remaining: ${save.rollsRemaining}`);
	setText("Round Total", `Round Total: ${save.roundTotal}`);
	setText("Current Round", `Round ${save.round}`)
}
