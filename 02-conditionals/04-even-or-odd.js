const inputNumber = -2;

function getParityLabel(number) {
  if (!Number.isInteger(number)) {
    return 'The number must be an integer.';
  }

  if (number % 2 === 0) {
    return 'Even number';
  }
  return 'Odd number';
}

const parityLabel = getParityLabel(inputNumber);
console.log(parityLabel);