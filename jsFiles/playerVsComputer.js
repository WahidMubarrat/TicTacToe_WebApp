document.addEventListener("DOMContentLoaded", () => {
  const boardEl = document.getElementById("board");
  const statusEl = document.getElementById("status");
  const restartBtn = document.getElementById("restart");

  const HUMAN = "X";
  const AI = "O";
  const WIN_COMBOS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  let board, active, humanTurn;

  function startGame() {
    board = Array(9).fill("");
    active = true;
    humanTurn = true;
    statusEl.textContent = "Your Turn (X)";
    boardEl.innerHTML = "";

    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.index = i;
      cell.addEventListener("click", onHumanMove);
      boardEl.appendChild(cell);
    }
  }

  function onHumanMove(e) {
    const idx = +e.target.dataset.index;
    if (!active || board[idx] || !humanTurn) return;
    board[idx] = HUMAN;
    e.target.textContent = HUMAN;
    e.target.classList.add("x");
    humanTurn = false;
    if (checkEnd()) return;
    statusEl.textContent = "Computer Thinking...";
    setTimeout(aiMove, 300);
  }

  function aiMove() {
    const move = bestMove();
    board[move] = AI;
    const cell = boardEl.querySelector(`[data-index="${move}"]`);
    cell.textContent = AI;
    cell.classList.add("o");
    if (checkEnd()) return;
    humanTurn = true;
    statusEl.textContent = "Your Turn (X)";
  }

  function checkEnd() {
    for (let [a,b,c] of WIN_COMBOS) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        active = false;
        statusEl.textContent = board[a] === HUMAN ? "You Win!" : "Computer Wins!";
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

  function bestMove() {
    let bestScore = -Infinity;
    let move = 0;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = AI;
        const score = minimax(board, 0, false);
        board[i] = "";
        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    }
    return move;
  }

  function minimax(newBoard, depth, isMax) {
    const result = evaluate(newBoard);
    if (result !== null) return result;

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (!newBoard[i]) {
          newBoard[i] = AI;
          best = Math.max(best, minimax(newBoard, depth + 1, false));
          newBoard[i] = "";
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (!newBoard[i]) {
          newBoard[i] = HUMAN;
          best = Math.min(best, minimax(newBoard, depth + 1, true));
          newBoard[i] = "";
        }
      }
      return best;
    }
  }

  function evaluate(b) {
    for (let [a,b1,c] of WIN_COMBOS) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return b[a] === AI ? 10 : -10;
      }
    }
    if (b.every(Boolean)) return 0;
    return null;
  }

  restartBtn.addEventListener("click", startGame);
  startGame();
});
