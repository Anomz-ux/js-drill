/**
 * The difference between 5 and "5" is that a number wrapped in double quotes is treated as a string, 
 * while a number without quotes is treated as a number. 
 * When a string is added to a number, JavaScript first converts the number to a string through type coercion, 
 * then joins the two strings together.
 */

const num = 5;
const text = "five";
const isTrue = true;

console.log(typeof num);
console.log(typeof text);
console.log(typeof isTrue);