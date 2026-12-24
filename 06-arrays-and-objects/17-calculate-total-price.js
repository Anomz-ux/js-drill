const MIN_PRICE_INPUT = 0;
const MIN_AMOUNT_INPUT = 0;

const fruitsBought = [
  { name: 'Apple', price: 10000, amount: 3, },
  { name: 'Orange', price: 8000, amount: 5, },
  { name: 'Mango', price: 15000, amount: 2, },
];

function isValidFruit(fruit) {
  return Number.isFinite(fruit.price)
    && fruit.price >= MIN_PRICE_INPUT
    && Number.isInteger(fruit.amount)
    && fruit.amount >= MIN_AMOUNT_INPUT;
}

function getTotalFruitPrices(fruits) {
  if (!Array.isArray(fruits)) {
    return null;
  }

  if (!fruits.every(isValidFruit)) {
    return null;
  }

  return fruits.reduce((currentTotal, fruit) => 
    currentTotal + fruit.price * fruit.amount, 0);
}

const totalFruitPrices = getTotalFruitPrices(fruitsBought);

if (totalFruitPrices === null) {
  console.log('The input must be an array of fruits with valid, non-negative numeric price and amount.');
} else {
  console.log(totalFruitPrices);
}