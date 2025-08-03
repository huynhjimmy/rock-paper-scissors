

function getComputerChoice() {
    let ran = Math.random();
    switch(true) {
        case (ran >= 0 && ran < 0.25):
            return "ROCK";
            break;
        case (ran >= 0.25 && ran < 0.75):
            return "SCISSORS";
            break;
        case (ran >= 0.75 && ran < 1):
            return "PAPER";
            break;
    }
}

function getHumanChoice() {
    let userInput = prompt("Enter in your choice");
    return userInput.toUpperCase();
}

function playGame(){
    let humanScore = 0
    ,computerScore = 0;

function playRound(humanChoice,computerChoice) {
    switch(true) {
        case (humanChoice == computerChoice):
            console.log("Tie!");
            break;
        case (humanChoice == "ROCK" && computerChoice == "PAPER"):
            console.log("You lose!");
            computerScore += 1;
            break;
        case (humanChoice == "SCISSORS" && computerChoice == "PAPER"):
            console.log("You WIN!");
            humanScore += 1;
            break;
        case (humanChoice == "PAPER" && computerChoice == "ROCK"):
            console.log("You WIN!");
            humanScore += 1;
            break;
        case (humanChoice == "PAPER" && computerChoice == "SCISSORS"):
            console.log("You lose!");
            computerScore += 1;
            break;
        case (humanChoice == "SCISSORS" && computerChoice == "ROCK"):
            console.log("You lose!");
            computerScore += 1;
            break;
        case (humanChoice == "ROCK" && computerChoice == "SCISSORS"):
            console.log("You WIN!");
            humanScore += 1;
            break;
        default:
            console.log("None");
    }
}

    for(let i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice(), computerSelection = getComputerChoice();    
        playRound(humanSelection,computerSelection);
    }

    return {humanScore,computerScore}
}

const result = playGame();
const resultsDiv = document.getElementById("results");
const scoreP = document.createElement("p");
scoreP.textContent = `Final Human Score: ${result.humanScore} | Final Computer Score: ${result.computerScore}`;
resultsDiv.appendChild(scoreP);  