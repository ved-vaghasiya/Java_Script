// //A...
// //1...
// var num = 10;
// if(num%5==0){
//     console.log("is divisible")
// }

// //2..
// let age= 67;
// if(age>60){
//     console.log("is a senior citizen")

// }

// //3
// var num = 1000;
// if(num>100){
//     console.log("it's a big number...")

// }


// //4
// var temp = 5;
// if (temp<10){
//     console.log("veery cold ")
// }

// //5
// var marks = 100;
// if(marks==100){
//     console.log("full marks")
// }

// //6
// var num=-3
// if(num<0){
//     console.log("it's a nrgative number ")
// }

// //7
// // 7. Check Empty String
// let string = "";

// if (string === "") {
//     console.log("No input provided");
// }


// // 8. Check Century Year
// let year = 2000;

// if (year % 100 === 0) {
//     console.log("Century Year");
// }


// // 9. Check Positive Even Number
// let number = 10;

// if (number > 0 && number % 2 === 0) {
//     console.log("Positive Even Number");
// }


// // 10. Check Valid Marks
// let marks = 75;

// if (marks >= 35 && marks <= 100) {
//     console.log("Valid Marks");
// }

//B..
// 8. Password Check
// let password = "admin123";

// if (password == "admin123") {
//     console.log("Login Successful");
// } else {
//     console.log("Incorrect Password");
// }


// // 9. Leap Year
// let year = 2024;

// if (year % 4 == 0) {
//     console.log("Leap Year");
// } else {
//     console.log("Not a Leap Year");
// }


// // 10. Greater of Two Numbers
// let num1 = 25;
// let num2 = 40;

// if (num1 > num2) {
//     console.log("Greater =", num1);
// } else {
//     console.log("Greater =", num2);
// }


// // 11. Positive, Negative, or Zero
// let num = -10;

// if (num >= 0) {
//     if (num == 0) {
//         console.log("Zero");
//     } else {
//         console.log("Positive");
//     }
// } else {
//     console.log("Negative");
// }

//C if..else..if...else
// // 1. Season Based on Month
// let month = 1;

// if (month == 12 || month == 1 || month == 2) {
//     console.log("Winter");
// } else if (month == 3 || month == 4 || month == 5) {
//     console.log("Summer");
// } else if (month == 6 || month == 7 || month == 8) {
//     console.log("Monsoon");
// } else if (month == 9 || month == 10 || month == 11) {
//     console.log("Autumn");
// } else {
//     console.log("Invalid Month");
// }


// // 2. Tax Calculator
// let income = 800000;
// let tax;

// if (income < 300000) {
//     tax = 0;
// } else if (income <= 700000) {
//     tax = income * 0.05;
// } else if (income <= 1000000) {
//     tax = income * 0.10;
// } else {
//     tax = income * 0.15;
// }

// console.log("Tax =", tax);


// // 3. Student Score
// let score = 85;

// if (score >= 90) {
//     console.log("Outstanding");
// } else if (score >= 70) {
//     console.log("Good");
// } else if (score >= 40) {
//     console.log("Average");
// } else {
//     console.log("Needs Improvement");
// }


// // 4. Vehicle Speed
// let speed = 65;

// if (speed < 40) {
//     console.log("Slow");
// } else if (speed <= 80) {
//     console.log("Normal");
// } else {
//     console.log("Fast");
// }


// // 5. Height
// let height = 175;

// if (height < 150) {
//     console.log("Short");
// } else if (height <= 170) {
//     console.log("Average");
// } else {
//     console.log("Tall");
// }


// // 6. Weekday or Weekend
// let day = 6;

// if (day >= 1 && day <= 5) {
//     console.log("Weekday");
// } else if (day == 6 || day == 7) {
//     console.log("Weekend");
// } else {
//     console.log("Invalid Day");
// }


// // 7. Electricity Bill
// let units = 120;
// let bill;

// if (units <= 50) {
//     bill = units * 2;
// } else if (units <= 150) {
//     bill = units * 4;
// } else {
//     bill = units * 6;
// }

// console.log("Electricity Bill = ₹" + bill);


// // 8. Attendance
// let attendance = 82;

// if (attendance >= 90) {
//     console.log("Excellent");
// } else if (attendance >= 75) {
//     console.log("Good");
// } else if (attendance >= 50) {
//     console.log("Satisfactory");
// } else {
//     console.log("Poor");
// }


// // 9. Highest of Three Marks
// let mark1 = 78;
// let mark2 = 92;
// let mark3 = 85;

// if (mark1 >= mark2 && mark1 >= mark3) {
//     console.log("Highest Mark =", mark1);
// } else if (mark2 >= mark1 && mark2 >= mark3) {
//     console.log("Highest Mark =", mark2);
// } else {
//     console.log("Highest Mark =", mark3);
// }


// // 10. Positive/Negative Even/Odd
// let number = -7;

// if (number == 0) {
//     console.log("Zero");
// } else if (number > 0 && number % 2 == 0) {
//     console.log("Positive Even");
// } else if (number > 0 && number % 2 != 0) {
//     console.log("Positive Odd");
// } else if (number < 0 && number % 2 == 0) {
//     console.log("Negative Even");
// } else {
//     console.log("Negative Odd");
// }

//D...
// // 1. Number Greater Than 10 and Divisible by 3
// let num = 15;

// if (num > 10) {
//     if (num % 3 == 0) {
//         console.log("Number is greater than 10 and divisible by 3");
//     } else {
//         console.log("Number is greater than 10 but not divisible by 3");
//     }
// } else {
//     console.log("Number is not greater than 10");
// }


// // 2. Voting Eligibility
// let age = 20;
// let voterID = true;

// if (age >= 18) {
//     if (voterID == true) {
//         console.log("Can Vote");
//     } else {
//         console.log("No Voter ID");
//     }
// } else {
//     console.log("Not Eligible to Vote");
// }


// // 3. Student Marks
// let marks = 85;

// if (marks >= 40) {
//     if (marks >= 80) {
//         console.log("Passed with Distinction");
//     } else {
//         console.log("Passed");
//     }
// } else {
//     console.log("Failed");
// }


// // 4. ATM System
// let pin = 1234;
// let correctPin = 1234;
// let balance = 10000;
// let withdrawal = 5000;

// if (pin == correctPin) {
//     if (balance >= withdrawal) {
//         console.log("Withdrawal Successful");
//     } else {
//         console.log("Insufficient Balance");
//     }
// } else {
//     console.log("Incorrect PIN");
// }


// // 5. Leap Year
// let year = 2000;

// if (year % 4 == 0) {
//     if (year % 100 == 0) {
//         if (year % 400 == 0) {
//             console.log("Leap Year");
//         } else {
//             console.log("Not a Leap Year");
//         }
//     } else {
//         console.log("Leap Year");
//     }
// } else {
//     console.log("Not a Leap Year");
// }


// // 6. Valid Email
// let email = "student@example.com";

// if (email.includes("@")) {
//     if (email.endsWith(".com")) {
//         if (email.length > 10) {
//             console.log("Valid Email");
//         } else {
//             console.log("Email length is too short");
//         }
//     } else {
//         console.log("Email must end with .com");
//     }
// } else {
//     console.log("Invalid Email");
// }


// // 7. Online Shopping Discount
// let cartTotal = 2000;
// let premiumMember = true;
// let finalAmount;

// if (cartTotal >= 1000) {
//     if (premiumMember == true) {
//         finalAmount = cartTotal - (cartTotal * 0.20);
//     } else {
//         finalAmount = cartTotal - (cartTotal * 0.10);
//     }
// } else {
//     finalAmount = cartTotal;
// }

// console.log("Final Amount = ₹" + finalAmount);


// // 8. Positive, Even and Divisible by 4
// let number = 16;

// if (number > 0) {
//     if (number % 2 == 0) {
//         if (number % 4 == 0) {
//             console.log("Positive Even and Divisible by 4");
//         } else {
//             console.log("Positive Even but not Divisible by 4");
//         }
//     } else {
//         console.log("Positive Odd");
//     }
// } else {
//     console.log("Number is not Positive");
// }


// // 9. Job Eligibility
// let candidateAge = 25;
// let graduation = true;
// let experience = 3;

// if (candidateAge >= 21 && candidateAge <= 30) {
//     if (graduation == true) {
//         if (experience >= 2) {
//             console.log("Eligible for Interview");
//         } else {
//             console.log("Not Eligible - Less Experience");
//         }
//     } else {
//         console.log("Not Eligible - No Graduation Degree");
//     }
// } else {
//     console.log("Not Eligible - Age Criteria Not Met");
// }


// // 10. Exam Eligibility
// let present = true;
// let internalMarks = 35;
// let externalMarks = 40;

// if (present == true) {
//     if (internalMarks >= 30) {
//         if (externalMarks >= 35) {
//             console.log("Eligible for Final Exam");
//         } else {
//             console.log("Not Eligible - External Marks Less Than 35");
//         }
//     } else {
//         console.log("Not Eligible - Internal Marks Less Than 30");
//     }
// } else {
//     console.log("Not Eligible - Student is Absent");
// }

// Q1. Check if a number is greater than 10
// let num = 15;

// if (num > 10) {
//     if (num % 3 == 0) {
//         console.log("Number is greater than 10 and divisible by 3");
//     } else {
//         console.log("Number is greater than 10 but not divisible by 3");
//     }
// } else {
//     console.log("Number is not greater than 10");
// }


// // Q2. Age and Voter ID
// let age = 20;
// let voterId = "yes";

// if (age >= 18) {
//     if (voterId == "yes") {
//         console.log("Can Vote");
//     } else {
//         console.log("Cannot Vote");
//     }
// } else {
//     console.log("Cannot Vote");
// }


// // Q3. Student Marks
// let marks = 85;

// if (marks >= 40) {
//     if (marks >= 80) {
//         console.log("Passed with Distinction");
//     } else {
//         console.log("Passed");
//     }
// } else {
//     console.log("Failed");
// }


// // Q4. Simple ATM System
// let pin = 1234;
// let correctPin = 1234;
// let balance = 5000;
// let withdrawal = 2000;

// if (pin == correctPin) {
//     if (withdrawal <= balance) {
//         console.log("Withdrawal Successful");
//         console.log("Remaining Balance:", balance - withdrawal);
//     } else {
//         console.log("Insufficient Balance");
//     }
// } else {
//     console.log("Incorrect PIN");
// }


// // Q5. Leap Year
// let year = 2024;

// if (year % 4 == 0) {
//     if (year % 100 == 0) {
//         if (year % 400 == 0) {
//             console.log("Leap Year");
//         } else {
//             console.log("Not a Leap Year");
//         }
//     } else {
//         console.log("Leap Year");
//     }
// } else {
//     console.log("Not a Leap Year");
// }


// // Q6. Email Validation
// let email = "vedvaghasiya@gmail.com";

// if (email.includes("@")) {
//     if (email.endsWith(".com")) {
//         if (email.length > 10) {
//             console.log("Valid Email");
//         } else {
//             console.log("Email length is too short");
//         }
//     } else {
//         console.log("Email must end with .com");
//     }
// } else {
//     console.log("Email must contain @");
// }


// // Q7. Online Shopping
// let cartTotal = 1500;
// let premiumMember = "yes";

// if (cartTotal >= 1000) {
//     if (premiumMember == "yes") {
//         let discount = cartTotal * 0.20;
//         let finalAmount = cartTotal - discount;

//         console.log("20% Discount");
//         console.log("Final Amount:", finalAmount);
//     } else {
//         let discount = cartTotal * 0.10;
//         let finalAmount = cartTotal - discount;

//         console.log("10% Discount");
//         console.log("Final Amount:", finalAmount);
//     }
// } else {
//     console.log("No Discount");
//     console.log("Final Amount:", cartTotal);
// }


// // Q8. Positive, Even and Divisible by 4
// let number = 16;

// if (number > 0) {
//     if (number % 2 == 0) {
//         if (number % 4 == 0) {
//             console.log("Positive Even and Divisible by 4");
//         } else {
//             console.log("Positive Even but not divisible by 4");
//         }
//     } else {
//         console.log("Positive but Odd");
//     }
// } else {
//     console.log("Number is not positive");
// }


// // Q9. Job Eligibility Checker
// let candidateAge = 25;
// let graduation = "yes";
// let experience = 3;

// if (candidateAge >= 21 && candidateAge <= 30) {
//     if (graduation == "yes") {
//         if (experience >= 2) {
//             console.log("Eligible for Interview");
//         } else {
//             console.log("Not Eligible: Less than 2 years experience");
//         }
//     } else {
//         console.log("Not Eligible: Graduation degree required");
//     }
// } else {
//     console.log("Not Eligible: Age must be between 21 and 30");
// }


// // Q10. Exam Eligibility
// let present = "yes";
// let internalMarks = 35;
// let externalMarks = 40;

// if (present == "yes") {
//     if (internalMarks >= 30) {
//         if (externalMarks >= 35) {
//             console.log("Eligible for Final Exam");
//         } else {
//             console.log("Not Eligible: External marks are less than 35");
//         }
//     } else {
//         console.log("Not Eligible: Internal marks are less than 30");
//     }
// } else {
//     console.log("Not Eligible: Student is absent");
// }


//D...
// E] SWITCH STATEMENT - 10 QUESTIONS


// Q1. Month Number and Number of Days

// let month = 2;

// switch (month) {
//     case 1:
//         console.log("31 days");
//         break;

//     case 2:
//         console.log("28 days");
//         break;

//     case 3:
//         console.log("31 days");
//         break;

//     case 4:
//         console.log("30 days");
//         break;

//     case 5:
//         console.log("31 days");
//         break;

//     case 6:
//         console.log("30 days");
//         break;

//     case 7:
//         console.log("31 days");
//         break;

//     case 8:
//         console.log("31 days");
//         break;

//     case 9:
//         console.log("30 days");
//         break;

//     case 10:
//         console.log("31 days");
//         break;

//     case 11:
//         console.log("30 days");
//         break;

//     case 12:
//         console.log("31 days");
//         break;

//     default:
//         console.log("Invalid month");
// }


// // Q2. Vowel or Consonant

// let character = "a";

// switch (character) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("Vowel");
//         break;

//     default:
//         console.log("Consonant");
// }


// // Q3. Season using Multiple Cases

// let seasonNumber = 3;

// switch (seasonNumber) {
//     case 1:
//     case 2:
//         console.log("Winter");
//         break;

//     case 3:
//     case 4:
//         console.log("Summer");
//         break;

//     default:
//         console.log("Invalid number");
// }


// // Q4. Class Based on Marks using switch(true)

// let marks = 78;

// switch (true) {
//     case marks >= 75:
//         console.log("Distinction");
//         break;

//     case marks >= 60:
//         console.log("1st Class");
//         break;

//     case marks >= 50:
//         console.log("2nd Class");
//         break;

//     case marks >= 35:
//         console.log("3rd Class");
//         break;

//     default:
//         console.log("Failed");
// }


// // Q5. Nested Switch - Role and Action

// let role = "admin";
// let action = "create";

// switch (role) {

//     case "admin":

//         switch (action) {
//             case "create":
//                 console.log("Creating item");
//                 break;

//             case "edit":
//                 console.log("Editing item");
//                 break;

//             case "delete":
//                 console.log("Deleting item");
//                 break;

//             default:
//                 console.log("Invalid action");
//         }

//         break;

//     case "user":
//         console.log("Limited Access");
//         break;

//     default:
//         console.log("Invalid role");
// }


// // Q6. Predict Output and Correct the Code

// let fruit = "mango";

// switch (fruit) {
//     case "apple":
//         console.log("Apple is red");
//         break;

//     case "mango":
//         console.log("Mango is yellow");
//         break;

//     case "banana":
//         console.log("Banana is yellow");
//         break;

//     default:
//         console.log("Unknown fruit");
// }


// // Q7. Number, String, Boolean, null and undefined

// let value = 0;

// switch (value) {

//     case 0:
//         console.log("Number 0");
//         break;

//     case "0":
//         console.log("String 0");
//         break;

//     case false:
//         console.log("Boolean false");
//         break;

//     case null:
//         console.log("Null");
//         break;

//     case undefined:
//         console.log("Undefined");
//         break;

//     default:
//         console.log("Unknown value");
// }


// // Q8. Tricky Calculator

// let num1 = 10;
// let num2 = 3;
// let operator = "**";

// switch (operator) {

//     case "+":
//         console.log("Result:", num1 + num2);
//         break;

//     case "-":
//         console.log("Result:", num1 - num2);
//         break;

//     case "*":
//         console.log("Result:", num1 * num2);
//         break;

//     case "/":
//         if (num2 == 0) {
//             console.log("Cannot divide by zero");
//         } else {
//             console.log("Result:", num1 / num2);
//         }
//         break;

//     case "%":
//         console.log("Result:", num1 % num2);
//         break;

//     case "**":
//         console.log("Result:", num1 ** num2);
//         break;

//     default:
//         console.log("Invalid operator");
// }


// // Q9. Beginning, Middle or End of Month

// let day = 25;

// switch (true) {

//     case day >= 1 && day <= 10:
//         console.log("Beginning of the month");
//         break;

//     case day >= 11 && day <= 20:
//         console.log("Middle of the month");
//         break;

//     case day >= 21 && day <= 31:
//         console.log("End of the month");
//         break;

//     default:
//         console.log("Invalid day");
// }


// // Q10. Online Food Ordering System

// let category = "veg";
// let item = "pizza";
// let size = "full";

// switch (category) {

//     case "veg":

//         switch (item) {

//             case "pizza":

//                 switch (size) {
//                     case "half":
//                         console.log("Order: Veg Pizza - Half - ₹150");
//                         break;

//                     case "full":
//                         console.log("Order: Veg Pizza - Full - ₹250");
//                         break;

//                     default:
//                         console.log("Invalid size");
//                 }

//                 break;

//             case "burger":

//                 switch (size) {
//                     case "half":
//                         console.log("Order: Veg Burger - Half - ₹80");
//                         break;

//                     case "full":
//                         console.log("Order: Veg Burger - Full - ₹120");
//                         break;

//                     default:
//                         console.log("Invalid size");
//                 }

//                 break;

//             default:
//                 console.log("Invalid veg item");
//         }

//         break;


//     case "nonveg":

//         switch (item) {

//             case "pizza":

//                 switch (size) {
//                     case "half":
//                         console.log("Order: Chicken Pizza - Half - ₹200");
//                         break;

//                     case "full":
//                         console.log("Order: Chicken Pizza - Full - ₹350");
//                         break;

//                     default:
//                         console.log("Invalid size");
//                 }

//                 break;

//             case "burger":

//                 switch (size) {
//                     case "half":
//                         console.log("Order: Chicken Burger - Half - ₹120");
//                         break;

//                     case "full":
//                         console.log("Order: Chicken Burger - Full - ₹180");
//                         break;

//                     default:
//                         console.log("Invalid size");
//                 }

//                 break;

//             default:
//                 console.log("Invalid nonveg item");
//         }

//         break;


//     default:
//         console.log("Invalid category");
// }

// F Ternary Operaator Question ......
//1 
// let num =21;
// let result=num%7==0 ? "Divisbile by 7 ": "Not Divisble by 7 ";
// console.log(result)

// //2..
// var temp = 44
// let result=temp >30 ? "Hot day ": "Pleasant day ";
// console.log(result)

// TERNARY OPERATOR
// Q3 to Q8


// // Q3. Greater of Three Numbers

// let a = 25;
// let b = 40;
// let c = 30;

// let greater =
//     a > b
//         ? (a > c ? a : c)
//         : (b > c ? b : c);

// console.log("Greater number:", greater);


// // Q4. Student Marks Classification

// let marks = 68;

// let result4 =
//     marks >= 75 ? "Distinction" :
//     marks >= 60 ? "First Class" :
//     marks >= 50 ? "Second Class" :
//     marks >= 35 ? "Pass" :
//     "Fail";

// console.log(result4);


// // Q5. Positive/Negative and Even/Odd

// let number = -7;

// let result5 =
//     number == 0 ? "Zero" :
//     number > 0
//         ? (number % 2 == 0 ? "Positive Even" : "Positive Odd")
//         : (number % 2 == 0 ? "Negative Even" : "Negative Odd");

// console.log(result5);


// // Q6. Leap Year

// let year = 2024;

// let result6 =
//     year % 4 == 0
//         ? (year % 100 != 0
//             ? "Leap Year"
//             : (year % 400 == 0
//                 ? "Leap Year"
//                 : "Not a Leap Year"))
//         : "Not a Leap Year";

// console.log(result6);


// // Q7. Role and Action

// let role = "admin";
// let action = "delete";

// let result7 =
//     role == "admin"
//         ? (action == "delete"
//             ? "Admin Delete"
//             : action == "edit"
//             ? "Admin Edit"
//             : "Admin Other")
//         : role == "user"
//         ? (action == "view"
//             ? "User View"
//             : "User Restricted")
//         : "Invalid Role";

// console.log(result7);


// // Q8. Discount and Final Amount

// let cartTotal = 3500;

// let result8 =
//     cartTotal >= 5000
//         ? {
//             discount: "20%",
//             finalAmount: cartTotal - (cartTotal * 0.20)
//         }
//         : cartTotal >= 2000
//         ? {
//             discount: "10%",
//             finalAmount: cartTotal - (cartTotal * 0.10)
//         }
//         : cartTotal >= 1000
//         ? {
//             discount: "5%",
//             finalAmount: cartTotal - (cartTotal * 0.05)
//         }
//         : {
//             discount: "0%",
//             finalAmount: cartTotal
//         };

// console.log("Discount:", result8.discount);
// console.log("Final Amount:", result8.finalAmount);