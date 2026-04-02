// 1-masala
// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   greet() {
//     console.log(`"${this.name}", ${this.age}`);
//   }
// }
// let newPerson = new Person("Doniyor", 17);

// newPerson.greet();

// 2-masala
// class BankAccount {
//   constructor(balance) {
//     this.balance = balance;
//   }
//   deposit(amount) {
//     this.balance += amount;
//   }
//   withdraw(amount) {
//     if (amount <= this.balance) {
//       this.balance -= amount;
//     } else {
//       console.log("Mablag' yetarli emas!");
//     }
//   }
// }

// let myAcc = new BankAccount(1000);
// myAcc.deposit(500);
// myAcc.withdraw(200);
// console.log("Balans:", myAcc.balance);

// 3-masala
// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }
//   area() {
//     return this.width * this.height;
//   }
//   perimeter() {
//     return 2 * (this.width + this.height);
//   }
// }

// let rect = new Rectangle(10, 5);
// console.log("Maydoni:", rect.area());
// console.log("Perimetri:", rect.perimeter());

// 4-masala
// class Student {
//   constructor(name, id, grades) {
//     this.name = name;
//     this.id = id;
//     this.grades = grades;
//   }
//   calculateAverage() {
//     let sum = 0;
//     for (let i = 0; i < this.grades.length; i++) {
//       sum = sum + this.grades[i];
//     }
//     return sum / this.grades.length;
//   }
// }

// let student = new Student("Doniyor", 101, [5, 4, 5, 4]);
// console.log("O'rtacha baho:", student.calculateAverage());

// 5-masala
// class Clock {
//   displayTime() {
//     let sana = new Date();
//     console.log("Vaqt:", sana.toLocaleTimeString());
//   }
//   start() {
//     let self = this;
//     setInterval(function () {
//       self.displayTime();
//     }, 1000);
//   }
// }

// let soat = new Clock();
// soat.start();

// 6-masala
// class Employee {
//   constructor(name, position, salary) {
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
//   }
//   giveRaise(percentage) {
//     this.salary = this.salary + (this.salary * percentage) / 100;
//   }
// }

// let ishchi = new Employee("Eshmat", "Menejer", 3000);
// ishchi.giveRaise(20);
// console.log("Oshirilgan maosh:", ishchi.salary);

// 7-masala
// class Order {
//   constructor() {
//     this.items = [];
//   }
//   addItem(item, price) {
//     this.items.push({ nomi: item, narxi: price });
//   }
//   removeItem(nomi) {
//     for (let i = 0; i < this.items.length; i++) {
//       if (this.items[i].nomi === nomi) {
//         this.items.splice(i, 1);
//       }
//     }
//   }
//   calculateTotal() {
//     let jami = 0;
//     for (let i = 0; i < this.items.length; i++) {
//       jami = jami + this.items[i].narxi;
//     }
//     return jami;
//   }
// }

// let zakaz = new Order();
// zakaz.addItem("Telefon", 2000);
// zakaz.addItem("G'ilof", 100);
// console.log("Jami summa:", zakaz.calculateTotal());

// 8-masala
// class Calculator {
//   add(a, b) {
//     return a + b;
//   }
//   subtract(a, b) {
//     return a - b;
//   }
//   multiply(a, b) {
//     return a * b;
//   }
//   divide(a, b) {
//     if (b === 0) return "Xato!";
//     return a / b;
//   }
// }

// let hisoblagich = new Calculator();
// console.log("Ko'paytirish:", hisoblagich.multiply(5, 6));

// 9-masala
// class Stack {
//   constructor() {
//     this.ruyxat = [];
//   }
//   push(element) {
//     this.ruyxat.push(element);
//   }
//   pop() {
//     return this.ruyxat.pop();
//   }
//   isEmpty() {
//     return this.ruyxat.length === 0;
//   }
// }

// let stek = new Stack();
// stek.push("Birinchi");
// stek.push("Ikkinchi");
// console.log("Olib tashlandi:", stek.pop());

// 10-masala
// class Vehicle {
//   constructor(speed) {
//     this.speed = speed;
//   }
// }

// class Car extends Vehicle {
//   constructor(speed, fuel) {
//     super(speed);
//     this.fuel = fuel;
//   }
// }

// let mashina = new Car(180, "Elektr");
// console.log("Mashina tezligi:", mashina.speed, "Yoqilg'i:", mashina.fuel);
