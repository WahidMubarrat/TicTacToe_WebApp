document.addEventListener("DOMContentLoaded", () => {
  const boardEl = document.getElementById("board");
  const statusEl = document.getElementById("status");
  const restartBtn = document.getElementById("restart");

  const WIN_COMBOS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  let board, current, active;

  function startGame() {
    board = Array(9).fill("");
    current = "X";
    active = true;
    statusEl.textContent = "Player X's Turn";
    boardEl.innerHTML = "";

    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.index = i;
      cell.addEventListener("click", onCellClick);
      boardEl.appendChild(cell);
    }
  }

  function onCellClick(e) {
    const idx = +e.target.dataset.index;
    if (!active || board[idx]) return;

    board[idx] = current;
    e.target.textContent = current;
    e.target.classList.add(current.toLowerCase());

    if (checkWinner()) return;

    current = current === "X" ? "O" : "X";
    statusEl.textContent = `Player ${current}'s Turn`;
  }

  function checkWinner() {
    for (let [a,b,c] of WIN_COMBOS) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        active = false;
        statusEl.textContent = `Player ${board[a]} Wins!`;
        return true;
      }
    }
    if (board.every(cell => cell)) {
      active = false;
      statusEl.textContent = "It's a Draw!";
      return true;
    }
    return false;
  }

  restartBtn.addEventListener("click", startGame);
  startGame();
});
