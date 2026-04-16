/*

 Write a function gradeScore(score) that returns a letter grade:
• 70 to 100
• 60 to 69
• 50 to 59
• 40 to 49
• Below 40 → 'F'
→ 'A' → 'B' → 'C' → 'D'
Test it with: 85, 62, 45, and 30.

*/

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

console.log(gradeScore(85));
console.log(gradeScore(62));
console.log(gradeScore(45));
console.log(gradeScore(30));
