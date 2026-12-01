let streak = 0;
let round;

let choice1 = document.querySelector("#choice1");
let choice2 = document.querySelector("#choice2");
let message = document.querySelector("#message");
let gameOver = document.querySelector("#game-over");
let saveButton = document.querySelector("#save");
let restartButton = document.querySelector("#restart");

// get two pokemon from the server
async function loadRound() {
    let response = await fetch("/round");
    round = await response.json();

    // console.log(round);

    document.querySelector("#question").textContent =
        "Which Pokémon has more " + round.stat + "?";

    document.querySelector("#name1").textContent = round.pokemon1.name;
    document.querySelector("#name2").textContent = round.pokemon2.name;

    document.querySelector("#image1").src = round.pokemon1.image;
    document.querySelector("#image2").src = round.pokemon2.image;

    choice1.disabled = false;
    choice2.disabled = false;
}

// compare the stats of the two pokemon
function checkAnswer(choice) {
    let correct;

    // >= allows for ties
    if (choice === 1) {
        correct = round.pokemon1.value >= round.pokemon2.value;
    } else {
        correct = round.pokemon2.value >= round.pokemon1.value;
    }

    if (correct) {
        streak++;
        document.querySelector("#streak").textContent = "Streak: " + streak;
        message.textContent = "Correct!";
        loadRound();
    } else {
        message.textContent = round.pokemon1.name + ": " +
            round.pokemon1.value + " | " +
            round.pokemon2.name + ": " + round.pokemon2.value;

        choice1.disabled = true;
        choice2.disabled = true;
        gameOver.hidden = false;
    }
}

choice1.addEventListener("click", () => {
    checkAnswer(1);
});

choice2.addEventListener("click", () => {
    checkAnswer(2);
});

// send the name and score to the server
saveButton.addEventListener("click", async () => {
    let nameInput = document.querySelector("#player-name");

    if (nameInput.value.trim() === "") {
        alert("Enter your name");
        return;
    }

    let dataFromFrontEnd = {
        name: nameInput.value.trim(),
        score: streak
    }

    saveButton.disabled = true;

    let response = await fetch("/score", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(dataFromFrontEnd)
    })

    if (response.ok) {
        message.textContent = "Score saved!";
        loadLeaderboard();
    } else {
        saveButton.disabled = false;
        message.textContent = "Could not save score.";
    }
});

// get the scores from mongodb
async function loadLeaderboard() {
    let response = await fetch("/leaderboard");
    let scores = await response.json();

    let leaderboard = document.querySelector("#leaderboard");

    // clear the list before displaying the scores again
    leaderboard.innerHTML = "";

    for (let score of scores) {
        let li = document.createElement("li");
        li.textContent = score.name + " - " + score.score;
        leaderboard.appendChild(li);
    }
}

// start a new game
restartButton.addEventListener("click", () => {
    streak = 0;
    document.querySelector("#streak").textContent = "Streak: 0";
    document.querySelector("#player-name").value = "";

    message.textContent = "";
    gameOver.hidden = true;
    saveButton.disabled = false;

    loadRound();
});

loadRound();
loadLeaderboard();