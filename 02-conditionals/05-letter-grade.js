const MIN_SCORE = 0;
const MAX_SCORE = 100;

const MIN_SCORE_A = 85;
const MIN_SCORE_B = 70;
const MIN_SCORE_C = 55;

const inputScore = 85;

function getLetterGrade(score) {
  if (!Number.isFinite(score)) {
    return 'The score must be a valid number.';
  }

  if (score > MAX_SCORE || score < MIN_SCORE) {
    return `The score must be between ${MIN_SCORE} and ${MAX_SCORE}.`;
  }

  if (score < MIN_SCORE_C) {
    return 'D';
  }
  if (score < MIN_SCORE_B) {
    return 'C';
  }
  if (score < MIN_SCORE_A) {
    return 'B';
  }
  return 'A';
}

const letterGrade = getLetterGrade(inputScore);
console.log(letterGrade);