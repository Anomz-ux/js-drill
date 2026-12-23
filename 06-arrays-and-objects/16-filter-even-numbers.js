const EVEN_NUMBER_DIVISOR = 2;

const numberList = [1, 2, 3, 4, 5, 6];

function isEvenNumber(number) {
  return number % EVEN_NUMBER_DIVISOR === 0;
}

function getEvenNumberList(numbers) {
  if (!Array.isArray(numbers)) {
    return null;
  }

  if (!numbers.every(Number.isInteger)) {
    return null;
  }
 
  return numbers.filter(isEvenNumber);
}

const evenNumberList = getEvenNumberList(numberList);

if (evenNumberList === null) {
  console.log('The input must be an array of integers.');
} else {
  console.log(evenNumberList);
}