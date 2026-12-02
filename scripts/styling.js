const sound = new Audio("Tavern_music.mp3");

const musicButton = document.querySelector(".music-button");

sound.pause();
musicButton.textContent = "Play Music";

musicButton.addEventListener("click", function () {
    if (sound.paused) {
        sound.play();
        musicButton.textContent = "Pause Music";
    } else {
        sound.pause();
        musicButton.textContent = "Play Music";
    }
});

const mobileStyles = document.createElement("style");

mobileStyles.textContent = `

    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    body {
        min-height: 100vh;
    }

    main {
        min-height: 100vh;
    }

    .header-title {
        background-color: #B1F2D3;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 15px;
    }

    h1 {
        color: #61193C;
        text-align: center;
        font-family: Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif;
        font-size: 2rem;
        padding: 16px;
    }

    .game-container {
        max-width: 850px;
        margin: 0 auto;
        padding: 20px;
    }

    .battle-area {
        display: flex;
        flex-direction: column;
        gap: 30px;
        text-align: center;
    }

    .fighter {
        flex: 1;
        min-width: 0;
    }

    .fighter h2 {
        margin-bottom: 15px;
    }

    .fighter-image {
        height: 180px;
        background-color: #e5e5e5;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 15px;
        background-size: cover;
    }

    .fighter-image img {
        max-width: 80%;
        max-height: 90%;
        object-fit: contain;
    }

    .player-title,
    .enemy-title {
        color: white;
        font-size: 2rem;
    }

    .health-container {
        width: 100%;
        color: white;
        font-size: 1.5rem;
    }

    .health-bar {
        height: 24px;
        background-color: #ccc;
        border-radius: 20px;
        overflow: hidden;
        margin-bottom: 8px;
    }

    .health-fill {
        height: 100%;
        width: 100%;
        transition: width 0.3s ease;
    }

    .player-health-bar {
        background-color: #22a06b;
    }

    .enemy-health-bar {
        background-color: #d94b4b;
    }

    .low-health {
        background-color: #e09a27;
    }

    .battle-log {
        margin: 30px 0;
        text-align: center;
        min-height: 100px;
    }

    .battle-log h2 {
        margin-bottom: 12px;
    }

    .game-title,
    .story-text,
    .game-message,
    .healing-text {
        color: white;
    }

    .game-message {
        text-align: center;
        font-size: 2rem;
        font-weight: bold;
        margin-top: 20px;
    }

    .choices {
        display: flex;
        flex-direction: column;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        margin: 20px 0;
    }

    .choices button {
        padding: 14px 24px;
        cursor: pointer;
        width: 100%;
    }

    .choices button:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }

`;

const cssFile = document.querySelector('link[rel="stylesheet"]');

document.head.insertBefore(mobileStyles, cssFile);

const main = document.querySelector(".main");

main.style.background =
    'url("./images/tavern_background.jpg") no-repeat center center';

main.style.backgroundSize = "cover";