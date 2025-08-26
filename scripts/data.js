const save = {
	round: 1,
	rollsRemaining: 0,
	roundTotal: 0,
	diceValues: [0, 0],
};

const rules = {
	baseRollsRemaining: 3,
	roundGoals: [3, 6, 9],
};

const references = {
	audio: {
		basicMouseClick: "audio/effects/basic-mouse-click.wav",
		diceRoll: "audio/effects/dice-roll.wav",
	},
	dieFaces: ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"],
};

const soundsToLoad = {
	"Click": references.audio.basicMouseClick,
	"Dice Roll": references.audio.diceRoll,
};
