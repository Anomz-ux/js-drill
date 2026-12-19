const userName = "Fluffy";
const age = 17;
const isStudent = true;

const baseSentence = `Hello, my name is ${userName}. I am ${age} years old`;
const introduction = isStudent ? `${baseSentence} and I am a student.` : `${baseSentence}.`;

console.log(introduction);