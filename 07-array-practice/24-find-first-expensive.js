const MAX_AFFORDABLE_PRICE = 10000;

const items = [
  { name: 'pen', price: 5000 },
  { name: 'book', price: 12000 },
  { name: 'bag', price: 150000 },
  { name: 'ruler', price: 3000 },
];

// "find" returns the first element that matches the condition and stops.
// If no element matches, it returns undefined.
// "filter" returns all matching elements in a new array.
// If no element matches, it returns an empty array.
const firstExpensiveItem = items.find((item) => item.price > MAX_AFFORDABLE_PRICE);

console.log(firstExpensiveItem);