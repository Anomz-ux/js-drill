const LONG_NAME_THRESHOLD = 5;

const fruits = ['apple', 'orange', 'mango', 'banana', 'kiwi'];

const fruitWithLongNames = fruits.filter((fruit) => fruit.length > LONG_NAME_THRESHOLD);

console.log(fruitWithLongNames);