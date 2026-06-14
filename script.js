const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const levelEl = document.getElementById("level");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayText = document.getElementById("overlayText");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const themeBtn = document.getElementById("themeBtn");
const difficultyBtns = document.querySelectorAll(".difficulty-btn");
const controlBtns = document.querySelectorAll(".control-btn");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake;
let food;
let direction;
let nextDirection;
let score;
let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
let gameLoop = null;
let speed = 130;
let levelLabel = "Easy";
let isRunning = false;
let isPaused = false;

highScoreEl.textContent = highScore;
levelEl.textContent = levelLabel;

function getCSSVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}

function resetGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = score;
  food = spawnFood();
  isPaused = false;
  pauseBtn.textContent = "Pause";
  draw();
}

function startGame() {
  resetGame();
  overlay.classList.add("hidden");
  isRunning = true;
  clearInterval(gameLoop);
  gameLoop = setInterval(update, speed);
}

function pauseGame() {
  if (!isRunning) return;

  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? "Lanjut" : "Pause";

  if (isPaused) {
    clearInterval(gameLoop);
    showOverlay("Game Dijeda", "Tekan tombol Lanjut atau Space untuk melanjutkan permainan.", "Lanjutkan");
  } else {
    overlay.classList.add("hidden");
    gameLoop = setInterval(update, speed);
  }
}

function restartGame() {
  clearInterval(gameLoop);
  startGame();
}

function showOverlay(title, text, buttonText) {
  overlayTitle.textContent = title;
  overlayText.textContent = text;
  startBtn.textContent = buttonText;
  overlay.classList.remove("hidden");
}

function update() {
  direction = nextDirection;

  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  if (hasCollision(head)) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreEl.textContent = score;
    food = spawnFood();

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("snakeHighScore", highScore);
      highScoreEl.textContent = highScore;
    }
  } else {
    snake.pop();
  }

  draw();
}

function hasCollision(head) {
  const hitWall = head.x < 0 || head.y < 0 || head.x >= tileCount || head.y >= tileCount;
  const hitSelf = snake.some(segment => segment.x === head.x && segment.y === head.y);
  return hitWall || hitSelf;
}

function spawnFood() {
  let newFood;

  do {
    newFood = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount),
    };
  } while (snake?.some(segment => segment.x === newFood.x && segment.y === newFood.y));

  return newFood;
}

function endGame() {
  clearInterval(gameLoop);
  isRunning = false;
  showOverlay("Game Over", `Skor kamu ${score}. Klik Main Lagi untuk mencoba skor yang lebih tinggi.`, "Main Lagi");
}

function draw() {
  const canvasBg = getCSSVar("--canvas");
  const gridColor = getCSSVar("--grid");
  const snakeColor = getCSSVar("--snake");
  const snakeHead = getCSSVar("--snake-head");
  const foodColor = getCSSVar("--food");

  ctx.fillStyle = canvasBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawGrid(gridColor);
  drawFood(foodColor);
  drawSnake(snakeColor, snakeHead);
}

function drawGrid(color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  for (let i = 0; i <= tileCount; i++) {
    const pos = i * gridSize;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(canvas.width, pos);
    ctx.stroke();
  }
}

function drawSnake(bodyColor, headColor) {
  snake.forEach((segment, index) => {
    const radius = index === 0 ? 8 : 7;
    roundedRect(
      segment.x * gridSize + 2,
      segment.y * gridSize + 2,
      gridSize - 4,
      gridSize - 4,
      radius,
      index === 0 ? headColor : bodyColor
    );
  });

  const head = snake[0];
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  const eyeSize = 3;

  const eyeA = {
    x: head.x * gridSize + 7,
    y: head.y * gridSize + 7,
  };
  const eyeB = {
    x: head.x * gridSize + 13,
    y: head.y * gridSize + 7,
  };

  if (direction.x === 1) {
    eyeA.x = head.x * gridSize + 13;
    eyeA.y = head.y * gridSize + 7;
    eyeB.x = head.x * gridSize + 13;
    eyeB.y = head.y * gridSize + 13;
  } else if (direction.x === -1) {
    eyeA.x = head.x * gridSize + 7;
    eyeA.y = head.y * gridSize + 7;
    eyeB.x = head.x * gridSize + 7;
    eyeB.y = head.y * gridSize + 13;
  } else if (direction.y === 1) {
    eyeA.x = head.x * gridSize + 7;
    eyeA.y = head.y * gridSize + 13;
    eyeB.x = head.x * gridSize + 13;
    eyeB.y = head.y * gridSize + 13;
  }

  ctx.beginPath();
  ctx.arc(eyeA.x, eyeA.y, eyeSize, 0, Math.PI * 2);
  ctx.arc(eyeB.x, eyeB.y, eyeSize, 0, Math.PI * 2);
  ctx.fill();
}

function drawFood(color) {
  const centerX = food.x * gridSize + gridSize / 2;
  const centerY = food.y * gridSize + gridSize / 2;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(centerX, centerY, gridSize / 2 - 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  ctx.beginPath();
  ctx.arc(centerX - 3, centerY - 4, 3, 0, Math.PI * 2);
  ctx.fill();
}

function roundedRect(x, y, width, height, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function changeDirection(newDir) {
  const directions = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  };

  const selected = directions[newDir];
  if (!selected) return;

  const isOpposite =
    selected.x + direction.x === 0 &&
    selected.y + direction.y === 0;

  if (!isOpposite) {
    nextDirection = selected;
  }
}

document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();

  if (["arrowup", "w"].includes(key)) changeDirection("up");
  if (["arrowdown", "s"].includes(key)) changeDirection("down");
  if (["arrowleft", "a"].includes(key)) changeDirection("left");
  if (["arrowright", "d"].includes(key)) changeDirection("right");

  if (event.code === "Space") {
    event.preventDefault();

    if (!isRunning) {
      startGame();
    } else {
      pauseGame();
    }
  }
});

controlBtns.forEach(button => {
  button.addEventListener("click", () => changeDirection(button.dataset.dir));
});

difficultyBtns.forEach(button => {
  button.addEventListener("click", () => {
    difficultyBtns.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    speed = Number(button.dataset.speed);
    levelLabel = button.dataset.label;
    levelEl.textContent = levelLabel;
  });
});

startBtn.addEventListener("click", () => {
  if (isRunning && isPaused) {
    isPaused = false;
    pauseBtn.textContent = "Pause";
    overlay.classList.add("hidden");
    gameLoop = setInterval(update, speed);
  } else {
    startGame();
  }
});

pauseBtn.addEventListener("click", pauseGame);
restartBtn.addEventListener("click", restartGame);

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
  draw();
});

resetGame();
