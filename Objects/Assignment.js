//SECTION 1...

//1.
// let book={
//     title:"rich dad poor dad",
//     author:"Robert T kiyosaki",
//     pages:600
// }
// console.log(book)

//2..
// let book={
//     title:"rich dad poor dad",
//     author:"Robert T kiyosaki",
//     pages:600,
//     isGood:true
// }
// console.log(book)

//3..
// const person = {
//     name: "Ved",
//     age: 18,
//     isStudent: true,

//     hobbies: ["Coding", "Gaming", "Cricket"],

//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat",
//         pincode: 382000
//     }
// };

// console.log(person);


//4...
// const person = {
//     name: "Ved",                  // String
//     age: 18,                      // Number
//     isStudent: true,              // Boolean

//     hobbies: ["Coding", "Gaming", "Cricket"],  // Array

//     address: {                    // Nested Object
//         city: "Ahmedabad",
//         state: "Gujarat"
//     },

//     greet: function() {            // Method
//         console.log("Hello!");
//     }
// };

// console.log(person);




//5..
// const student = {
//     name: "Ved",

//     greet: function() {
//         return "Hello, my name is " + this.name;
//     }
// };

// console.log(student.greet());

//SECTION 2//////////////////////////////////////////////////////

//1
// introDuction={
//     name:"Rahul",
//     age:18,
//     city:"surat"
// }

// console.log(introDuction)

//2..

// let productCart={
//     name:"Nike Shoes",
//     price:10000,
//     avabality:true
// }

// console.log(productCart)


//3...
// Object ma aapde related data ne ek j variable ni andar group kari shakiye chhiye. Ena thi code clean, organised ane data access karvu easy bane che.



//4..
// const book = {
//     title: "Atomic Habits",
//     author: "James Clear",
//     price: 500,
//     pages: 320,
//     isAvailable: true
// };


// const student = {
//     name: "Ved",
//     age: 18,
//     course: "B.Tech CSE",
//     college: "Coding Gita",
//     isStudent: true
// };


// console.log(student.name);
// console.log(student.college);

// console.log(book.title);
// console.log(book.author);


//5...

// let carName = "BMW";
// let carModel = "M5";
// let carYear = 2025;
// let carColor = "Black";
// let carPrice = 15000000;

// let car = {
//     name: carName,
//     model: carModel,
//     year: carYear,
//     color: carColor,
//     price: carPrice
// };

// console.log(car);



//section 3....


//1...

// const student={
//     name:"Ved",
//     age:18,
//     city:"Surat"

// }
// console.log(student)

//2..
// let student = new Object();

// student.name = "Ved";
// student.age = 19;
// student.course = "B.Tech CSE";

// console.log(student);

//3..

// function car(brand,model){
//     this.brand=brand;
//     this.model=model
// } 
// let car1=new car("BMW","M5");
// let car2=new car("toyota","fortuner")

// console.log(car1)
// console.log(car2)


//4..

// const studentInfo={
//     name:"raju",
//     age:18,
//     city:"Surat"

// }

// console.log(studentInfo)


//5...


// let student={
//     name:"Raju",
//     city:"surat",
//     course
// }

// let key ="name";
// //corect way
// console.log(student[key])

// //incorrect way

// console.log(student.key)


//////SECTION 5 /////////////////

//1...
// let student = {
//     name: "Ved",
//     age: 19
// };

// // Adding third property
// student.course = "B.Tech CSE";

// console.log(student);


//2..

// let student = {
//     name: "Ved",
//     age: 19
// };

// // Adding a property with a space in its key
// student["college name"] = "CodingGita";

// console.log(student);

//3..
// const emptyObject={}

// emptyObject["name"]="raju";
// emptyObject["age"]=18
// emptyObject["isPassed"]=true

// console.log(emptyObject)

//4..


// const student ={
//     city:"Surat"
// }

// student["age"]=18


// student["country"]="  IndiA"

// console.log(student)



//5..

// const student = {
//     name: "Ved"
// };

// // Adding properties using dot notation
// student.age = 19;
// student.city = "Surat";

// // Adding properties using bracket notation
// student["college name"] = "CodingGita";
// student["course"] = "B.Tech CSE";

// console.log(student);


//section 6 

// const student = {
//     name: "Ved",
//     age: 19,
//     city: "Surat",
//     marks: 85,
//     course: "B.Tech"
// };

// // 1. Print original object
// console.log("Original Student Object:");
// console.log(student);

// // 2. Update age using dot notation
// student.age = 20;

// // Update city using bracket notation
// student["city"] = "Ahmedabad";

// // 3. Update two more properties
// student.marks = 92;
// student["course"] = "B.Tech CSE";

// console.log("After Updating Two Properties:");
// console.log(student);

// // 4. Change number into string
// student.marks = "Excellent";

// console.log("After Changing Number to String:");
// console.log(student);

// // 5. Update properties using user-defined values
// let newName = prompt("Enter new student name:");
// let newAge = Number(prompt("Enter new age:"));
// let newCity = prompt("Enter new city:");

// student.name = newName;
// student["age"] = newAge;
// student.city = newCity;

// console.log("Final Updated Student Object:");
// console.log(student);


//section 7...

// const student = {
//     name: "Ved",
//     age: 19,
//     city: "Surat",
//     course: "B.Tech"
// };

// // 1. Delete one property
// delete student.age;

// console.log("After deleting age:");
// console.log(student);

// // 2. Try deleting a property that does not exist
// delete student.salary;

// console.log("After deleting a non-existing property:");
// console.log(student);

// // 3. Create an object with four properties and delete two
// const student2 = {
//     name: "Rahul",
//     age: 20,
//     city: "Ahmedabad",
//     marks: 85
// };

// delete student2.age;
// delete student2.marks;

// console.log("After deleting two properties:");
// console.log(student2);

// // 4. Delete a property only if it exists
// if ("city" in student) {
//     delete student.city;
// }

// console.log("After checking and deleting city:");
// console.log(student);

// // 5. Delete a property and try accessing it
// delete student.name;

// console.log("Accessing deleted property:");
// console.log(student.name);