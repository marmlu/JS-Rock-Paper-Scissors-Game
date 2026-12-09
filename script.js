const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const resultMessage = document.getElementById("result-message");
const gameResult = document.querySelector(".game-result");
const choiceBtns = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");
const moves = ["rock", "paper", "scissors"];
let countPlayerScore = 0;
let countComputerScore = 0;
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
    const dataChoice = btn.getAttribute("data-choice");
    const playerChoice = dataChoice;
    const computerChoice = getComputerChoice();
    if (playerChoice === "rock") {
      if (computerChoice === "scissors") {
        countPlayerScore++;
        playerScore.textContent = countPlayerScore;
        computerChoiceDisplay.textContent = "✌️ Scissors";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "You won!";
      } else if (computerChoice === "paper") {
        countComputerScore++;
        computerScore.textContent = countComputerScore;
        computerChoiceDisplay.textContent = "✋ Paper";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "Computer won!";
      } else if (computerChoice === "rock") {
        computerChoiceDisplay.textContent = "✊ Rock";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "It's a draw!";
      }
    } else if (playerChoice === "paper") {
      if (computerChoice === "scissors") {
        countComputerScore++;
        computerScore.textContent = countComputerScore;
        computerChoiceDisplay.textContent = "✌️ Scissors";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "Computer won!";
      } else if (computerChoice === "rock") {
        countPlayerScore++;
        playerScore.textContent = countPlayerScore;
        computerChoiceDisplay.textContent = "✊ Rock";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "You won!";
      } else if (computerChoice === "paper") {
        computerChoiceDisplay.textContent = "✋ Paper";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "It's a draw!";
      }
    } else if (playerChoice === "scissors") {
      if (computerChoice === "paper") {
        countPlayerScore++;
        playerScore.textContent = countPlayerScore;
        computerChoiceDisplay.textContent = "✋ Paper";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "You won!";
      } else if (computerChoice === "rock") {
        countComputerScore++;
        computerScore.textContent = countComputerScore;
        computerChoiceDisplay.textContent = "✊ Rock";
        yourChoiceDisplay.textContent = btn.textContent;
        resultMessage.textContent = "Computer won!";
      } else if (computerChoice === "scissors") {
        computerChoiceDisplay.textContent = "✌️ Scissors";
        yourChoiceDisplay.textContent = btn.textContent;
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
resetBtn.addEventListener("click", function () {
  countPlayerScore = 0;
  countComputerScore = 0;
  computerChoiceDisplay.textContent = "";
  yourChoiceDisplay.textContent = "";
  playerScore.textContent = 0;
  computerScore.textContent = 0;
  resultMessage.textContent = "Make your move!";
});
