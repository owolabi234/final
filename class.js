/*Create a class called Student with the following:

Properties:

name
age
course

Methods:

introduce()*/

class Student {
  constructor(name, course) {
    this.name = name;
    this.course = course;
  }

  introduce() {
    return `My name is ${this.name} and I am studying ${this.course}.`;
  }
}

const student1 = new Student("John", "JavaScript");

console.log(student1.introduce());


/*Create an object named car with:

Properties:

brand
model
year

Method:

getDetails()*/

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,

  getDetails() {
    return `${this.brand} ${this.model} ${this.year}`;
  }
};

console.log(car.getDetails());