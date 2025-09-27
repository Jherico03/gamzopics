//pre-loader
window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");
  preloader.classList.add("preload-finish");
});
//this function triggers when you click play
function StartGame() {
  Showball();
  // setTimeout(Showball,);
  setTimeout(shuffling, 7000);
}

//this function lifts the thimbles
function thimbleup(x) {
  x.classList.add("thimbleup");
}

//this function puts the thimble down
function thimbledown(x) {
  x.classList.remove("thimbleup");
}

//this function selects one thimble at random and positions the ball under it and lifts it at the beginning
function Showball() {
  document.getElementById("Playbutton").style.pointerEvents = "none";
  let rand = getRandNum();
  let thimb = document.getElementById(`Cup${rand}`);

  document
    .getElementById("thimble_ball")
    .setAttribute("Class", `thimble_ball_position-${rand}`);
  thimb.classList.add("thimbleup");

  setTimeout(function () {
    thimb.classList.remove("thimbleup");
  }, 4000);
  setTimeout(function () {
    document
      .getElementById("thimble_ball")
      .classList.remove(`thimble_ball_position-${rand}`);
  }, 4500);
}

//this function resets the class of all the thimbles to default
function resetthimbclass() {
  document
    .getElementById("Cup0")
    .setAttribute("Class", "sewing_thimble thimble-0");
  document
    .getElementById("Cup1")
    .setAttribute("Class", "sewing_thimble thimble-1");
  document
    .getElementById("Cup2")
    .setAttribute("Class", "sewing_thimble thimble-2");
}

//this functions picks a random integer from 0-2
function getRandNum() {
  let random = Math.floor(Math.random() * 3);
  return random;
}

//this functions runs pickrandcups function after every 0.5secons
function shuffling() {
  mix = setInterval(PickRandCups, 500);
}

let mix;

let shufflecounter = 0;

//this function interchanges the classes of two thimbles
function PickRandCups() {
  let Cone = getRandNum();
  let Ctwo = getRandNum();

  if (Cone != Ctwo) {
    let Cupone = document.getElementById(`Cup${Cone}`);
    let Cuptwo = document.getElementById(`Cup${Ctwo}`);

    let CuponeClass = Cupone.getAttribute("class");
    let CuptwoClass = Cuptwo.getAttribute("class");

    Cupone.setAttribute("Class", CuptwoClass);
    Cuptwo.setAttribute("Class", CuponeClass);

    shufflecounter = shufflecounter + 1;

    if (shufflecounter > 15) {
      clearInterval(mix);
      resetthimbclass();
      removedisabled();
      shufflecounter = 0;
      //  setTimeout(resetthimbclass,7500);
    }
  } else {
    PickRandCups();
  }
}

//this function removes the disabled attribute from all thimbles
function removedisabled() {
  let removedis = document.getElementsByClassName("sewing_thimble");
  for (var i = 0; i < removedis.length; i++) {
    removedis[i].removeAttribute("disabled");
  }
}

// this function adds the disabled attribute from all thimbles
function adddisabled() {
  let addis = document.getElementsByClassName("sewing_thimble");
  for (var i = 0; i < addis.length; i++) {
    addis[i].setAttribute("disabled", "disabled");
  }
}

// This function triggers when you click on a thimble
function selectthimble(x) {
  adddisabled();
  let rand = getRandNum();
  let winningthimble = document.getElementById(`Cup${rand}`);
  let selectedthimble = document.getElementById(`${x}`);
  let ballpos = document.getElementById("thimble_ball");
  ballpos.setAttribute("Class", `thimble_ball_position-${rand}`); //set the ball position tunder the selected thimble
  selectedthimble.classList.add("thimbleup"); //lift the selected thimble up

  setTimeout(function () {
    if (winningthimble != selectedthimble) {
      setTimeout(function () {
        selectedthimble.classList.remove("thimbleup");
      }, 2000); //bring the selected thimble down after 2 secs
      setTimeout(function () {
        winningthimble.classList.remove("thimbleup");
      }, 2500); //bring the winning thimble down after 2.5secs
      alert("Try Again");
      document.getElementById("Playbutton").style.pointerEvents = "all"; //make the play button clickable again
    } else if ((winningthimble = selectedthimble)) {
      alert("You Won");
      setTimeout(function () {
        selectedthimble.classList.remove("thimbleup");
      }, 2000); //bring the selected thimble down after 2 secs
      setTimeout(function () {
        winningthimble.classList.remove("thimbleup");
      }, 2500); //bring the winning thimble down after 2.5secs
      document.getElementById("Playbutton").style.pointerEvents = "all"; //make the play button clickable again
    }
  }, 3500);
}

let balance = 100; // Starting balance

// Updates the balance display
function updateBalance() {
  document.getElementById("balance").textContent = balance;
}

// Starts the game, handles the betting process
function StartGame() {
  let betAmount = parseInt(document.getElementById("betAmount").value);

  // Check if the bet amount is valid
  if (![10, 20, 50, 100].includes(betAmount)) {
    showNotification('INVALID BET AMOUNT!', 'loss');
    return;
  }

  // Check if the user has enough balance to make the bet
  if (betAmount > balance) {
    showNotification("You don't have enough balance to place that bet!", 'loss');
    return;
  }

  // Deduct the bet amount from the balance
  balance -= betAmount;
  updateBalance();

  // Continue the game logic
  Showball();
  setTimeout(shuffling, 7000);
}

// Function to show notifications
function showNotification(message, type) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.classList.add('show', type);
  setTimeout(() => {
    notification.classList.remove('show');
  }, 2000);
}

let winningCup = null; // <-- stores the correct cup

// this function selects one thimble at random and positions the ball under it and lifts it at the beginning
function Showball() {
  document.getElementById("Playbutton").style.pointerEvents = "none";

  winningCup = getRandNum(); // store the correct answer here
  let thimb = document.getElementById(`Cup${winningCup}`);

  document
    .getElementById("thimble_ball")
    .setAttribute("Class", `thimble_ball_position-${winningCup}`);
  thimb.classList.add("thimbleup");

  setTimeout(function () {
    thimb.classList.remove("thimbleup");
  }, 4000);
  setTimeout(function () {
    document
      .getElementById("thimble_ball")
      .classList.remove(`thimble_ball_position-${winningCup}`);
  }, 4500);
}


// Function to select a thimble and determine win/loss
function selectthimble(x) {
  adddisabled();
  let selectedthimble = document.getElementById(`${x}`);
  let ballpos = document.getElementById("thimble_ball");

  ballpos.setAttribute("Class", `thimble_ball_position-${winningCup}`);
  selectedthimble.classList.add("thimbleup");

  setTimeout(function () {
    if (selectedthimble.id !== `Cup${winningCup}`) {
      setTimeout(function () {
        selectedthimble.classList.remove("thimbleup");
      }, 2000);
      setTimeout(function () {
        document.getElementById(`Cup${winningCup}`).classList.remove("thimbleup");
      }, 2500);
      showNotification("Try Again", "loss");
      document.getElementById("Playbutton").style.pointerEvents = "all";
    } else {
      showNotification("You Won!", "win");
      setTimeout(function () {
        selectedthimble.classList.remove("thimbleup");
      }, 2000);
      setTimeout(function () {
        document.getElementById(`Cup${winningCup}`).classList.remove("thimbleup");
      }, 2500);

      // Payout
      let betAmount = parseInt(document.getElementById("betAmount").value);
      let multiplier = {
        10: 1.5,
        20: 2.0,
        50: 2.5,
        100: 3.0
      }[betAmount];

      balance += betAmount * multiplier;
      updateBalance();

      document.getElementById("Playbutton").style.pointerEvents = "all";
    }
  }, 3500);
}

function quitGame() {
    const confirmQuit = confirm("Are you sure you want to quit?");
    if (confirmQuit) {
      window.location.href = 'userdashboard.html';
    }
}
 