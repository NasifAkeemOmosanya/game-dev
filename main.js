const randomNumber = Math.floor(Math.random() * 100) + 1;

const guesses = document.querySelector(".guesses");

const lastResult = document.querySelector(".finalResult");

const lowOrHighGuess = document.querySelector(".lowOrHighGuess");

const guessSubmit = document.querySelector(".guessSubmit");

const guessField = document.querySelector(".guessField");

var guessCount = 1;
var resetButton;