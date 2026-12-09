//Create an array of 5 student names and add one more student using an array method.

let students = [ "Dunsin", "Gracie", "Ada"];
students.push("Funke");
console.log(students);

//Create a new array containing only passing scores (50 and above).

const scores = [20, 55, 70, 40, 90];
const passingScores = scores.filter(score => score => 50);
console.log(passingScores);

//Use an array method to create a new array where every price has ₦500 added.

const products = [1000, 2000, 3000];
const newPrices = products.map(price => price + 500);
console.log(newPrices);

/*Write code to:

Display all property names.
Display all property values.
Add a new property called level with value 100.*/

const student = {
  name: "Amina",
  age: 18,
  course: "Computer Science"
};
console.log(Object.keys(student));
console.log(Object.values(student));

student.level = 100;
console.log(student);

/*Calculate the total of: [10, 20, 30, 40, 50]
using a single array method.*/

let figures = [10, 20, 30, 40, 50];

const total = numbers.reduce((sum, num) => sum + num, 0);

console.log(total);
