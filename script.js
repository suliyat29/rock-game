function startGame() {
      let playGame = true;

      while (playGame) {
        const playerChoice = prompt("Enter rock, paper, or scissors:");

        if (playerChoice === null) {
          alert("Game cancelled.");
          return;
        }

        const playerOne = playerChoice.trim().toLowerCase();

        if (
          playerOne === "rock" ||
          playerOne === "paper" ||
          playerOne === "scissors"
        ) {
          const rpsArray = ["rock", "paper", "scissors"];
          const computer =
            rpsArray[Math.floor(Math.random() * 3)];

          let result;

          if (playerOne === computer) {
            result = "It's a tie!";
          } else if (
            (playerOne === "rock" && computer === "scissors") ||
            (playerOne === "paper" && computer === "rock") ||
            (playerOne === "scissors" && computer === "paper")
          ) {
            result = "You win!";
          } else {
            result = "Computer wins!";
          }

          alert(
            `You chose: ${playerOne}\nComputer chose: ${computer}\n\n${result}`
          );

          playGame = confirm("Play again?");
        } else {
          alert("Invalid input. Please enter rock, paper, or scissors.");
        }
      }
    }