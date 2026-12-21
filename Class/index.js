//SYNTAX

// class classNAme{
//     constructor(){

//     }
//     method(){

//     }
// }



//ex1///

// class student{
//     constructor(name) { // constructor => Initialize the object  propertyproperties
//         this.name = name;
//     }
//     introduce() {
//         console.log(`Hi i am, ${this.name}`);
//     }
// }
// let s1=new student("vinod")
// console.log(s1)
// console.log(s1.name)


//ex2

// class Book{
//     constructor(title,author,price){
//         this.title=title;
//         this.author=author;
//         this.price=price;
//     }
//     applyDiscount(){
//         let updatedPrice=this.price-this.price*0.10;
//         this.price=updatedPrice;
//     }

// }

// let book1=new Book("Rich Dad Poor Dad","Robert T Kiyosaki",699)
// let book2=new Book("ALchemist","polo kaulo",599)

// console.log(book1,book2)



//3

// class student {
//     constructor(name,age,city){
//         this.name=name
//         this.age=age
//         this.city=city

//     }
//     introduce(){
//         console.log(`Hi i am ${this.name}`)
//     }
// }
// let s1=new student("Raju",19,"kalol")
// console.log(s1.name,s1.city,s1.age)

// s1.introduce()




//ex-4


// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     displayDetails() {
//         console.log(`The product name is ${this.name}, and the price of the product is ${this.price}`);
//     }
// }

// let s2 = new Product("book", "$500");

// console.log(s2.name, s2.price);

// s2.displayDetails();






//ex-5..
// INHERINTACE

// class person{
//     constructor(name,age){
//         this.name=name
//         this.age=age
//     }
//     greet(){
//         console.log(`hello,I am ${this.name} and my age is ${this.age}` )
//     }
// }
// class student extends person{

// }

// let s1=new student ("Raju",20)
// console.log(this.name,this.age)

// s1.greet()






//ex-6..
// class BankAccount {
//     constructor(accHolder, balance) {
//         this.accHolder = accHolder;
//         this.balance = balance;
//     }

//     deposit(amount) {
//         if (amount > 0) {
//             this.balance += amount;
//         } else {
//             console.log("Invalid Amount");
//         }
//     }

//     withdraw(amount) {
//         if (amount > 0 && amount <= this.balance) {
//             this.balance -= amount;
//         } else {
//             console.log("Insufficient Balance");
//         }
//     }

//     checkBalance() {
//         return this.balance;
//     }
// }

// let bankAcc1 = new BankAccount("binod", 50260);

// bankAcc1.deposit(260);
// bankAcc1.withdraw(500);
// acc1.transfer(2000, acc2);
// console.log(bankAcc1.accHolder);
// console.log(bankAcc1.checkBalance());



//ex-7

// class vehicle {
//     constructor(brand, model) {
//         this.brand = brand;
//         this.model = model;
//     }

//     start() {
//         console.log("Vehicle Started");
//     }
// }

// class car extends vehicle {
//     drive() {
//         console.log("Driver is starting a car ");
//     }
// }


// let car1 =new car("BMW","M2")
// console.log(car1.brand,car1.model)
// car1.start()
// car1.drive()


//ex-8..

// class person{
//     constructor(name,age){
//         this.name=name
//         this.age=age
//     }
//     greet(){
//         console.log(`hello,I am ${this.name} and my age is ${this.age} and marks is ${this.marks}` )
//     }
// }
// class student extends person{
//     constructor(name,age,marks){
//         super(name,age)
//         this.marks=marks
//     }

// }

// let s1=new student ("Raju",20,90)
// console.log(this.name,this.age,this.marks)

// s1.greet()







//ex-9....




// class Employee {
//     constructor(name, employeeId, department) {
//         this.name = name
//         this.employeeId = employeeId
//         this.department = department
//     }

//     displayDetails() {
//         console.log(`Name: ${this.name}, Employee ID: ${this.employeeId}, Department: ${this.department}`)
//     }
// }

// class Manager extends Employee {
//     constructor(name, employeeId, department, teamSize) {
//         super(name, employeeId, department)
//         this.teamSize = teamSize
//     }

//     displayTeamSize() {
//         console.log(`Team Size: ${this.teamSize}`)
//     }
// }

// let s1 = new Manager("Raju", 85556, "IT", 5)

// s1.displayDetails()
// s1.displayTeamSize()




// ex-10


// class Parent{
//     introduce(){
//         console.log("Hi i am parent")
//     }
// }
// class chi