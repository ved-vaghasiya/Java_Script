//1
// var city = "Surat";
// function display() {
//     var country = "India";
//     console.log(city);
//     console.log(country);
// }
// display();
//1.1-city
//1.2-country
//1.3-No

//2
// var price = 500;
// function calculate() {
//     var tax = 50;
//     console.log(price + tax);
// }
// calculate();
// console.log(price);
//550
//500

//3..
// var college = "ABC College";
// function student() {
//     var name = "Rahul";
//     var age = 20;
// }
// function teacher() {
//     var subject = "JavaScript";
// }

// //college-global scope
// //name-function scope
// //age-function scope
// //subjcet-function scope

// //4
// function first() {
//     var number = 100;
// }
// function second() {
//     console.log(number);
// }
// first();
// second();


// The code gives a ReferenceError because number is declared inside first(), so second() cannot access it outside that function.


// //5
// let globalVar = 10;

// function info() {
//     let localVar = 20;
//     console.log(globalVar);
//     console.log(localVar);
// }

// info();
// console.log(globalVar);

//SECTION 2 

// //6..
// var game = "Cricket";
// function play() {
//     console.log("I like " + game);
// }
// play();
// console.log(game);
// // I like Cricket
// //Cricket

//7
// var language = "English";
// function showLanguage() {
//     console.log(language);
// }
// function changeLanguage() {
//     language = "Gujarati";
// }
// showLanguage();
// changeLanguage();
// showLanguage();
// console.log(language);

// //English
// Gujarati
// Gujarati



//8..
// function displayMarks() {
//     console.log(marks);
// }
// var marks = 75;
// displayMarks();
// // no because of the hoisting 

//9..
// var color = "Red";
// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }
// showColor();
// console.log(color);
// console.log(message);

// //because it is message is the function scope 


//10 .. 

// var school = " Sunrise School "

// function showSchool(){
//     console.log(school)
// }
// function updateSchool(){
//     school="Green Valley School "

// }

// showSchool()
// updateSchool()
// showSchool()
// console.log(school)

//Section 3
//11
// function calculateTotal() {
//     var first = 100;
//     var second = 200;
//     console.log(first + second);
// }
// calculateTotal();
// console.log(first);

//12..
// function employee() {
//     var salary = 30000;
// }
// employee();
// console.log(salary);


//13..
// var number = 15;
// function test() {
//     var number = 25;
//     console.log(number);
// }
// test();
// console.log(number);
// output : 25 and 15


//14..
// function calculate() {
//     var result = 40;
//     result = result + 10;
//     console.log(result);
// }
// calculate();
// calculate();

//15...
// function calculateArea(){
//     var length=8;
//     var width=4;
//     area=length*width
//     console.log(area)
// }
// calculateArea()

// //16..
// if (10 > 5) {
//     var result = "Success";
// }
// console.log(result);
// //because var is functional scope not a block scope..

//17..
// var number = 1;
// if (true) {
//     var number = 2;
// }
// console.log(number);
//again globall scope..



//18..
// var message = "Start";
// {
//     var message = "End";
// }
// console.log(message);

// //again var is functioal scope..

//19..
// if (false) {
//     var result = 100;
// }
// console.log(result);

// because javascript reads the code like :
// var result;

// if (false) {
//     result = 100;
// }

// console.log(result);

// it also checks the condition ..:
// as there is false in if condition therefore the will no code excuetion further so .. it will give output undefined

//20...

// if (true) {
//     let secret = "Hidden";
// }
// console.log(secret);

//21...

// for (var number = 2; number <= 6; number += 2) {
//     console.log(number);
// }
// console.log("Final:", number);

//22...
// var count = 10;
// for (var count = 1; count <= 3; count++) {
//     console.log(count);
// }
// console.log("Count:", count);

//23..
// var i = 5;
// while (i > 2) {
//     console.log(i);
//     i--;
// }
// console.log("After loop:", i);

// //but var is global scope or the functional scope...

// //24..
// for (var item = 1; item <= 3; item++) {
//     console.log("Item:", item);
// }
// console.log("Last item:", item);

// //Because var is not limited to the for loop block.

//25..
// for (let step = 1; step <= 4; step++) {
//     console.log(step);
// }
// console.log(step);
//because let is block level scope and var is functional scope  


//26..

// function calculate() {
//     for (var number = 1; number <= 3; number++) {
//         console.log(number * 10);
//     }
//     console.log("Final:", number);
// }
// calculate();

//27..
// function student() {
//     for (var marks = 60; marks <= 80; marks += 10) {
//         console.log(marks);
//     }
//     console.log(marks);
// }
// student();
// console.log(marks);

//28..
// //function test() {
//     var value = 5;
//     while (value < 8) {
//         console.log(value);
//         value++;
//     }
//     console.log("Final value:", value);
// }
// test();

//3 times..



//29....
// function calculate() {
//     for (var i = 1; i <= 2; i++) {
//         console.log(i);
//     }
// }
// console.log(i);
// calculate();