const MIN_SCORE_INPUT = 0;
const MIN_PASSING_SCORE = 60;
const MIN_STUDENT_NAME_LENGTH = 1;

const studentList = [
  { name: 'Budi', score: 80 },
  { name: 'Sari', score: 55 },
  { name: 'Andi', score: 60 },
  { name: 'Dewi', score: 90 },
  { name: 'Rudi', score: 45 },
];

function isValidStudentName(student) {
  return typeof student.name === 'string'
    && student.name.trim().length >= MIN_STUDENT_NAME_LENGTH;
}

function isValidStudentScore(student) {
  return Number.isFinite(student.score)
    && student.score >= MIN_SCORE_INPUT;
}

function getPassedStudentNames(students) {
  if (!Array.isArray(students)) {
    return null;
  }

  if (!students.every(isValidStudentName) || !students.every(isValidStudentScore)) {
    return null;
  }

  return students
    .filter((student) => student.score >= MIN_PASSING_SCORE)
    .map((student) => student.name);
}

const passedStudentNames = getPassedStudentNames(studentList);

if (passedStudentNames === null) {
  console.log('The input must be an array of students, each with a non-empty name and a non-negative numeric score.');
} else {
  console.log(passedStudentNames);
}