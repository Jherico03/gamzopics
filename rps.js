const computer = document.querySelector(".computer img");
const player = document.querySelector(".player img");
const computerPoints = document.querySelector(".computerPoints");
const playerPoints = document.querySelector(".playerPoints");
const options = document.querySelectorAll(".options button");
const userBalanceDisplay = document.getElementById("userBalance"); // Changed to userBalance
const betInput = document.getElementById("betAmount");
const notification = document.getElementById("notification");
const multiplierTable = document.getElementById("multiplierTable");

let userBalance = 100;  // Changed to userBalance
let playerWins = 0;
let computerWins = 0;
let loseStreak = 0;

const multiplier = 1; // Default multiplier for first win

// Update multipliers in real-time
function updateMultiplierTable() {
  document.getElementById("firstWinMultiplier").textContent = playerWins === 1 ? '2x' : '1x';
  document.getElementById("consecutiveWinMultiplier").textContent = playerWins >= 2 ? '3x' : '2x';
  document.getElementById("loseStreakMultiplier").textContent = loseStreak >= 2 ? '0.5x' : '1x';
}

options.forEach((option) => {
  option.addEventListener("click", () => {
    const bet = parseInt(betInput.value);
    if (isNaN(bet) || bet <= 0 || bet > userBalance) {  // Changed to userBalance
      alert("Enter a valid bet amount (within your balance).");
      return;
    }

    computer.classList.add("shakeComputer");
    player.classList.add("shakePlayer");

    setTimeout(() => {
      computer.classList.remove("shakeComputer");
      player.classList.remove("shakePlayer");

      player.src = "./" + option.innerHTML + "Player.png";

      const choice = ["STONE", "PAPER", "SCISSORS"];
      let arrayNo = Math.floor(Math.random() * 3);
      let computerChoice = choice[arrayNo];
      computer.src = "./" + computerChoice + "Computer.png";

      let cPoints = parseInt(computerPoints.innerHTML);
      let pPoints = parseInt(playerPoints.innerHTML);

      let result = ""; // win, lose, draw

      if (option.innerHTML === computerChoice) {
        result = "draw";
        notification.textContent = "DRAW! Your bet is refunded.";
        notification.style.display = "block"; // Show draw notification
      } else if (
        (option.innerHTML === "STONE" && computerChoice === "SCISSORS") ||
        (option.innerHTML === "PAPER" && computerChoice === "STONE") ||
        (option.innerHTML === "SCISSORS" && computerChoice === "PAPER")
      ) {
        result = "win";
        playerPoints.innerHTML = pPoints + 1;
        playerWins++;
        loseStreak = 0; // reset lose streak
        notification.textContent = "YOU WIN!";
        notification.style.display = "block"; // Show win notification
      } else {
        result = "lose";
        computerPoints.innerHTML = cPoints + 1;
        computerWins++;
        loseStreak++;
        playerWins = 0; // reset win streak
        notification.textContent = "YOU LOSE!";
        notification.style.display = "block"; // Show loss notification
      }

      // Apply multipliers based on the result
      let finalMultiplier = 1;

      // Apply win multiplier
      if (result === "win") {
        if (playerWins === 1) finalMultiplier = 2; // First win multiplier
        if (playerWins >= 2) finalMultiplier = 3; // Consecutive win multiplier
      }

      // Apply lose streak multiplier
      if (result === "lose" && loseStreak >= 2) {
        finalMultiplier = 0.5; // Lose streak multiplier
      }

      // Betting outcome
      if (result === "win") {
        userBalance += bet * finalMultiplier; // Changed to userBalance
      } else if (result === "lose") {
        userBalance -= bet;
      } else if (result === "draw") {
        userBalance += bet; // Refund the bet for a draw
      } // draw = money back

      userBalanceDisplay.textContent = userBalance; // Changed to userBalanceDisplay

      updateMultiplierTable(); // Update the multiplier table dynamically

      if (userBalance <= 0) { // Changed to userBalance
        alert("You ran out of money! Game over.");
        userBalance = 100;  // Reset userBalance
        userBalanceDisplay.textContent = userBalance;  // Update display
        computerPoints.innerHTML = 0;
        playerPoints.innerHTML = 0;
      }
    }, 900);
  });
});

document.getElementById("quitButton").addEventListener("click", function () {
  const confirmQuit = confirm("Are you sure you want to quit?");
  if (confirmQuit) {
    window.location.href = "userdashboard.html"; // change this to your main menu or exit URL
  }
});
