const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const resultMessage = document.getElementById("result-message");
const choiceBtns = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");
const moves = ["rock", "paper", "scissors"];
let countPlayerScore = 0;
let countComputerScore = 0;
choiceBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const dataChoice = btn.getAttribute("data-choice");
    const playerChoice = dataChoice;
    const computerChoice = getComputerChoice();
    if (playerChoice === "rock") {
      if (computerChoice === "scissors") {
        countPlayerScore++;
        playerScore.textContent = countPlayerScore;

        resultMessage.textContent = "You won!";
      } else if (computerChoice === "paper") {
        countComputerScore++;
        computerScore.textContent = countComputerScore;

        resultMessage.textContent = "Computer won!";
      } else if (computerChoice === "rock") {
        resultMessage.textContent = "It's a draw!";
      }
    } else if (playerChoice === "paper") {
      if (computerChoice === "scissors") {
        countComputerScore++;
        computerScore.textContent = countComputerScore;
        resultMessage.textContent = "Computer won!";
      } else if (computerChoice === "rock") {
        countPlayerScore++;
        playerScore.textContent = countPlayerScore;
        resultMessage.textContent = "You won!";
      } else if (computerChoice === "paper") {
        resultMessage.textContent = "It's a draw!";
      }
    } else if (playerChoice === "scissors") {
      if (computerChoice === "paper") {
        countPlayerScore++;
        playerScore.textContent = countPlayerScore;
        resultMessage.textContent = "You won!";
      } else if (computerChoice === "rock") {
        countComputerScore++;
        computerScore.textContent = countComputerScore;
        resultMessage.textContent = "Computer won!";
      } else if (computerChoice === "scissors") {
        resultMessage.textContent = "It's a draw!";
      }
    }
  });
});

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * moves.length);
  const computerChoice = moves[randomIndex];
  return computerChoice;
}
