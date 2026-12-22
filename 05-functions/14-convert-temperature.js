const CONVERSION_FACTOR = 1.8;
const FAHRENHEIT_FREEZING_POINT = 32;
const INVALID_INPUT_MESSAGE = 'The input must be a number.';

function getFahrenheitFromCelsius(celsius) {
  if (!Number.isFinite(celsius)) {
    return null;
  }

  return celsius * CONVERSION_FACTOR + FAHRENHEIT_FREEZING_POINT;
}

function getCelsiusFromFahrenheit(fahrenheit) {
  if (!Number.isFinite(fahrenheit)) {
    return null;
  }

  return (fahrenheit - FAHRENHEIT_FREEZING_POINT) / CONVERSION_FACTOR;
}

const celsius = 100;
const fahrenheitFromCelsius = getFahrenheitFromCelsius(celsius);

const fahrenheit = 212;
const celsiusFromFahrenheit = getCelsiusFromFahrenheit(fahrenheit);

if (fahrenheitFromCelsius === null) {
  console.log(INVALID_INPUT_MESSAGE);
} else {
  console.log(fahrenheitFromCelsius);
}

if (celsiusFromFahrenheit === null) {
  console.log(INVALID_INPUT_MESSAGE);
} else {
  console.log(celsiusFromFahrenheit);
}