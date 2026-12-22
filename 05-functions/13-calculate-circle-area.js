const MIN_RADIUS_INPUT = 0;

function getCircleArea(radius) {
  if (!Number.isFinite(radius) || radius < MIN_RADIUS_INPUT) {
    return null;
  }

  return Math.PI * (radius * radius);
}

const circleRadius = 7;
const circleArea = getCircleArea(circleRadius);

if (circleArea === null) {
  console.log('The input must be a non-negative number.');
} else {
  console.log(circleArea);
}