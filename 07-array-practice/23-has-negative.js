const NEGATIVE_NUMBER_LIMIT = 0;

const numbers = [5, 3, -2, 8];

// The "some" method returns true if at least one element matches the condition,
// and false if none do (including an empty array).
const hasNegativeNumbers = numbers.some((number) => number < NEGATIVE_NUMBER_LIMIT);

console.log(hasNegativeNumbers);