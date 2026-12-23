const numberList = [3, 9, -2, 7];

function getLargestNumber(numbers) {
  if (numbers.length === 0) {
    return null;
  }
  
  let currentLargest = numbers[0];
  
  for (const number of numbers) {
    if (!Number.isFinite(number)) {
      return null;
    }

    if (currentLargest < number) {
      currentLargest = number;
    }
  }

  return currentLargest;
}

const largestNumber = getLargestNumber(numberList);

if (largestNumber === null) {
  console.log('The input must be a non-empty array of valid numbers.');
} else {
  console.log(largestNumber);
}