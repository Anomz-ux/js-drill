const MIN_MULTIPLIER = 1;
const MAX_MULTIPLIER = 10;

const BASE_NUMBER = 7;

for (let i = MIN_MULTIPLIER; i <= MAX_MULTIPLIER; i++) {
  const product = BASE_NUMBER * i;
  const multiplicationRow = `${BASE_NUMBER} x ${i} = ${product}`;

  console.log(multiplicationRow);
}