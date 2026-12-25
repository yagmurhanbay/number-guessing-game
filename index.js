import readline from "readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function playGame() {
  const secretNumber = Math.floor(Math.random() * 100) + 1;
  let guess;
  let attempts = 0;

  console.log("\nI'm thinking of a number between 1 and 100.");

  while (guess !== secretNumber) {
    const answer = await rl.question("Your guess: ");
    guess = Number(answer);

    if (Number.isNaN(guess) || guess < 1 || guess > 100) {
      console.log("⚠️  Please enter a number between 1 and 100.");
      continue;
    }

    attempts++;

    if (guess < secretNumber) {
      console.log("⬆️  Higher!");
    } else if (guess > secretNumber) {
      console.log("⬇️  Lower!");
    } else {
      console.log(`🎉 Correct! You found it in ${attempts} attempts.`);
    }
  }
}

console.log("🎯 Number Guessing Game");

let playAgain = true;

while (playAgain) {
  await playGame();
  const answer = await rl.question("\nPlay again? (y/n): ");
  playAgain = answer.toLowerCase() === "y";
}

console.log("👋 Thanks for playing!");
rl.close();