/*
Write a function formatName(firstName, lastName) that trims extra spaces from both inputs and returns the full name in this exact format: 'LASTNAME, Firstname'.
Test: formatName(' esther ', ' ogbu ') should return 'OGBU, Esther'
*/

function formatName(firstName, lastName) {
  //Remove extra spaces from both firstName and lastName
  const trimFirst = firstName.trim();
  const trimLast = lastName.trim();

  //Convert last name to uppercase
  const formattedLast = trimLast.toUpperCase();

  //To capitalise first letter of first name and make the rest lower case
  const formattedFirst = trimFirst.charAt(0).toUpperCase() + 
  trimFirst.slice(1).toLowerCase();

  //To return in the corrected format
  return `${formattedLast}, ${formattedFirst}`;
}
console.log(formatName(' esther ', ' ogbu '));
