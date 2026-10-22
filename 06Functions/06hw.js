//1....
//A function in JavaScript is a block of reusable code designed to perform a specific task. It executes when it is called.

//2.
// function greet(name) {
//     return "Hello " + name + " Welcome to Coding Gita";
// }

// let x = greet("Ved");
// console.log(x);

//3..: //
// Hoisting is a JavaScript behavior in which function and variable declarations are processed before the code executes. This allows a function declaration to be called before it is defined in the code.

// greet();

// function greet(){
//     console.log("Hello,Ved !")
// }

//4..
// function calculateAverage(a, b, c) {
//     return (a + b + c) / 3;
// }
// let result = calculateAverage(80,90,50);
// console.log(result.toFixed(2))

// //6..'
// function multiply(x, y) {
//     return x * y;
// }
// console.log(multiply(12, 5));

// x and y are the parameters
// 12 and 5 are the arguments


// //6..

// function isEven (num){
//     if(num%2==0){
//         return "Even"
//     }
//     else{
//         return "Odd"

//     }
    
// }
// let result = isEven(5)
// console.log(result)

//7..

// function findPercentage(obtainedMarks,totalMarks){
//     return (obtainedMarks/totalMarks)*100

// }
// console.log(findPercentage(466,500))


//8..
// function greet() {
//     console.log("Hello, Ved!");
// }

// let result = greet();
// console.log(result);


//9
// const calculateSimpleInterest = function(principal, rate, time) {
//     return (principal * rate * time) / 100;
// };

// console.log(calculateSimpleInterest(10000, 5, 2));

// //10..
// function studentResult(name, marks) {
//     return "Student " + name + " has scored " + marks + " marks.";
// }

// console.log(studentResult("Ved", 95));
// console.log(studentResult("Rahul", 88));

//11
//Local Scope: A variable declared inside a function can be accessed only inside that function.
//Global Scope: A variable declared outside a function can be accessed both inside and outside the function.


// let name = "Ved"; // Global scope

// function info() {
//     let age = 18; // Local scope
//     console.log(name);
//     console.log(age);
// }

// info();
// console.log(name);
// console.log(age); // ReferenceError



// //12..
// function analyzeStudent (name,m1,m2,m3){
//     function totalMarks(){
//         return m1+m2+m3
//     }
//     function average(){
//         return totalMarks() /3
//     }
//     return "Student" +name + " scored " + totalMarks() + "marks with an average of " + average();
// }
// console.log(analyzeStudent("ved",50,50,50))


//13..
// a) Nested Function: A function defined inside another function is called a nested function.

// function studentReport(name, m1, m2, m3) {
//     function total() {
//         return m1 + m2 + m3;
//     }

//     return name + " total marks: " + total();
// }

// console.log(studentReport("Ved", 50, 45, 40));

// //14..
// // 14. Practical – Report Card Generator

// function generateReport(name, m1, m2, m3) {
//     let total = m1 + m2 + m3;
//     let average = total / 3;
//     let result = average >= 40 ? "Pass" : "Fail";

//     return "Student Name: " + name +
//            "\nTotal Marks: " + total +
//            "\nAverage: " + average +
//            "\nResult: " + result;
// }

// console.log(generateReport("Ved", 80, 75, 90));
// console.log(generateReport("Rahul", 30, 35, 25));


// // 15. Practical – Multiple Utility Functions

// function sumOfThree(a, b, c) {
//     return a + b + c;
// }

// function averageOfTwo(x, y) {
//     return (x + y) / 2;
// }

// function maxOfTwo(a, b) {
//     return a > b ? a : b;
// }

// function fullName(first, last) {
//     return first + " " + last;
// }

// console.log("Sum: " + sumOfThree(10, 20, 30));
// console.log("Average: " + averageOfTwo(40, 60));
// console.log("Maximum: " + maxOfTwo(25, 15));
// console.log("Full Name: " + fullName("Ved", "Vaghasiya"));


//16..
// // 6. Practical – Grade Calculator

// const calculateGrade = function(percentage) {
//     if (percentage >= 90) {
//         return "A+";
//     } else if (percentage >= 80) {
//         return "A";
//     } else if (percentage >= 70) {
//         return "B";
//     } else if (percentage >= 60) {
//         return "C";
//     } else if (percentage >= 40) {
//         return "D";
//     } else {
//         return "F";
//     }
// };

// console.log(calculateGrade(95));


//17..
// function calculateFinePrice(price,discountPercent){
//         function finalPrice(){
//             final_price = price-(price*discountPercent/100)
//             return final_price
//         }
//         finalPrice()
//         return finalPrice()
// }
// console.log(calculateFinePrice(2500,10))


// // 17. Practical – Shopping Discount

// function calculateFinalPrice(price, discountPercent) {
//     return price - (price * discountPercent / 100);
// }

// console.log(calculateFinalPrice(2500, 15));
// console.log(calculateFinalPrice(1200, 10));


// // 18. Practical – Temperature Converter

// const celsiusToFahrenheit = function(c) {
//     return (c * 9 / 5) + 32;
// };

// const fahrenheitToCelsius = function(f) {
//     return (f - 32) * 5 / 9;
// };

// console.log(celsiusToFahrenheit(0));
// console.log(celsiusToFahrenheit(100));

// console.log(fahrenheitToCelsius(32));
// console.log(fahrenheitToCelsius(212));


// // 19. Mixed Advanced Question

// // a) No, a function expression assigned to a const or let
// // cannot be called before it is defined because it is not initialized.

// // b) Nested Function Example

// function calculateRectangle(length, width) {
//     function area() {
//         return length * width;
//     }

//     return "Area of rectangle: " + area();
// }

// console.log(calculateRectangle(10, 5));

 