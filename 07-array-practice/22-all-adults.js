const MIN_AGE_FOR_ADULT = 18;

const ageList = [18, 25, 17, 30];

// The "every" method only returns false if it encounters
// an element that violates the condition.
// If the array doesn't have any element, it returns true.
const areAllAdults = ageList.every((age) => age >= MIN_AGE_FOR_ADULT);

console.log(areAllAdults);