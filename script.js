const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const themeToggle = document.getElementById("themeToggle");

const xWinsEl = document.getElementById("xWins");
const oWinsEl = document.getElementById("oWins");
const drawsEl = document.getElementById("draws");

let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let running = true;

// Scoreboard
let xWins = 0;
let oWins = 0;
let draws = 0;

const winConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", cellClicked));
restartBtn.addEventListener("click", restartGame);
themeToggle.addEventListener("click", toggleTheme);

statusText.textContent = `${currentPlayer}'s turn`;

function cellClicked() {
  const index = this.getAttribute("data-index");

  if (gameBoard[index] !== "" || !running) return;

  updateCell(this, index);
  checkWinner();
}

function updateCell(cell, index) {
  gameBoard[index] = currentPlayer;
  cell.textContent = currentPlayer;
}

function changePlayer() {
  currentPlayer = (currentPlayer === "X") ? "O" : "X";
  statusText.textContent = `${currentPlayer}'s turn`;
}

function checkWinner() {
  let roundWon = false;

  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      roundWon = true;
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `${currentPlayer} wins! 🎉`;
    updateScore(currentPlayer);
    running = false;
  } else if (!gameBoard.includes("")) {
    statusText.textContent = "It's a draw! 😮";
    draws++;
    drawsEl.textContent = draws;
    running = false;
  } else {
    changePlayer();
  }
}

function updateScore(player) {
  if (player === "X") {
    xWins++;
    xWinsEl.textContent = xWins;
  } else {
    oWins++;
    oWinsEl.textContent = oWins;
  }
}

function restartGame() {
  currentPlayer = "X";
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  running = true;
  statusText.textContent = `${currentPlayer}'s turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
