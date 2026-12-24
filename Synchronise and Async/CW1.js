//ex-1
// console.log("Step-1")

// let start =Date.now();
// while(Date.now()-start<5000){

// }

// console.log("step-3")

//ex-2
//sync
// console.log('1')
// let start = Date.now();
// while (Date.now() - start < 5000) {}  // badhu atki jay 🚫
// console.log('2')
// console.log('3')


//async 

// console.log('1')
// setTimeout(() => console.log('2'), 5000)  // baju ma timer chale ⏱️
// console.log('3')


////////////////////////////////
// setTimeout(() => {
//   console.log('Hello bhai 👋')
// }, 3000)

// //3000 means 3000 mill seconds atle k 3 sec pachi chalse



/////////////////////////////////////////////////////////////////////////////////////////////////////

//FUNCTIONS
//1..
// 1. setTimeout=> built in func which takes 2 parameters if.e callback func and time in milliseconds and excute a callback after some delay

// setTimeout(()=>{
//     console.log("it will be printed after 4 sec ")
// },4000)




//2.
// let count =1
// let timer =setInterval(()=>{
//     console.log(count)
//     if(count==10){
//         clearInterval(timer)
//     }
//     count++
// },1000)


//mixed js question for the pratice of the praticals

//questions

//1
// q-1


// let arr = [75,85,95,45,65,35,45,25,30,26];
// count = 0
// total = 0
// failCount = 0
// for(let i=0;i<arr.length;i++){
//     total += arr[i]
//     if(arr[i] >= 35){
//         count +=1
//     }else{
//         failCount ++
//     }
    
// }
// let avg = total / count
// console.log(`Total Marks: ${total}`)
// console.log(`Average Marks: ${avg}`)
// console.log(`Pass Count: ${count}`)
// console.log(`Fail Count ${failCount}`)


//2
// let fizzCount = 0
// let BuzzCount = 0
// let FizzBuzzCount = 0

// let n = 1;

// while (n <= 100) {

//     if (n % 3 == 0 && n % 5 == 0) {
//         console.log("FizzBuzz")
//         FizzBuzzCount++
//     }
//     else if (n % 3 == 0) {
//         console.log("Fizz")
//         fizzCount++
//     }
//     else if (n % 5 == 0) {
//         console.log("Buzz")
//         BuzzCount++
//     }
//     else {
//         console.log(n)
//     }

//     n++
// }

// console.log("Fizz Count:", fizzCount)
// console.log("Buzz Count:", BuzzCount)
// console.log("FizzBuzz Count:", FizzBuzzCount)

