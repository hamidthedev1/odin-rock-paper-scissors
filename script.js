// 1. Generate computer choice
function getComputerChoice() {
    const random = Math.floor(Math.random() * 3);

    if (random === 0) {
        return "rock";
    } else if (random === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}
let humanScore = 0;
let computerScore = 0;
let gameOver = false; 

// 2. Determine winner
function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return `It is a Tie! ${humanChoice} is the same as ${computerChoice}`;
    } 
    
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
        ){
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

// 3. Select buttons
const buttons = document.querySelectorAll("[data-choice]");
const roundMessage = document.querySelector("#round-message");
const humanResult = document.querySelector("#human-score")
const computerResult = document.querySelector("#computer-score");
const gameMessage = document.querySelector("#game-message");
const resetButton = document.querySelector("#reset-button");
resetButton.disabled = true;

// 4. Listen for button clicks
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (gameOver) {
            return;
        }
        const humanChoice = button.dataset.choice;
        const computerChoice = getComputerChoice();

        // 5. Play one round
        const result = playRound(humanChoice, computerChoice);
        roundMessage.textContent = result;
        humanResult.textContent = humanScore;
        computerResult.textContent = computerScore;
        if (humanScore === 5 || computerScore === 5) {
          gameOver = true;
          resetButton.disabled = false;

           
    if (humanScore === 5) {
     gameMessage.textContent = "🎉 You won the game!";
    } else {
        gameMessage.textContent = "Computer won the game!";
    }

          }
    });
});
// 5. reset the game when it ends
resetButton.addEventListener("click", () => {
    humanScore = 0;
    computerScore = 0;
    gameOver = false;
     resetButton.disabled = true;
    humanResult.textContent = humanScore;
    computerResult.textContent = computerScore;
    gameMessage.textContent = "";
    roundMessage.textContent ="";
})
