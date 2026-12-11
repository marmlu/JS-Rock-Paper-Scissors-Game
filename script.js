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
    if (gameOver === true) {
      return;
    }
    const dataChoice = btn.getAttribute("data-choice");
    const playerChoice = dataChoice;
    const computerChoice = getComputerChoice();
    computerChoiceDisplay.textContent = computerChoice;
    yourChoiceDisplay.textContent = btn.textContent;
    if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      countPlayerScore++;
      playerScore.textContent = countPlayerScore;

      resultMessage.textContent = "You won!";
    } else if (
      (computerChoice === "rock" && playerChoice === "scissors") ||
      (computerChoice === "paper" && playerChoice === "rock") ||
      (computerChoice === "scissors" && playerChoice === "paper")
    ) {
      countComputerScore++;
      computerScore.textContent = countComputerScore;

      resultMessage.textContent = "Computer won!";
    } else if (playerChoice === computerChoice) {
      resultMessage.textContent = "It's a draw!";
    }
    if (countPlayerScore === 5) {
      gameOver = true;
      btn.disabled = true;
      choiceBtns.forEach(function (btn) {
        btn.disabled = true;
      });
      resultMessage.textContent = "Game Over! You won!";
    } else if (countComputerScore === 5) {
      gameOver = true;
      btn.disabled = true;
      choiceBtns.forEach(function (btn) {
        btn.disabled = true;
      });
      resultMessage.textContent = "Game Over! Computer won!";
    }
  });
});

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * moves.length);
  const computerChoice = moves[randomIndex];
  return computerChoice;
}
resetBtn.addEventListener("click", function () {
  gameOver = false;

  choiceBtns.forEach(function (btn) {
    btn.disabled = false;
  });
  countPlayerScore = 0;
  countComputerScore = 0;
  computerChoiceDisplay.textContent = "";
  yourChoiceDisplay.textContent = "";
  playerScore.textContent = 0;
  computerScore.textContent = 0;
  resultMessage.textContent = "Make your move!";
});
