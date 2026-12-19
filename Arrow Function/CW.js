//syntax    




// const greet = () => {
//     console.log("Hello Students!");
// };

// greet();



//1
// const add =(a,b)=>{
//     console.log(a+b)
// }
// add(10,20)





//2

// const greet =()=> "Good afternoon! "
// console.log(greet())

//3..
// const sayHi =name=>"hi "+name;
// console.log(sayHi("ved"))


//4...

// const findAvg=(a,b,c)=> let sum=a+b+c;sum/3;
// console.log(findAvg(10,20,30))


//error (multiple expression)



//another metho
// const findAvg=(a,b,c)=>(a+b+c)/3
// console.log(findAvg(10,20,30))



//5

// const add =(a=0,b=5)=>a+b;
// console.log(add())



//6.....

// let arr=[1,2,3,4,5,6]
// arr.forEach((ele))=>{
//     console.log(ele)
// }3






///FOR EACh  
//1
// let arr = [1, 2, 4, 5, 16];

// arr.forEach((ele, idx, arr) => {
//     console.log("The number " + (idx + 1) + " is " + ele + " and its square root is " + Math.sqrt(ele));
// });




//2..
// let arr = [1, 2, 3, 4];

// let newArr = arr.forEach((num) => {
//     return num * 2;
// });

// console.log(newArr);


//3...
// const nums=[1,4,9,16,25];
// let squaresArr=nums.map((num,index,arr)=>{
//     return Math.sqrt(num)
// })
// console.log(squaresArr)


// let nums = [10, 20, 30];

// nums.forEach((num, index, arr) => {
//     console.log("Current:", num);
//     console.log("Original array:", arr);
// });



//3
// let cart = {
//     product: [
//         { name: "i phone", price: 123, rating: "1223" },
//         { name: "i phone", price: 12333, rating: "1223" },
//         { name: "i phone", price: 12345, rating: "1223" }
//     ]
// };

// cart.product.forEach((ele, index, arr) => {
//     console.log("The product", index + 1, ele.price);
// });


//4



// let arr=[1,2,3,4,5,6,7]
//  let filteredArr=arr.filter((num)=>{
//     if(num%2==0){
//         return num 
//     }
// })

// console.log(filteredArr)




////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// reduce Syntax 

// Array.reduce((acc,curr,index,array)=>{
    
// })

//1...
// let arr=[10,20,30];
// let sum=arr.reduce((acc,curr)=>{
//     return acc+curr
// },0)
// console.log(sum)



//2.

// let nums=[100,78,77,66,99,88]
// let max=nums.reduce((acc,curr)=>{
//     return curr>acc ? curr:acc
// },nums[0]);
// console.log(max)



//3..

const cart = {
    products: [
        { name: "Samsung TV", price: 25000, rating: 4.5 },
        { name: "REDMI SmartPhone", price: 13000, rating: 4.1 },
        { name: "LG fridge", price: 40000, rating: 4.9 }
    ]
}

let products = cart.products.reduce((acc, curr) => {
    acc.push(curr.name);
    return acc;
}, []);

console.log(products);




//4

let studentName = "krishnakant";

let studentArr = studentName.split("");

// console.log(studentArr);

let freqObj = studentArr.reduce((acc, curr, index, arr) => {

    if (acc[curr] === undefined) {
        acc[curr] = 1;
    }
    else {
        acc[curr]++;
    }

    return acc;

}, {});

console.log(freqObj);