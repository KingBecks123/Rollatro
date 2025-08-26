window.addEventListener("DOMContentLoaded", () => handleEvent(init));

async function init() {
	await AudioEngine.initialize(soundsToLoad);

	addClick("Roll Dice", rollDice);

	save.rollsRemaining = rules.baseRollsRemaining;
}

function rollDice() {
	if (save.rollsRemaining === 0) return;

	AudioEngine.play("Dice Roll");

	save.rollsRemaining -= 1;

	save.diceValues[0] = rollDie();
	save.diceValues[1] = rollDie();

	save.roundTotal += save.diceValues[0] + save.diceValues[1]
}
