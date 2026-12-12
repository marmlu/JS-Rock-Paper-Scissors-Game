const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const resultMessage = document.getElementById("result-message");
const gameResult = document.querySelector(".game-result");
const choiceBtns = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");
const moves = ["rock", "paper", "scissors"];
let countPlayerScore = 0;
let countComputerScore = 0;
let gameOver = false;
const computerChoiceDisplay = document.createElement("p");
const yourChoiceDisplay = document.createElement("p");
const choiceDisplayContainer = document.createElement("div");
choiceDisplayContainer.classList.add("choice-buttons");
computerChoiceDisplay.classList.add("choice-display");
yourChoiceDisplay.classList.add("choice-display");
choiceDisplayContainer.appendChild(computerChoiceDisplay);
choiceDisplayContainer.appendChild(yourChoiceDisplay);
gameResult.appendChild(choiceDisplayContainer);
choiceBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (gameOver) {
      return;
    }
    const playerChoice = btn.dataset.choice;
    const computerChoice = getComputerChoice();
    computerChoiceDisplay.textContent = `Computer chose: ${computerChoice}`;
    yourChoiceDisplay.textContent = `You chose: ${btn.textContent}`;
    const roundResult = getRoundResult(playerChoice, computerChoice);
    switch (roundResult) {
      case "win":
        countPlayerScore = updateScore(countPlayerScore, playerScore);

        resultMessage.textContent = "You won!";
        break;
      case "lose":
        countComputerScore = updateScore(countComputerScore, computerScore);
        resultMessage.textContent = "Computer won!";
        break;
      case "draw":
        resultMessage.textContent = "It's a draw!";
        break;
      default:
        resultMessage.textContent = "Wait, something is going on";
    }

    checkGameOver();
  });
});

function getComputerChoice() {
  return moves[Math.floor(Math.random() * moves.length)];
}
resetBtn.addEventListener("click", resetGame);
function endGame(resultMess) {
  resultMessage.textContent = resultMess;
  gameOver = true;
  setButtonsDisabled(gameOver);
}
function getRoundResult(pC, cC) {
  if (
    (pC === "rock" && cC === "scissors") ||
    (pC === "paper" && cC === "rock") ||
    (pC === "scissors" && cC === "paper")
  ) {
    return "win";
  } else if (
    (cC === "rock" && pC === "scissors") ||
    (cC === "paper" && pC === "rock") ||
    (cC === "scissors" && pC === "paper")
  ) {
    return "lose";
  } else {
    return "draw";
  }
}
function updateScore(currentScore, htmlScore) {
  currentScore++;
  htmlScore.textContent = currentScore;
  return currentScore;
}
function setButtonsDisabled(booleanOfGame) {
  choiceBtns.forEach(function (btn) {
    btn.disabled = booleanOfGame;
  });
}
function checkGameOver() {
  if (countPlayerScore === 5) {
    const youWonMessage = "Game Over! You won!";
    endGame(youWonMessage);
  } else if (countComputerScore === 5) {
    const computerWonMessage = "Game Over! Computer won!";
    endGame(computerWonMessage);
  }
}
function resetGame() {
  gameOver = false;
  setButtonsDisabled(gameOver);
  countPlayerScore = 0;
  countComputerScore = 0;
  computerChoiceDisplay.textContent = "";
  yourChoiceDisplay.textContent = "";
  playerScore.textContent = 0;
  computerScore.textContent = 0;
  resultMessage.textContent = "Make your move!";
}
