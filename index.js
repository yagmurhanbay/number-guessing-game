import readline from "readline/promises";
const rl = readline.createInterface({
   input: process.stdin,
   output: process.stdout,
});

console.log("Number Guessing Game");
console.log("I'm thinking of a number between 1 and 100. Can you guess it?\n");

const secretNumber = Math.floor(Math.random() * 100) + 1;

const answer = await rl.question("Your guess: ");
const guess = Number(answer);

if (guess === secretNumber) {
  console.log("Correct! You got it!");      
} else {
    console.log(`Wrong. The number was ${secretNumber}`);
}

rl.close();