// import readline sync
const readline = require('readline-sync');

// prompt user to input a string
const stringText = readline.question("Enter a string:");

// prompt user to enter index number, ensuring it is an integer
const indexNumber = readline.questionInt("Enter index number to get character at that position:");

// check to see if number is within the length of the string. if yes, print the index using bracket notation. if no, print invalid.
if (indexNumber >= 0 && indexNumber < stringText.length) {
  const character = stringText[indexNumber];
  console.log('The character at index ${indexNumber} is ${character}');
}
else {
  console.log('Invalid index. Please enter a number within the string length');
}
