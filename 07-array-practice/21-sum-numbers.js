const numbers = [10, 20, 30, 40];

// The current total value is 0 because it's a neutral number for sum
// since adding 0 does not change the sum.
const totalSum = numbers.reduce((currentTotal, number) => currentTotal + number, 0);

console.log(totalSum);