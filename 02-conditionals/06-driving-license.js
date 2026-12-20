const MIN_AGE_DRIVING_LICENSE = 17;
const MIN_AGE_INPUT = 0;

const userAge = 17;
const userHasIdCard = 'true';

function getDrivingLicenseStatusMessage(age, hasIdCard) {
  if (!Number.isInteger(age) || age < MIN_AGE_INPUT) {
    return 'Age input must be a non-negative integer.';
  }

  if (typeof hasIdCard !== 'boolean') {
    return 'ID Card input must be a boolean.';
  }

  if (age >= MIN_AGE_DRIVING_LICENSE && hasIdCard) {
    return 'Allowed to make a driving license.';
  }

  return 'Not allowed to make a driving license.';
}

const drivingLicenseStatus = getDrivingLicenseStatusMessage(userAge, userHasIdCard);
console.log(drivingLicenseStatus);