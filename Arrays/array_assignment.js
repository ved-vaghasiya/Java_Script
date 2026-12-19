// //1....

// // 1. Definition of an array in JavaScript
// // An array is a data structure used to store multiple values in a single variable.


// // 2. Technical term for the position of a value inside an array
// // Index


// // 3. At which number does the index of an array always start?
// // 0 (Zero-based indexing)


// // 4. What value is stored at index 2?
// var numbers = [10, 20, 30, 40];

// console.log(numbers[2]); // Output: 30


// // 5. What is the index of the number 40?
// console.log(numbers.indexOf(40)); // Output: 3


// //2...

// // # 2. Creating Arrays

// // 1. What are the two ways to create an array in JavaScript?
// // Method 1: Array Literal []
// // Method 2: Array Constructor new Array()


// // 2. Which method is recommended?
// // Array Literal []


// // 3. Create an array named students using the recommended method
// var students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];


// // 4. Create an array named marks using the Array constructor
// var marks = new Array(85, 90, 78);


// // 5. What keyword is used when instantiating an array using the constructor approach?
// // new


// // 3 Acessing Values in an Array


// // # 3. Accessing Values in an Array

// // 1. What do you use to access a specific value stored in an array?
// // Square brackets [] with the index number


// // 2. What does students[0] output?
// var students = ["Jenil", "Mahir", "Priyesha"];

// console.log(students[0]); // Output: Jenil


// // 3. What does students[2] output?
// console.log(students[2]); // Output: Priyesha


// // 4. What happens when accessing an index that does not exist?
// console.log(students[10]); // Output: undefined


// // 5. Log the first element of an array named colors
// var colors = ["Red", "Blue", "Green"];

// console.log(colors[0]); // Output: Red


// //4  Updating Values

// // 1. How do you update a specific value inside an existing JavaScript array?
// // By accessing its index and assigning a new value using the = operator.


// //2
// var marks=[80,75,90];
// marks[1]=95
// console.log(marks)

// //3 
// // [80,95,90]

// //4
// //NO

// //5
// //yes 
// //example
// var numbers = [10, 20, 30];

// numbers[5] = 60;

// console.log(numbers);


//5 Array Length

//1 Length.

//2.
// var arr = [1,2,3,4];
// console.log(arr.length)
// //output - 4


//3.
// var arr = [];
// console.log(arr.length)

// //output =0

//4..
// The length property is useful because it tells us the total number of elements in an array.

// It helps us:
// - Know how many elements are present.
// - Access the last element.
// - Use loops to iterate through all elemen


// //5...
// : No, length is a property, not a function. It does not require parentheses ().



///6.........Looping Through Arrays


// //1.............
// // There are two loops :
// // 1.For loop
// // 2.while loop


// // //2...
// // The condition is i < n, where n is the array's length.


// // 3. While loop: Increment (i++) is placed after array access.
// let students = ["Ved", "Rahul", "Raj"];

// let i = 0;

// while (i < students.length) {
//     console.log(students[i]); // Access array element
//     i++;                      // Increment after accessing
// }


// // 4. Traditional for loop: Print every student.
// for (let i = 0; i < students.length; i++) {
//     console.log(students[i]);
// }


// // 5. Using <= instead of <: It prints undefined for the extra index.
// for (let i = 0; i <= students.length; i++) {
//     console.log(students[i]);
// }


// // 6. for...of loop: Print every subject.
// let subject = ["Python", "JavaScript", "HTML", "CSS"];

// for (let sub of subject) {
//     console.log(sub);
// }


// // 7. Advantage of for...of:
// // It directly accesses values without needing an index or manual increment.

//8..
// const colors = ["Red","Blue","Green"];
// for (const color of colors) {
//     console.log(color, indexOf(color))
// }
// //referencee error 
// //because indexOf() is an array method, so you must call it using the array name.


// 7 Ading Elements to Arrays
// // 1. push() method adds an element at the end of an array.

// // 2. unshift() method adds an element at the beginning of an array.

// // 3. Add 4 at the end of the array.
// let nums = [1, 2, 3];

// nums.push(4);
// console.log(nums); // [1, 2, 3, 4]

// // 4. Add 0 at the beginning of the array.
// nums.unshift(0);
// console.log(nums); // [0, 1, 2, 3, 4]

// // 5. True: push() and unshift() both modify the original array.


// 8. Removing Elements

// 1. pop() method removes the last element of an array.

// 2. shift() method removes the first element of an array.

// 3. pop() removes the last element (500) from the array.
let nums = [100, 200, 300, 400, 500];

nums.pop();
console.log(nums); // [100, 200, 300, 400]

// 4. shift() removes the first element (100) from the array.
nums.shift();
console.log(nums); // [200, 300, 400]

// 5. Both pop() and shift() return the removed element and modify the original array.


// 9. Searching in Arrays

// 1. indexOf() returns the index of the searched value if it is found.

// 2. indexOf() returns -1 if the searched value is not present.

// 3. Find the index of "Mahir".
const names = ["Jenil", "Mahir", "Arjun"];

console.log(names.indexOf("Mahir")); // 1

// 4. Find the index of "Krishna".
console.log(names.indexOf("Krishna")); // -1

// 5. Find the index of "Priyesha" in the students array.
let students = ["Ved", "Priyesha", "Rahul"];

console.log(students.indexOf("Priyesha")); // 1