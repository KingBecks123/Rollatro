let element = (elementId) => document.getElementById(elementId);

function addClick(elementId, clickFunction) {
	element(elementId).addEventListener("click", () => {
		    AudioEngine.play("Click");
			handleEvent(clickFunction);
		}
	);
}

function handleEvent(event) {
	event();
	updateDisplay();
}

function setText(elementId, text) {
	if (text == null) {
		text = "-";
	}

	element(elementId).innerText = text;
}

function setDieFace(elementId, value) {
	setText(elementId, references.dieFaces[value - 1]);
}

function rollDie(faces = 6) {
	return Math.floor(Math.random() * faces + 1);
}
