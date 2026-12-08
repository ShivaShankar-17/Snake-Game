
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const message = document.getElementById("gameMessage");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const startBtn = document.getElementById("startBtn");

const box = 20;
const totalBoxes = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score;
let gameInterval;
let gameRunning = false;

// Initialize game
function initializeGame() {
    snake = [{ x: 10 * box, y: 10 * box }];

    direction = "RIGHT";
    nextDirection = "RIGHT";

    score = 0;
    scoreElement.textContent = score;

    createFood();
    drawGame();
}

// Generate food randomly
function createFood() {
    do {
        food = {
            x: Math.floor(Math.random() * totalBoxes) * box,
            y: Math.floor(Math.random() * totalBoxes) * box
        };
    } while (snake.some(part =>
        part.x === food.x && part.y === food.y
    ));
}

// Draw snake and food
function drawGame() {
    ctx.fillStyle = "#080f16";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x, food.y, box, box);

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";

        ctx.fillRect(
            part.x,
            part.y,
            box - 2,
            box - 2
        );
    });
}

// Move snake
function moveSnake() {
    direction = nextDirection;

    let head = {
        x: snake[0].x,
        y: snake[0].y
    };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Check wall collision
    if (
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height
    ) {
        endGame();
        return;
    }

    const ateFood =
        head.x === food.x && head.y === food.y;

    // Check collision with snake body
    const bodyToCheck = ateFood
        ? snake
        : snake.slice(0, -1);

    if (bodyToCheck.some(part =>
        part.x === head.x && part.y === head.y
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    // Eat food
    if (ateFood) {
        score++;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    drawGame();
}

// Game over
function endGame() {
    clearInterval(gameInterval);
    gameRunning = false;

    messageTitle.textContent = "Game Over!";
    messageText.textContent = "Your Score: " + score;
    startBtn.textContent = "Play Again";

    message.style.display = "block";
}

// Start or restart game
function startGame() {
    clearInterval(gameInterval);

    initializeGame();

    gameRunning = true;
    message.style.display = "none";

    gameInterval = setInterval(moveSnake, 120);
}

startBtn.addEventListener("click", startGame);

// Keyboard controls
document.addEventListener("keydown", function(event) {
    const key = event.key.toLowerCase();

    const controls = {
        arrowup: "UP",
        w: "UP",
        arrowdown: "DOWN",
        s: "DOWN",
        arrowleft: "LEFT",
        a: "LEFT",
        arrowright: "RIGHT",
        d: "RIGHT"
    };

    const newDirection = controls[key];

    if (!newDirection) return;

    event.preventDefault();

    if (!gameRunning) return;

    // Prevent reverse movement
    if (
        newDirection === "UP" && direction !== "DOWN" ||
        newDirection === "DOWN" && direction !== "UP" ||
        newDirection === "LEFT" && direction !== "RIGHT" ||
        newDirection === "RIGHT" && direction !== "LEFT"
    ) {
        nextDirection = newDirection;
    }
});

// Show initial game screen
initializeGame();