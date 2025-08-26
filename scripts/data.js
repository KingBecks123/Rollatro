const save = {
	round: 1,
	rollsRemaining: 0,
	diceValues: [0, 0]
}

const rules = {
	baseRemainingRolls: 3,
	roundGoals: [3, 6, 9]
}

const references = {
	dieFaces: ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"],
};

const clickSound = new Audio('audio/effects/basic-mouse-click.wav');