
{// 1. Convert the string "123" to a number and add 7.

let str ="123"
let num = Number(str)
console.log(num);
}
////////////////////////////////////////
{
    // 2. Check if the given variable is falsy and return "Invalid" if it is.

let cheek = 0 ;
if (!cheek == 0) {
    console.log('valid');

} else {
    console.log('Invalid');
}
}
////////////////////////////////////////////////////////
{
// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue


    for (let i = 0; i <=10; i++) {
    if (i%2 == 0) {
        continue;
    }
    console.log(i);
}
}

//////////////////////////////////////////////////////

{
// 4. Create an array of numbers and return only the even numbers using filter method.

let numbers = [1, 2, 3, 4, 5, 6];
let evebNumber = numbers.filter((num) => num % 2 == 0)
console.log(evebNumber);
}
//////////////////////////////////////////////////////

{
// 5. Use the spread operator to merge two arrays, then return the merged array.

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let mergrArry = [...arr1, ...arr2];
console.log(mergrArry);
}

////////////////////////////////////////////////////////

{
// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).

let dayNumber = 2;
let dayName;
switch (dayNumber) {
    case 1:
        dayName = "Sunday";
        break;
    case 2:
        dayName = "Monday";
        break
    case 3:
        dayName = "Tuesday";
        break
    case 4:
        dayName = "Wednesday";
        break
    case 5:
        dayName = "Thursday";
        break
    case 6:
        dayName = "Friday";
        break
    case 7:
        dayName = "Saturday"
        break

    default:
        dayName = "Invalid"
        break;
}
console.log(dayName);
}

//////////////////////////////////////////////////////////////////

{
// 7. Create an array of strings and return their lengths using map method

let word = ["a", "ab", "adc"];
let lenhths = word.map(str => str.length)
console.log(lenhths);
}

////////////////////////////////////////////////////////////////////

{
// 8. Write a function that checks if a number is divisible by 3 and 5.

let number = 15;
if (number % 3 == 0 && number % 5 == 0) {
    console.log("Divisible by both");
} else {
    console.log('Not divisible by both')
}
}

////////////////////////////////////////////////////////////////////////


////////////////////////////////////////////////////////

{
// 9. Write a function using arrow syntax to return the square of a number

const squer = num=> num*num;
console.log(squer(5));
console.log(squer(10));
}

//////////////////////////////////////////////////////////////

{
// 10.Write a function that destructures an object to extract values and returns a formatted string.

function infoPerson(person) {
    const{name ,age}=person
return `${name} is ${age} years old`
}
const person={
    name:'jone',
    age: 25,
}
console.log(infoPerson(person));
}
////////////////////////////////////////////////////////////////////

{
// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.

function sum(...numbers) {
        let total=0;
        for (let i = 0; i < numbers.length; i++) {
            total +=numbers[i]

        }
        return total
}
console.log(sum(1,2,3,4,5));
}
//////////////////////////////////////////////////////////////////////

{
// 11.Write a function that accepts multiple parameters

function sum(...number) {
    let total=0;
    for (let i = 0; i < number.length; i++) {
        total += number[i];

    }
    return total
}
let result = sum(1,3,7,2,4)
console.log(result);
}

//////////////////////////////////////////////////

{
// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.

function message() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Success');
        }, 3000

        )
    })
}
message().then((result) => {
    console.log(result)
})
}

////////////////////////////////////////////////////////

{
// 13. Write a function to find the largest number in an array.

function findNumber(arr) {
    let largest = arr[0]
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= largest) {
            largest = arr[i];
        }

    }
    return largest
}
console.log(findNumber([1, 2, 3, 4, 6, 7]));
}


////////////////////////////////////////////////////////////////////

{
// 14. Write a function that takes an object and returns an array containing only its keys.

function getKeys(obj) {
    let keys = [];
    for (const key in obj) {
        keys.push(key)
    }
    return keys;

}
console.log(getKeys({
    name: "jone",
    age: 30,
    city: "NYC"
}));
}
////////////////////////////////////////////////////////////////

{
// 15. Write a function that splits a string into an array of words based on spaces.

function splitWord(str) {
    return str.split()
}
console.log(splitWord("The quick brown fox"));
}

//////////////////////////////////////////////////////////////////////

// Part 2 Essay Questions
// 1. What is the difference between forEach and for...of? When would you use each?
// forEach is used to loop through every item in an array one by one and you cannot stop it early
// for of is a simple loop that can go through arrays or text and you can stop it anytime using break
// You use forEach for quick tasks on an array and for of when you need to stop the loop at a specific condition

// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
// Hoisting means JavaScript moves the variable and function declarations to the top before the code runs
// Temporal Dead Zone is the area in the code before the line where you create a let or const variable and if you try to use the variable there the code will crash with an error

// 3. What are the main differences between == and ===?
// Double equals compares only the values and converts the types automatically if they are different
// Triple equals compares both the values and the data types together so a number must equal a number and a string must equal a string

// 4. Explain how try-catch works and why it is important in async operations.
// Try catch works by putting code that might fail inside the try block and if an error happens the code goes to the catch block so the program does not crash
// This is important in async operations because getting data from internet can fail if the server is down and try catch keeps the application running safely

// 5. What’s the difference between type conversion and coercion?
// Type conversion is when the programmer manually changes the type of a variable from one to another using code
// Type coercion is when JavaScript automatically changes the data type behind the scenes to make the operation work