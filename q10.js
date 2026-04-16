/*

BONUS: Write a function called summarizeStudent that accepts an array of student objects (each with name and score). The function should return a new array of strings in this format:
'Amara scored 88 — Grade: B'

*/

// Function to convert score to grade
function gradeScore (score) {
  if (score >= 70 && score <= 100) {
    return 'A'
  } else if (score >= 60) {
    return 'B'
  } else if (score >= 50) {
    return 'C'
  } else if (score >= 40) {
    return 'D'
  } else {
    return 'F'
  }
};

// Function to summarise student results
function summarizeStudent(students) {
  return students.map(student => {
    const grade = gradeScore(student.score); // get grade for each student
    
  return `${student.name} scored ${student.score} - Grade: ${grade}`; // return formatted string
  });
}
//Array of student objects, each with name and score
const students = [
  { name: 'Amara', score: 88 },
  { name: 'Ekene', score: 85 },
  { name: 'Esther', score: 41 }
];

console.log(summarizeStudent(students));
