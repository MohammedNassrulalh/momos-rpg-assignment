let playerHealth = 120;
const playerMaxHealth = 120;

let enemyHealth = 150;
const enemyMaxHealth = 150;

let healCount = 2;
const healAmount = 30;

let gameIsOver = false;

const playerHealthDisplay = document.querySelector(".player-health-display");
const enemyHealthDisplay = document.querySelector(".enemy-health-display");

const playerHealthBar = document.querySelector(".player-health-bar");
const enemyHealthBar = document.querySelector(".enemy-health-bar");

const gameTitle = document.querySelector(".game-title");
const storyText = document.querySelector(".story-text");

const choicesContainer = document.querySelector(".choices");
const gameMessage = document.querySelector(".game-message");

const healCountDisplay = document.querySelector(".heal-count");
const startButton = document.querySelector(".start-button");

const moves = [
    { name: "Quick Attack", action: quickAttack },
    { name: "Block", action: block },
    { name: "Heal", action: heal }
];

startButton.addEventListener("click", startBattle);

function startBattle() {

    playerHealth = playerMaxHealth;
    enemyHealth = enemyMaxHealth;

    healCount = 2;
    gameIsOver = false;

    updateStats();

    gameTitle.textContent = "Battle Begins!";
    storyText.textContent = "Your opponent approaches. Choose your first move!";

    gameMessage.textContent = "";

    showChoices();
}

function updateStats() {

    playerHealthDisplay.textContent = playerHealth;
    enemyHealthDisplay.textContent = enemyHealth;

    playerHealthBar.style.width =
        (playerHealth / playerMaxHealth) * 100 + "%";

    enemyHealthBar.style.width =
        (enemyHealth / enemyMaxHealth) * 100 + "%";

    healCountDisplay.textContent = healCount;

    if (playerHealth <= 30) {
        playerHealthBar.classList.add("low-health");
    } else {
        playerHealthBar.classList.remove("low-health");
    }

    if (enemyHealth <= 30) {
        enemyHealthBar.classList.add("low-health");
    } else {
        enemyHealthBar.classList.remove("low-health");
    }
}

function showChoices() {

    choicesContainer.innerHTML = "";

    moves.forEach(function (move) {

        const button = document.createElement("button");

        button.textContent = move.name;

        button.addEventListener("click", move.action);

        if (move.name === "Heal") {

            button.textContent = "Heal (" + healCount + " left)";

            if (healCount <= 0 || playerHealth === playerMaxHealth) {
                button.disabled = true;
            }
        }

        choicesContainer.append(button);
    });
}

function quickAttack() {

    if (gameIsOver) return;

    const damage = Math.floor(Math.random() * 9) + 12;

    enemyHealth = Math.max(0, enemyHealth - damage);

    updateStats();

    gameTitle.textContent = "Quick Attack!";
    storyText.textContent =
        "You dealt " + damage + " damage to your opponent!";

    if (enemyHealth <= 0) {
        winGame();
        return;
    }

    enemyAttack();
}

function block() {

    if (gameIsOver) return;

    const blockChance = Math.floor(Math.random() * 100);

    if (blockChance < 70) {

        gameTitle.textContent = "Block Successful!";
        storyText.textContent =
            "You successfully blocked the opponent's attack!";

        updateStats();
        showChoices();

    } else {

        gameTitle.textContent = "Block Failed!";
        storyText.textContent =
            "Your block failed! The opponent landed an attack.";

        enemyAttack();
    }
}

function heal() {

    if (gameIsOver || healCount <= 0) return;

    playerHealth = Math.min(
        playerMaxHealth,
        playerHealth + healAmount
    );

    healCount--;

    updateStats();

    gameTitle.textContent = "Healing!";
    storyText.textContent =
        "You restored " + healAmount + " HP!";

    enemyAttack();
}

function enemyAttack() {

    if (gameIsOver) return;

    const damage = Math.floor(Math.random() * 9) + 10;

    playerHealth = Math.max(0, playerHealth - damage);

    updateStats();

    if (playerHealth <= 0) {
        loseGame();
        return;
    }

    gameTitle.textContent = "Enemy Attacks!";

    storyText.textContent +=
        "\n\nYour opponent dealt " + damage + " damage!";

    showChoices();
}

function winGame() {

    gameIsOver = true;

    gameTitle.textContent = "Victory!";
    storyText.textContent = "You defeated your opponent!";

    gameMessage.textContent = "YOU WIN!";

    choicesContainer.innerHTML = "";

    addRestartButton();
}

function loseGame() {

    gameIsOver = true;

    gameTitle.textContent = "Defeat!";
    storyText.textContent = "You have been defeated by your opponent.";

    gameMessage.textContent = "GAME OVER!";

    choicesContainer.innerHTML = "";

    addRestartButton();
}

function addRestartButton() {

    const restartButton = document.createElement("button");

    restartButton.textContent = "Play Again";

    restartButton.addEventListener("click", startBattle);

    choicesContainer.append(restartButton);
}