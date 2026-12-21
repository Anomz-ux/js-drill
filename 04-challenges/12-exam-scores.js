const MINIMUM_PASSING_SCORE = 60;
const examScores = [];

function getScoreSummary(scores) {
  if (scores.length === 0) {
    return null;
  }
  
  let countPassedStudent = 0;
  let totalScore = 0;

  for (const score of scores) {
    if (score >= MINIMUM_PASSING_SCORE) {
      countPassedStudent += 1;
    }
  
    totalScore += score;
  }

  const averageScore = totalScore / scores.length;

  return { countPassedStudent, totalScore, averageScore };
}

const scoreSummary = getScoreSummary(examScores);

if (scoreSummary === null) {
  console.log('The score list is empty');
} else {
  console.log(`Passed students: ${scoreSummary.countPassedStudent}`);
  console.log(`Total score: ${scoreSummary.totalScore}`);
  console.log(`Average score: ${scoreSummary.averageScore}`);
}