const MIN_NUMBER = 1;
const MAX_NUMBER = 30;

const FIZZ_DIVISOR = 3;
const BUZZ_DIVISOR = 5;

const FIZZ_TEXT = 'Fizz';
const BUZZ_TEXT = 'Buzz';

for (let i = MIN_NUMBER; i <= MAX_NUMBER; i++) {
  if (i % FIZZ_DIVISOR === 0 && i % BUZZ_DIVISOR === 0) {
    console.log(`${FIZZ_TEXT}${BUZZ_TEXT}`);
    continue;
  }

  if (i % FIZZ_DIVISOR === 0) {
    console.log(FIZZ_TEXT);
    continue;
  }

  if (i % BUZZ_DIVISOR === 0) {
    console.log(BUZZ_TEXT);
    continue;
  }

  console.log(i);
}