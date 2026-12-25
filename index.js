import readline from "readline/promises";
import chalk from "chalk";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

class Game {
  constructor(min = 1, max = 100) {
    this.min = min;
    this.max = max;
    this.secretNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    this.attempts = 0;
  }

  isValid(guess) {
    return !Number.isNaN(guess) && guess >= this.min && guess <= this.max;
  }

  check(guess) {
    this.attempts++;
    if (guess < this.secretNumber) return "higher";
    if (guess > this.secretNumber) return "lower";
    return "correct";
  }
}

async function playGame() {
  const game = new Game();
  console.log(chalk.cyan(`\nI'm thinking of a number between ${game.min} and ${game.max}.`));

  while (true) {
    const answer = await rl.question(chalk.bold("Your guess: "));
    const guess = Number(answer);

    if (!game.isValid(guess)) {
      console.log(chalk.yellow(`⚠️  Please enter a number between ${game.min} and ${game.max}.`));
      continue;
    }

    const result = game.check(guess);

    if (result === "higher") {
      console.log(chalk.blue("⬆️  Higher!"));
    } else if (result === "lower") {
      console.log(chalk.magenta("⬇️  Lower!"));
    } else {
      console.log(chalk.green.bold(`🎉 Correct! You found it in ${game.attempts} attempts.`));
      break;
    }
  }
}

console.log(chalk.bold.cyan("🎯 Number Guessing Game"));

let playAgain = true;

while (playAgain) {
  await playGame();
  const answer = await rl.question("\nPlay again? (y/n): ");
  playAgain = answer.toLowerCase() === "y";
}

console.log(chalk.gray("👋 Thanks for playing!"));
rl.close();