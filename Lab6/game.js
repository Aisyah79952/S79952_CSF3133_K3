// Global state variables to track game progress
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = []; // Stores "Win", "Lose", or "Draw" for each round

// Validates player name, initializes the session, and displays start time
function startGame() {
  let nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Game started on: " + new Date();
}

// Randomly selects and returns "rock", "paper", or "scissors"
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Executes a single round of Rock, Paper, Scissors
function playRound(playerChoice) {
  // Prevent playing before clicking Start Game
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  let computerChoice = getComputerChoice();
  let roundResult = "";
  let resultElement = document.getElementById("result");

  // Update player and computer images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Determine the outcome of the round
  if (playerChoice === computerChoice) {
    roundResult = "Draw";
    draws++;
    resultElement.innerHTML = "It's a Draw! Both chose " + playerChoice + ".";
    resultElement.style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    roundResult = "Win";
    wins++;
    resultElement.innerHTML = "You Win! " + playerChoice + " beats " + computerChoice + ".";
    resultElement.style.color = "green";
  } else {
    roundResult = "Lose";
    losses++;
    resultElement.innerHTML = "You Lose! " + computerChoice + " beats " + playerChoice + ".";
    resultElement.style.color = "red";
  }

  // Record result and update scoreboard counters
  results.push(roundResult);
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Append a new row to the history table
  let roundNumber = results.length;
  let newRow = "<tr>" +
                 "<td>" + roundNumber + "</td>" +
                 "<td>" + playerChoice + "</td>" +
                 "<td>" + computerChoice + "</td>" +
                 "<td>" + roundResult + "</td>" +
               "</tr>";
  document.getElementById("historyBody").innerHTML += newRow;
}

// Loops through the results array to calculate total rounds and win percentage
function showSummary() {
  if (results.length === 0) {
    document.getElementById("summary").innerHTML = "No rounds played yet.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  let winPercentage = Math.round((winCount / results.length) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + results.length + " rounds and won " + winPercentage + "%.";
}

// Resets all scores, arrays, and UI elements back to their initial state
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
  document.getElementById("playerImg").src = "rock.png";
  document.getElementById("computerImg").src = "rock.png";
}