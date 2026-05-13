function playGame(userinput) {
    const computerChoice = getComputerChoice();
    const result = playRound(userinput, computerChoice);
    displayResult(result);
    displayimage(userinput, computerChoice);
}

function defaultDisplay() {
    const playerDisplay = document.getElementById('PlayerImage').innerHTML = `<img src="images/hand.png" alt="default">`;
    const computerDisplay = document.getElementById('ComputerImage').innerHTML = `<img src="images/hand.png" alt="default">`;
}

function displayResult(result) {
    const playerDisplay = document.getElementById('playerDisplay');
    const computerDisplay = document.getElementById('ComputerDisplay');
    document.getElementById('resultDisplay').textContent = result;
}

function displayimage(playerSelection, computerSelection) {
    document.getElementById('PlayerImage').innerHTML = `<img src="images/${playerSelection}.png" alt="${playerSelection}">`;
    document.getElementById('ComputerImage').innerHTML = `<img src="images/${computerSelection}.png" alt="${computerSelection}">`;
}

function getComputerChoice(){
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        // tie
        return 'It\'s a tie!';
    }
    else if (playerSelection === 'rock' && computerSelection === 'paper') {
    // player loses
        return 'You lose! Paper beats Rock';
    }
    else if (playerSelection === 'rock' && computerSelection === 'scissors') {
    // player wins
        return 'You win! Rock beats Scissors';
    }
    else if (playerSelection === 'paper' && computerSelection === 'rock') {
    // player wins
        return 'You win! Paper beats Rock';
    }
    else if (playerSelection === 'paper' && computerSelection === 'scissors') {
    // player loses
        return 'You lose! Scissors beats Paper';
    }
    else if (playerSelection === 'scissors' && computerSelection === 'rock') {
    // player loses    
        return 'You lose! Rock beats Scissors';
    }
    else if (playerSelection === 'scissors' && computerSelection === 'paper') {
    // player wins
        return 'You win! Scissors beats Paper';
    }
}
