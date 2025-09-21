/*1. Write a program that takes a character (number or string) 
in a variable & checks whether the given input is a 
number, uppercase letter or lower case letter. (Hint: ASCII 
codes:- A=65, Z=90, a=97, z=122)*/


var char = prompt("Enter a character (number or letter):");

if (!isNaN(char)) {
  alert("It is a number");
} else {
  var code = char.charCodeAt(0);

  if (code >= 65 && code <= 90) {
    alert("It is an uppercase letter");
  } else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter");
  } else {
    alert("It is not a number or a letter");
  }
}



// . Write a JavaScript program that accept two integers and
// display the larger. Also show if the two integers are equal.

var num1 = parseInt(prompt("Enter first integer:"));
var num2 = parseInt(prompt("Enter second integer:"));

if (num1 > num2) {
  alert("The larger number is: " + num1);
} else if (num2 > num1) {
  alert("The larger number is: " + num2);
} else {
  alert("Both numbers are equal: " + num1);
}


// Write a program that takes input a number from user & 
// state whether the number is positive, negative or zero

var number = parseInt(prompt("Enter a number:"));

if (number > 0) {
  alert("The number is positive");
} else if (number < 0) {
  alert("The number is negative");
} else {
  alert("The number is zero");
}


// . Write a program that takes a character (i.e. string of 
// length 1) and returns true if it is a vowel, false otherwise

var ch = prompt("Enter a single character:").toLowerCase();

if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
  alert("true (it is a vowel)");
} else {
  alert("false (not a vowel)");
}


// Write a program that
// a. Store correct password in a JS variable.
// b. Asks user to enter his/her password
// c. Validate the two passwords:
// i. Check if user has entered password. If not, then 
// give message “ Please enter your password”
// ii. Check if both passwords are same. If they are 
// same, show message “Correct! The password you 
// entered matches the original password”. Show 
// “Incorrect password” otherwise.

var correctPassword = "12345";   // stored password
var userPassword = prompt("Enter your password:");

if (!userPassword) {
  alert("Please enter your password");
} else if (userPassword === correctPassword) {
  alert("Correct! The password you entered matches the original password");
} else {
  alert("Incorrect password");
}


// This if/else statement does not work. Try to fix it:
 var greeting;
 var hour = 13;
 if (hour < 18) {
 greeting = "Good day";}
 else{
 greeting = "Good evening";
 }



//  Write a program that takes time as input from user in 24 
// hours clock format like: 1900 = 7pm. Implement the 
// following case using if, else & else if statements

var time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900 for 7PM):"));

if (time >= 0 && time < 1200) {
  alert("Good Morning!");
} 
else if (time >= 1200 && time < 1700) {
  alert("Good Afternoon!");
} 
else if (time >= 1700 && time < 2100) {
  alert("Good Evening!");
} 
else if (time >= 2100 && time <= 2359) {
  alert("Good Night!");
} 
else {
  alert("Invalid time entered!");
}
