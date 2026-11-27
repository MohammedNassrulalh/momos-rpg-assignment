
let playerHealth = 120;
const playerMaxHealth = 120;

let enemyHealth = 150;
const enemyMaxHealth = 150;

let healCount = 2;
const healAmount = 30;

let gameIsOver = false;

const playerHealthDisplay = document.querySelector("#player-health");
const enemyHealthDisplay = document.querySelector("#enemy-health");

const playerHealthBar = document.querySelector("#player-health-bar");
const enemyHealthBar = document.querySelector("#enemy-health-bar");

const gameTitle = document.querySelector("#game-title");
const storyText = document.querySelector("#story-text");

const choicesContainer = document.querySelector("#choices");
const gameMessage = document.querySelector("#game-message");

const healCountDisplay = document.querySelector("#heal-count");
const startButton = document.querySelector("#start-button");


startButton.addEventListener("click", startBattle);

function startBattle() {

    playerHealth = playerMaxHealth;
    enemyHealth = enemyMaxHealth;

    healCount = 2;
    gameIsOver = false;

    updateStats();

    gameTitle.textContent = "Battle Begins!";
    storyText.textContent =
        "Your opponent approaches. Choose your first move!";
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

    const attackButton = document.createElement("button");

    attackButton.textContent = "Quick Attack";
    attackButton.addEventListener("click", quickAttack);

    const blockButton = document.createElement("button");

    blockButton.textContent = "Block";
    blockButton.addEventListener("click", block);

    
    const healButton = document.createElement("button");

    healButton.textContent = "Heal (" + healCount + " left)";
    healButton.addEventListener("click", heal);

    if (healCount <= 0 || playerHealth === playerMaxHealth) {
        healButton.disabled = true;
    }

    choicesContainer.append(
        attackButton,
        blockButton,
        healButton
    );
}

function quickAttack() {

    if (gameIsOver) return;

    const damage = Math.floor(Math.random() * 9) + 12;

    enemyHealth -= damage;

    if (enemyHealth < 0) {
        enemyHealth = 0;
    }

    updateStats();

    gameTitle.textContent = "Quick Attack!";
    storyText.textContent = "You dealt " + damage + " damage to your opponent!";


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
        storyText.textContent = "You successfully blocked the opponent's attack!";

        updateStats();
        showChoices();

    } else {

        gameTitle.textContent = "Block Failed!";
        storyText.textContent = "Your block failed! The opponent landed an attack.";

        enemyAttack();
    }
}

function heal() {

    if (gameIsOver || healCount <= 0) return;

    playerHealth += healAmount;

    if (playerHealth > playerMaxHealth) {
        playerHealth = playerMaxHealth;
    }
    
    healCount--;

    updateStats();

    gameTitle.textContent = "Healing!";
    storyText.textContent = "You restored " + healAmount + " HP!";
    enemyAttack();
}

function enemyAttack() {
    if (gameIsOver) return;
    const damage = Math.floor(Math.random() * 9) + 10;
    playerHealth -= damage;
    if (playerHealth < 0) {
        playerHealth = 0;
    }

    updateStats();

    if (playerHealth <= 0) {
        loseGame();
        return;
    }

    gameTitle.textContent = "Enemy Attacks!";
    storyText.textContent += "\n\nYour opponent dealt " + damage + " damage!";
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