import readline from "readline/promises";
const rl = readline.createInterface({
   input: process.stdin,
   output: process.stdout,
});

console.log("Number Guessing Game");
console.log("I'm thinking of a number between 1 and 100. Can you guess it?\n");

const secretNumber = Math.floor(Math.random() * 100) + 1;

let guess;

while (guess !== secretNumber){
  const answer = await rl.question("Your guess: ");
  guess = Number(answer);

  if(Number.isNaN(guess) || guess < 1 || guess > 100) {
    console.log("Please enter a number between 1 and 100");
    continue;
  }

  if (guess < secretNumber) {
    console.log("Higher!")
  } else if (guess > secretNumber) {
    console.log("Lower!");
  } else {
    console.log("Correct! You got it!");
  }
}

rl.close();
