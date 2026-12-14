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


/*Create a class called BankAccount.

Requirements

Properties:

accountName
balance

Methods:

deposit(amount)

Adds money to balance.

withdraw(amount)

Subtracts money only if there is enough balance.

checkBalance()

Returns current balance.*/

class BankAccount {
  constructor(owner, balance) {
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
  }

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
    } else {
      console.log("Insufficient funds");
    }
  }

  checkBalance(){
    return this.balance;
  }
}

const account = new BankAccount("Sewa", 10000);

account.deposit(5000);
account.withdraw(2000);

console.log(account.checkBalance());
console.log(car.getDetails());
