

// ASSIGNMENT 21-25 (STRING METHODS)



// Q1
/*
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName + " " + lastName;

alert("Hello " + fullName);
*/


// Q2
/*
var phone = prompt("Enter your favorite mobile phone model:");

console.log("My favorite phone is: " + phone);
console.log("Length of string: " + phone.length);
*/


// Q3
/*
var word = "Pakistani";

console.log("String: " + word);
console.log("Index of 'n': " + word.indexOf("n"));
*/


// Q4
/*
var word = "Hello World";

console.log("String: " + word);
console.log("Last index of 'l': " + word.lastIndexOf("l"));
*/


// Q5
/*
var word = "Pakistani";

console.log("String: " + word);
console.log("Character at index 3: " + word.charAt(3));
*/


// Q6
/*
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName.concat(" ", lastName);

alert("Hello " + fullName);
*/


// Q7
/*
var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

console.log("City: " + city);
console.log("After replacement: " + newCity);
*/


// Q8
/*
var message = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = message.replace(/and/g, "&");

console.log(newMessage);
*/


// Q9
/*
var value = "472";

var number = Number(value);

console.log("Value: " + value);
console.log("Type: " + typeof value);

console.log("Value: " + number);
console.log("Type: " + typeof number);
*/


// Q10
/*
var userInput = prompt("Enter any word:");

var upperCase = userInput.toUpperCase();

console.log("User input: " + userInput);
console.log("Upper case: " + upperCase);
*/


// Q11
/*
var userInput = prompt("Enter a word:");

var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

console.log("User input: " + userInput);
console.log("Title case: " + titleCase);
*/


// Q12
/*
var num = 35.36;

var numString = num.toString();

var result = numString.replace(".", "");

console.log("Number: " + num);
console.log("Result: " + result);
*/


// Q13
/*
var username = prompt("Enter your username:");

if (
    username.indexOf("@") !== -1 ||
    username.indexOf(".") !== -1 ||
    username.indexOf(",") !== -1 ||
    username.indexOf("!") !== -1
) {
    alert("Please enter a valid username");
}
else {
    alert("Your username is " + username);
}
*/


// Q14
/*
var foods = ["cake", "apple pie", "cookie", "chips", "patties"];

var userFood = prompt("Welcome to ABC Bakery. What do you want to order?");

var searchFood = userFood.toLowerCase();

var found = false;

for (var i = 0; i < foods.length; i++) {

    if (foods[i].toLowerCase() === searchFood) {

        found = true;

        console.log(userFood + " is available at index " + i + " in our bakery.");

        break;
    }
}

if (found === false) {

    console.log("We are sorry. " + userFood + " is not available in our bakery.");
}
*/


// Q15
/*
var password = prompt("Enter your password:");

var hasLetter = false;
var hasNumber = false;
var startsWithNumber = false;

if (password.length > 0) {

    var firstCode = password.charCodeAt(0);

    if (firstCode >= 48 && firstCode <= 57) {
        startsWithNumber = true;
    }
}

for (var i = 0; i < password.length; i++) {

    var code = password.charCodeAt(i);

    if (
        (code >= 65 && code <= 90) ||
        (code >= 97 && code <= 122)
    ) {
        hasLetter = true;
    }

    if (code >= 48 && code <= 57) {
        hasNumber = true;
    }
}

if (
    password.length < 6 ||
    startsWithNumber ||
    hasLetter === false ||
    hasNumber === false
) {
    alert("Please enter a valid password");
}
else {
    alert("Your password is valid");
}
*/


// Q16
/*
var university = "University of Karachi";

var universityArray = university.split(" ");

for (var i = 0; i < universityArray.length; i++) {

    console.log(universityArray[i]);
}
*/


// Q17
/*
var userInput = prompt("Enter any word:");

var lastCharacter = userInput.charAt(userInput.length - 1);

console.log("User input: " + userInput);
console.log("Last character of input: " + lastCharacter);
*/


// Q18
/*
var text = "The quick brown fox jumps over the lazy dog";

var words = text.toLowerCase().split(" ");

var count = 0;

for (var i = 0; i < words.length; i++) {

    if (words[i] === "the") {
        count++;
    }
}

console.log("Text: " + text);

console.log("There are " + count + " occurrence(s) of word 'the'");
*/



// ASSIGNMENT 26-30 (MATH METHODS)



// Q1
/*
var number = parseFloat(prompt("Enter a positive number:"));

console.log("Number: " + number);

console.log("Round off value: " + Math.round(number));

console.log("Floor value: " + Math.floor(number));

console.log("Ceil value: " + Math.ceil(number));
*/


// Q2
/*
var number = parseFloat(prompt("Enter a negative floating point number:"));

console.log("Number: " + number);

console.log("Round off value: " + Math.round(number));

console.log("Floor value: " + Math.floor(number));

console.log("Ceil value: " + Math.ceil(number));
*/


// Q3
/*
var number = parseFloat(prompt("Enter a number:"));

console.log("The absolute value of " + number + " is " + Math.abs(number));
*/


// Q4
/*
var dice = Math.floor(Math.random() * 6) + 1;

console.log("Random dice value: " + dice);
*/


// Q5
/*
var coin = Math.floor(Math.random() * 2) + 1;

console.log(coin);

if (coin === 1) {

    console.log("Random coin value: Tails");
}
else {

    console.log("Random coin value: Heads");
}
*/


// Q6
/*
var randomNumber = Math.floor(Math.random() * 100) + 1;

console.log("Random number between 1 and 100: " + randomNumber);
*/


// Q7
/*
var weightInput = prompt("Enter your weight in kilograms:");

var weight = parseFloat(weightInput);

console.log("The weight of user is " + weight + " kilograms");
*/


// Q8
/*
var secretNumber = Math.floor(Math.random() * 10) + 1;

var userGuess = Number(prompt("Enter a number between 1 and 10:"));

if (userGuess === secretNumber) {

    alert("Congratulations! You guessed the correct number.");
}
else {

    alert("Try again! The secret number was " + secretNumber);
}
*/


//
// ASSIGNMENT 31-34 (DATE METHODS)
// 


// Q1
// Display current date and time

/*
var currentDate = new Date();

console.log(currentDate);
*/


// Q2
// Display current month in words

/*
var monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

var currentDate = new Date();

var currentMonth = currentDate.getMonth();

alert("Current month: " + monthNames[currentMonth]);
*/


// Q3
// Display first three letters of current day

/*
var dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

var currentDate = new Date();

var currentDay = currentDate.getDay();

var day = dayNames[currentDay];

alert("Today is " + day.slice(0, 3));
*/


// Q4
// Check if today is Saturday or Sunday

/*
var currentDate = new Date();

var currentDay = currentDate.getDay();

if (currentDay === 0 || currentDay === 6) {

    console.log("It's Fun day");

}
*/


// Q5
// Check first fifteen days or last days of month

/*
var currentDate = new Date();

var todayDate = currentDate.getDate();

if (todayDate < 16) {

    console.log("First fifteen days of the month");

}
else {

    console.log("Last days of the month");

}
*/


// Q6
// Minutes passed since January 1, 1970

/*
var currentDate = new Date();

var elapsedMinutes = currentDate.getTime() / (1000 * 60);

console.log("Current Date: " + currentDate);

console.log("Elapsed minutes since January 1, 1970: " + elapsedMinutes);
*/


// Q7
// Check AM or PM

/*
var currentDate = new Date();

var currentHour = currentDate.getHours();

if (currentHour < 12) {

    alert("It's AM");

}
else {

    alert("It's PM");

}
*/


// Q8
// Create date object for last day of 2020

/*
var laterDate = new Date(2020, 11, 31);

console.log("Later date: " + laterDate);
*/


// Q9
// Days passed since 1st Ramadan 2015

/*
var ramadanDate = new Date("June 18, 2015");

var currentDate = new Date();

var difference = currentDate.getTime() - ramadanDate.getTime();

var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));

alert(daysPassed + " days have passed since 1st Ramadan, 2015");
*/


// Q10
// Seconds elapsed since beginning of 2015

/*
var currentDate = new Date();

var beginningOf2015 = new Date("January 1, 2015");

var difference = currentDate.getTime() - beginningOf2015.getTime();

var seconds = Math.floor(difference / 1000);

console.log("On reference date " + currentDate + ", ");

console.log(seconds + " seconds had passed since beginning of 2015");
*/


// Q11
// Display date and time one hour ago

/*
var currentDate = new Date();

var oneHourAgo = new Date();

oneHourAgo.setHours(currentDate.getHours() - 1);

console.log("Current date: " + currentDate);

console.log("1 hour ago, it was " + oneHourAgo);
*/


// Q12
// Display date 100 years back

/*
var currentDate = new Date();

var oldDate = new Date();

oldDate.setFullYear(currentDate.getFullYear() - 100);

alert("Current date: " + currentDate);

alert("100 years back, it was " + oldDate);
*/


// Q13
// Ask user age and calculate birth year

/*
var age = prompt("Enter your age:");

var currentDate = new Date();

var currentYear = currentDate.getFullYear();

var birthYear = currentYear - age;

console.log("Your age is " + age);

console.log("Your birth year is " + birthYear);
*/


// Q14
// Generate K-Electric Bill

/*
var customerName = prompt("Enter customer name:");

var units = Number(prompt("Enter number of units:"));

var chargesPerUnit = Number(prompt("Enter charges per unit:"));

var latePaymentSurcharge = Number(prompt("Enter late payment surcharge:"));

var currentDate = new Date();

var monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

var currentMonth = monthNames[currentDate.getMonth()];

var netAmount = units * chargesPerUnit;

var grossAmount = netAmount + latePaymentSurcharge;

console.log("K-Electric Bill");

console.log("Customer Name: " + customerName);

console.log("Month: " + currentMonth);

console.log("Number of units: " + units);

console.log("Charges per unit: " + chargesPerUnit.toFixed(2));

console.log("Net Amount Payable (within Due Date): " + netAmount.toFixed(2));

console.log("Late Payment Surcharge: " + latePaymentSurcharge.toFixed(2));

console.log("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));
*/

// ASSIGNMENT 35-38
// JAVASCRIPT FUNCTIONS


/* Q1
function showDateTime() {
    var currentDate = new Date();
    console.log(currentDate);
}

showDateTime();
*/


/* Q2
function greetUser(firstName, lastName) {
    var fullName = firstName + " " + lastName;
    alert("Hello " + fullName);
}

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

greetUser(firstName, lastName);
*/


/* Q3
function addNumbers(num1, num2) {
    return num1 + num2;
}

var number1 = +prompt("Enter first number:");
var number2 = +prompt("Enter second number:");

var sum = addNumbers(number1, number2);

console.log("Sum: " + sum);
*/


/* Q4
function calculator(num1, num2, operator) {

    if (operator === "+") {
        return num1 + num2;
    }

    else if (operator === "-") {
        return num1 - num2;
    }

    else if (operator === "*") {
        return num1 * num2;
    }

    else if (operator === "/") {
        return num1 / num2;
    }

    else if (operator === "%") {
        return num1 % num2;
    }

    else {
        return "Invalid Operator";
    }
}

var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operator = prompt("Enter operator:");

console.log(calculator(num1, num2, operator));
*/


/* Q5
function square(number) {
    return number * number;
}

var number = +prompt("Enter a number:");

console.log("Square: " + square(number));
*/


/* Q6
function factorial(number) {

    var result = 1;

    for (var i = 1; i <= number; i++) {
        result = result * i;
    }

    return result;
}

var number = +prompt("Enter a number:");

console.log("Factorial: " + factorial(number));
*/


/* Q7
function counting(start, end) {

    for (var i = start; i <= end; i++) {
        console.log(i);
    }

}

var start = +prompt("Enter starting number:");
var end = +prompt("Enter ending number:");

counting(start, end);
*/


/* Q8
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(number) {
        return number * number;
    }

    var baseSquare = calculateSquare(base);
    var perpendicularSquare = calculateSquare(perpendicular);

    var hypotenuse = Math.sqrt(baseSquare + perpendicularSquare);

    return hypotenuse;
}

var base = +prompt("Enter base:");
var perpendicular = +prompt("Enter perpendicular:");

console.log(calculateHypotenuse(base, perpendicular));
*/


/* Q9
function calculateArea(width, height) {
    return width * height;
}

// Arguments as values

console.log(calculateArea(10, 20));

// Arguments as variables

var width = 15;
var height = 25;

console.log(calculateArea(width, height));
*/


/* Q10
function checkPalindrome(str) {

    var reverseString = str.split("").reverse().join("");

    if (str === reverseString) {
        return "Palindrome";
    }

    else {
        return "Not a Palindrome";
    }

}

var word = prompt("Enter a word:");

console.log(checkPalindrome(word));
*/


/* Q11
function capitalizeWords(str) {

    var words = str.split(" ");

    for (var i = 0; i < words.length; i++) {

        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);

    }

    return words.join(" ");
}

var sentence = "the quick brown fox";

console.log(capitalizeWords(sentence));
*/


/* Q12
function findLongestWord(str) {

    var words = str.split(" ");
    var longestWord = "";

    for (var i = 0; i < words.length; i++) {

        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }

    }

    return longestWord;
}

var sentence = "Web Development Tutorial";

console.log(findLongestWord(sentence));
*/


/* Q13
function countLetter(str, letter) {

    var count = 0;

    for (var i = 0; i < str.length; i++) {

        if (str[i] === letter) {
            count++;
        }

    }

    return count;
}

var text = "JSResourceS.com";
var letter = "o";

console.log(countLetter(text, letter));
*/


/* Q14
function calcCircumference(radius) {

    var circumference = 2 * Math.PI * radius;

    console.log("The circumference is " + circumference);

}

function calcArea(radius) {

    var area = Math.PI * radius * radius;

    console.log("The area is " + area);

}

var radius = +prompt("Enter circle radius:");

calcCircumference(radius);
calcArea(radius);
*/
