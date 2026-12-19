
// //FOR LOOP SYNTAX 
// for (initialization; condition; increment/decrement) {
//      // Code to repeat
//  }

//EXAMPLE 1:
// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//     sum += i;
// }
// console.log("Sum: " + sum);
// // Output: Sum: 55

// //EXAMPLE2..
// // for (let i =-10 ; i<=10;i++){
// //     if (i%2!=0){
// //         console.log(i)
// //     }
// //     else(i%2==0)
// //     {
// //         console.log(i)
// //     }
       
        
        
// }

// //EXAMPLE 3...
// let n = 5;
// let factorial = 1;
// for (let i = 1; i <= n; i++) {
//     factorial *= i;
// }
// console.log("Factorial of " + n + " is " + factorial);
// // Output: Factorial of 5 is 120


// //EXAMPLE4...
// i=1
// for (let i = 1; i<=10 ; i++){
//     console.log("7","*",i,"=",7*i)
// }


//Q1..

// for (let i =1 ;i<=5;i++){
//     console.log(i)

// }

//Q2..
// let bag =""

// for(let i=1;i<=5;i++){
//     bag+=i+" "

// }
// console.log(bag)


//Q3..
//part-1
// let bag =""

// for(let i=1;i<=5;i++){
//     bag+="Hello" +" "

// }
// console.log(bag)

//part-2
// for(let i=1;i<=5;i++){
//     console.log("hello")
// }

//Q4..
// let sum = 1 ;
// for (let i=1;i<=5;i++){
//     sum=sum*i
// }
// console.log(sum)

// //q5...
// for (let i=1;i<=10;i++){
//     console.log("9","*",i,"=",9*i)
   
// }

//Q6..
// let arr =[10,20,30,40,50,60,70,80,90,100]
// for(let i=0;i<=arr.length-1;i++){
//     console.log(arr[i])
// }

//Q7..
// let str ="Coding gita"
// for(let i=0;i<=str.length-1 ;i++){
//     console.log(str[i])
// }

//Q8..
// let bag = ""
// let str= "Coding Gita"
// for(let i=0;i<str.length; i++){
//     bag+=str[i] + " "
// }
// console.log(bag)

// for(let i=1;i<=15;i++){
//     if(i%3==0){
//         continue
    
//     }    

//     console.log(i)
// }

//Q9..
// for(let  i=1;i<=20;i++){
//     console.log(i)
//     if (i==13){
//         break
//     }
//     console.log(i);
// }
// //Q10..

// for(let  i=1;i<=30;i++){
    
//     if (i%3==0 && i%7==0){
//         break
//     }
//     console.log(i);
// }

//Q11..
// for(let  i=1;i<=20;i++){
    
//     if (i%2==0){
//         continue
//     }
//     console.log(i);
// }

//Q12

// for(let  i=1;i<=25;i++){
//     if (i%(i**0.5) == 0){
//         continue
//     }
//     console.log(i);
// }

// ..REVERSE FOR LOOP SYNTAX

// for(let i = 1; i<=5;i--){
//     console.log(i)
// }

// for (let i=10;i>=1;i--){
//     console.log("8","*",i,"=",8*i)
   
// }

//Patern printing
//1

// for(let i = 0 ;i <=5;i++ ){
//     let bag = ""
//     for(let j = 1;j<=5;j++){
//         bag+="* "
//     }
//     console.log(bag)
// }

// 2...
// for(let i=0;i<=5;i++){
//     let bag=""
//     for(let j=1 ;j<=i;j++){
//         bag +=" * "

//     }
//     console.log(bag)
// }

//3..
// for(let i=1;i<=5;i++){
//     bag=""
//     for(let j=1;j<=i;j++){
//         if(j==1||j==i||i==5){
//             bag+=" * "

//         }
//        else{
//         bag+= "  "
//        } 
//     }
//     console.log(bag)
// }

//4.


// for(let i=1;i<=5;i++){
//     let bag = ""
//     for(let j=1;j<=6-i;j++){
//     bag+= j + " "
// }
// console.log(bag)
// }


//ARRAY AND MATRIX

let arr=[1,2,3]
console.log(arr[1])

let matrix=[
    [1,2,3],
    [4,5,7],
    [5,6,34]
]
console.log(matrix[2][2])