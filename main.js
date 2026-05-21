function play(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById("playerChoice").innerText =
    "You chose: " + playerChoice;

  document.getElementById("computerChoice").innerText =
    "Computer chose: " + computerChoice;

  let result = "";

  if (playerChoice === computerChoice) {
    result = "Draw 🤝";
  } 
  else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You Win 🎉";
  } 
  else {
    result = "You Lose 😢";
  }

  document.getElementById("finalResult").innerText = result;
}