/*

Create an object called myProfile with at least 4 properties: name, age, country, and hobby. Then write a function displayProfile(person) that logs a sentence describing the person using their properties.

 */

const myProfile = {
  name: "Ekene Obiora",
  age: 34,
  country: "Nigeria",
  hobby: "football"
}

function displayProfile(person) {
  console.log(`Mr. ${person.name} is a cool ${person.age} year-old guy. He is from ${person.country}, and enjoys watching ${person.hobby}`)
}

displayProfile(myProfile);
