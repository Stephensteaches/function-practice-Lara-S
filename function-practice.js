//this function has one parameter and returns a value. The parameter is a variable that
//can be used inside the function to represent the value passed into the function

function squareNumber(base) {
    return base**2;
}

//calling the function using the number 4 as the argument (this is a specific value for the
//parameter "base") and we will store the result in a a variable called "squared"

let squared = squareNumber(4);
console.log(squared); //should return 4^2 = 16

//or we can print and call a function directly without storing the output first

console.log(squareNumber(9)); //should return 9^2 = 81

console.log(squareNumber(5)); //should return 5^2 = 25

//What if we want a different exponent? This function will take TWO arguments and return a value
//so we need to set up two parameters, "base" and "power"

function exponentNumber(base, power) {
    return base**power;
}

//here we are storing it in a variable again
let powerUp = exponentNumber(3, 2);
console.log(powerUp); //should return 3^2 = 9

//here we are printing it directly without storing it first
console.log(exponentNumber(4,3)); //should print 4^3 = 64
console.log(exponentNumber(5,5)); //should print 5^5 = 3125

//can we call two functions at the same time? sure!

let summed = squareNumber(5) + exponentNumber(5,2);
console.log(summed); //should return 5^2 + 5^2 = 25 + 25 = 50

//write a fuunction that takes three numbers as arguments and returns their sum
//call the function and print the result for any three numbers

function sumThreeNumbers(num1, num2, num3) {
    return num1 + num2 + num3;
}

//storing the result in a variable

let totalSumThreeNumbers = sumThreeNumbers(7, 8, 9);
console.log(totalSumThreeNumbers); //should return 7 + 8 + 9 = 24

//printing the result directly

console.log(sumThreeNumbers(10, 20, 30)); //should return 10 + 20 + 30 = 60
console.log(sumThreeNumbers(1, 2, 3)); //should return 1 + 2 + 3 = 6

//write a function that does not return a value instead concatenate and print a firstName and lastName

function printFullName(firstName, lastName) {
    console.log(firstName + " " + lastName);
}

printFullName("Lara", "Stephens"); //should print "Lara Stephens"

//write a function that takes in an array of strings and joins them as a single string
//the function should simply print the new string without returning a value

let words = ["This", "is", "a", "short", "sentance."];

function printPhrase(array) {
    console.log(array.join(" "));
}
printPhrase(words); //should print "This is a short sentance."

//a major benefit of functions is that they can be reused with new input.

let moreWords = ["Functions", "keep", "your", "code", "DRY!"];

printPhrase(moreWords); //should print "Functions keep your code DRY!"

//write a function that takes an array of elements as its argument and removes both the first
//and last elements without returning a value.  Call the function, then print the revised array

let newArray = ["baseball", "hockey", "soccer", "football", "basketball"];

function removeFirstAndLast(array) {
    let revisedArray = array.slice(1, array.length - 1);
    console.log(revisedArray);
}
removeFirstAndLast(newArray); //should print ["hockey", "soccer", "football"]

let severalCryptos = ["jackalope", "unicorn", "dragon", "phoenix", "griffin", "mermaid"];

removeFirstAndLast(severalCryptos); //should print ["unicorn", "dragon", "phoenix", "griffin"]

//write a function to take an array of numbers and return their sum.  Call the function and print
//the result for each of the following arrays:

let amounts1 = [4.26, 5.84, 11.20, 3.75, 2.14, 16.43, 6.77, 21.54, 9.89];
let amounts2 = [854, 3562, 451, 28, 299, 154, 385, 1140];

function sumNumbers(array) {
    let sum = 0; //this has to be inside the function so it always begins at zero when calling the function
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum;
}

let result = sumNumbers(amounts1); //stores the result of the first array in the variable "result"
console.log(result); //should print 81.82

console.log (sumNumbers(amounts2)); // should print 6873

//write a function that counts the number of times the letter "a" shows up in a string
//set a parameter for a string.  Pass each of the strings below into the function and print the results
//make the function case insensitive (count both "a" and "A")

let string1 = "abracadabra";
let string2 = "After writing this absolutely amazing practice excersise, I am going to eat a banana.";
let string3 = "And no, that is not a euphemism.";

function countLetterAs(inputString) {
    let count = 0; //sets count variable to zero to start the function counting
    let lowerCaseString = inputString.toLowerCase(); //makes the string all lower case to ensure case insensitivity
    for (let i = 0; i <lowerCaseString.length; i++) {
        if (lowerCaseString[i] === "a") {
            count++; //increments count by 1 each time an "a" is found
        }
    }
    return count;
}

console.log(countLetterAs(string1)); //should print 5
console.log(countLetterAs(string2)); //should print 11
console.log(countLetterAs(string3)); //should print 3

//write a function that finds the avearge of a series of numbers in an array. Write a template literal
//and work the result into a sentence, which should print from inside the function. The function should
//not return a value.  Call the function twice, passing the arrays below in as argumnts.
//Bonus: round the average to 2 decimal places before printing the temlate literal.

let nums1 = [2, 5, 3, 8, 7, 9, 2, 4, 7, 3, 9, 1, 4, 7, 2, 5, 3, 8, 7, 6, 9, 4, 2];
let nums2 = [154, 385, 1140, 854, 3562, 451, 308, 299];

function printAverage(array){
    let sum = 0; //setting the sum to zero to start the function
    for (let i = 0; i < array.length; i++) {
        sum += array[i]; //adding each number in the array to the sum
    }
    let average = sum/array.length; //calculating the average of the numbers in the array
    let roundedAverage = Math.round(average * 100) / 100; //rounding the average to 2 decimal places 
    console.log(`The average of the numbers in the array is ${roundedAverage}.`); //printing the statement with the template literal
    }
printAverage(nums1); //should print "The average of the numbers in the array is 5.09."
printAverage(nums2); //should print "The average of the numbers in the array is 894.25."


