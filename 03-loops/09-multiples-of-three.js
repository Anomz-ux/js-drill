const MIN_NUMBER = 1;
const MAX_NUMBER = 50;
const DIVISOR = 3;

for (let i = MIN_NUMBER; i <= MAX_NUMBER; i++) {
  if (i % DIVISOR === 0) {
    console.log(i);
  }
}