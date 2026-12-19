// //FUNCTION DECLARATION ..
// // function functionName(parameters like p1,p2,p3,p4){
// return
// }


//  Function Declaration
// function functionName(parameter1, parameter2, ...) {
//     // code to run
//     return result;
// }

// //Example:
// function greet(name) {
//     return "Welcome to CodingGita, " + name;
// }

// console.log(greet("Jenil"));
// console.log(greet("Priyesha"));

//Function Expression

//SYNTAX:::
// const variableName = function(parameter1, parameter2) {
//     return result;
// }

// //example :

// const percentage = function(marks, total) {
//     return (marks / total) * 100;
// };

// console.log(percentage(85, 100));


///////////////////////////////////

// function greet(name){
//     return "welcome to coding gita "   +name

// }
// console.log(greet ("Ayush"))

// //example:
// function multiply(a,b){
//     return "product of a and b is....:" + a*b
// }
// console.log(multiply(7,5))

// function fullname(first,name){
//     return "first name and last name respectively are : "
// }
// console.log(fullname("ved","vaghasiya"))

//Example 2 :

// function even( num){
//     return num%2==0
// }
// console.log(even(4))


//example 2 or ...
// function isEven(num){
//     if(num%2==0){
//         return true
//     }else {
//         return false
//     }
// }
// console.log(isEven(5))

// // 
// function greet(){
//     return
// }
// let x = greet();
// console.log(x)

//Example---

// function isPositive(num){
//     if (num>0){
//         return true;
//     }
//     else{
//         return false
//     }
// }
// console.log(isPositive(-8585))

////2 method

// function isPositive(num){
// //     if (num>0){
// //         return true;
// //     }
// //     else{
// //         return false
// //     }
// return num >0 
// };

//  console.log(isPositive(-8585))


//ex

// function calculateAvg(x,y,z){
//     let avg = (x+y+z)/3;
//     return avg.toFixed(2)
// }
// let student1Avg=calculateAvg(55,88,66);
// let student2Avg=calculateAvg(55,58,66);
// let student3Avg=calculateAvg(95,68,36);

// // console.log(student1Avg,student2Avg,student3Avg)

// //ex
// function sumOfThree(a,b,c){
//     let sum=a+b+c
//     return sum
// }
// let result=sumOfThree(5,9,3);
// console.log(result)

//Function Scope : Variables outside the function are accessible everywhere

// //for example :
// let x =10;  //global scope
// function myFunc(){
//     console.log(x) //10 (acessible)
// }
// myFunc();
//     console.log(x) // 10(acessible)



// function displayAge(){
//     let age = 50
//     console.log(age)

// }
// displayAge()


// function main(){
//     function Helper(){
//         return "Helper function called"
//     }
//    return Helper
// }
//    console.log(main()())





// function calculateDimensions(N) {
//     function areaOfCircle() {
//         return 3.14 * N * N;
//     }

//     function perimeterOfCircle() {
//         return 2 * 3.14 * N;
//     }

//     return "Area of Circle: " + areaOfCircle() +
//            "\nPerimeter of Circle: " + perimeterOfCircle();
// }

// let result = calculateDimensions(5);
// console.log(result);


