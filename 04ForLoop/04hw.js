//Part I]-For Loop :::
//1
// let temperature = [28,32,25,40,18,350];
// let count = 0;
// for(let i = 0 ;i<temperature.length;i++){
//     if(temperature[i]>30){
//         count++
//     }
// }
// console.log(count)


// //2...
// let num = 4729;
// let sum = 0;
// for(;num>0;num=Math.floor(num/10)){
//     let digit =num%10
//     sum+=digit;

// }
// console.log("Sum of all digits ",sum)


// //3...
// for(let i =1 ;i<=100;i++){
//     if(i%3==0 && i%5==0 && i%7!=0){
//          console.log(i)
//     }
   
// }
//4...
// let str = "JavaScript";
// let result = "";

// for (let i = 0; i < str.length; i++) {
//     if (
//         str[i] != "a" &&
//         str[i] != "e" &&
//         str[i] != "i" &&
//         str[i] != "o" &&
//         str[i] != "u"
//     ) {
//         result = result + str[i];
//     }
// }

// console.log(result);

//5...

// largestnum=0
// smallestnum=0
// a=[10,52,2,39,89,99]

// for(i=0;i<a.length;i++){
//     b=a[i]
//     console.log(largestnum)
//     if(largestnum<b){
//         // if(largestnum )
//         largestnum = b
//     }
// }
// console.log(largestnum)
// console.log(b)


// largestnum=0
// smallestnum=0
// a=[-12,34,56,787,23,0,88,-85,96]

// for(i=0;i<a.length;i++){
//     b=a[i]
    
//     c=largestnum
    
//     if(largestnum<b){
//         // if(largestnum )
//         largestnum = b
//     }
// }
// console.log(largestnum)
// console.log(b)
// console.log(c)

// //6...
// let num = 34;
// let flag = false;

// for (let i = 0; i <= num; i++) {
//     if (i * i === num) {
//         flag = true;
//     }
// }

// if (flag) {
//     console.log("Perfect Square");
// } else {
//     console.log("Not a Perfect Square");
// }

//7...
// c=1
// bag=""
// for (let i=1;i<=8;i++){
//     bag+=c+" "
//     c=2**i
    
// }
// console.log(bag)

// //10

// let num =10;
// let bag = ""
// while (num>0){
//     let remainder=num%2
//     bag+=remainder
//     num=Math.floor(num/2)

// }
// // console.log(bag)
// let binary=""
// for(let i=bag.length-1; i>=0;i--){
//     binary+=bag[i]

// }
// console.log(binary)