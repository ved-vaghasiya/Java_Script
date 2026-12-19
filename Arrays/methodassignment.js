//  ```javascript
//  // ==========================================
//  // 1. PUSH()
//  // ==========================================

//  // Q1
//  let colors = ["Red", "Blue", "Green"];
//  colors.push("Yellow", "Black");
//  console.log(colors);

//  // Q2
//  let numbers = [];
//  numbers.push(5);
//  numbers.push(10);
//  numbers.push(15);
//  console.log(numbers);

//  // Q3
//  let arr = ["Pen", "Book"];
//  arr.push("Eraser", "Scale");
//  console.log(arr);

//  // Q4
//  // push() adds elements at the end of an array.

//  // Q5
//  // push() modifies the original array.


//  // ==========================================
//  // 2. POP()
//  // ==========================================

//  // Q1
//  let nums = [10, 20, 30, 40, 50];
//  let removed1 = nums.pop();
//  let removed2 = nums.pop();
//  console.log(nums);
//  console.log(removed1, removed2);

//  // Q2
//  let colors2 = ["Red", "Blue", "Green"];
//  let removed3 = colors2.pop();
//  console.log(colors2);
//  console.log(removed3);

//  // Q3
//  let arr2 = [100, 200, 300, 400];
//  let value = arr2.pop();
//  console.log(value);
//  console.log(arr2);

//  // Q4
//  // pop() returns the removed last element.

//  // Q5
//  // pop() on an empty array returns undefined.


//  // ==========================================
//  // 3. UNSHIFT()
//  // ==========================================

//  // Q1
//  let subjects = ["CSS", "JavaScript"];
//  subjects.unshift("HTML");
//  console.log(subjects);

//  // Q2
//  let numbers2 = [20, 30];
//  numbers2.unshift(5, 10);
//  console.log(numbers2);

//  // Q3
//  let cities = [];
//  cities.unshift("Ahmedabad");
//  cities.unshift("Surat");
//  cities.unshift("Rajkot");
//  console.log(cities);

//  // Q4
//  // unshift() adds elements at the beginning.

//  // Q5
//  // Yes, unshift() can add multiple elements.


//  // ==========================================
//  // 4. SHIFT()
//  // ==========================================

//  // Q1
//  let cityNames = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];
//  let removedCity = cityNames.shift();
//  console.log(cityNames);
//  console.log(removedCity);

//  // Q2
//  let nums2 = [10, 20, 30, 40];
//  let firstRemoved = nums2.shift();
//  let secondRemoved = nums2.shift();
//  console.log(nums2);
//  console.log(firstRemoved, secondRemoved);

//  // Q3
//  let fruits = ["Apple", "Banana", "Mango"];
//  let firstFruit = fruits.shift();
//  console.log(firstFruit);
//  console.log(fruits);

//  // Q4
//  // shift() removes the first element.
//  // pop() removes the last element.

//  // Q5
//  // shift() returns the removed first element.


//  // ==========================================
//  // 5. INDEXOF()
//  // ==========================================

//  // Q1
//  let fruits2 = ["Apple", "Mango", "Banana", "Orange", "Grapes", "Kiwi"];
//  console.log(fruits2.indexOf("Banana"));
//  console.log(fruits2.indexOf("Pineapple"));

//  // Q2
//  let letters = ["A", "B", "C", "B", "D"];
//  console.log(letters.indexOf("B"));

//  // Q3
//  let students = ["Ved", "Arjun", "Mahir", "Jenil"];
//  console.log(students.indexOf("Ved"));

//  // Q4
//  // indexOf() returns -1 if the element is not found.

//  // Q5
//  // indexOf() returns the first occurrence's index.


//  // ==========================================
//  // 6. LASTINDEXOF()
//  // ==========================================

//  // Q1
//  let fruits3 = ["Apple", "Banana", "Apple", "Mango", "Apple"];
//  console.log(fruits3.lastIndexOf("Apple"));

//  // Q2
//  let letters2 = ["X", "Y", "Z", "Y", "X"];
//  console.log(letters2.lastIndexOf("Y"));
//  console.log(letters2.lastIndexOf("X"));

//  // Q3
//  let nums3 = [10, 20, 30, 20, 50];
//  console.log(nums3.lastIndexOf(20));

//  // Q4
//  // indexOf() returns the first occurrence.
//  // lastIndexOf() returns the last occurrence.

//  // Q5
//  // Use lastIndexOf() to find the last position of an element.


//  // ==========================================
//  // 7. INCLUDES()
//  // ==========================================

//  // Q1
//  let friends = ["Arjun", "Mahir", "Jenil", "Krishna"];

//  if (friends.includes("Mahir")) {
//      console.log("Friend found");
//  } else {
//      console.log("Friend not found");
//  }

//  // Q2
//  let nums4 = [11, 22, 33, 44];
//  console.log(nums4.includes(33));
//  console.log(nums4.includes(55));

//  // Q3
//  let subjects2 = ["Python", "JavaScript", "HTML", "CSS"];
//  console.log(subjects2.includes("Python"));
//  console.log(subjects2.includes("Maths"));

//  // Q4
//  // includes() returns true or false.

//  // Q5
//  // includes() works with both numbers and strings.


//  // ==========================================
//  // 8. REVERSE()
//  // ==========================================

//  // Q1
//  let nums5 = [10, 20, 30, 40, 50];
//  console.log("Before:", nums5);
//  nums5.reverse();
//  console.log("After:", nums5);

//  // Q2
//  let letters3 = ["A", "B", "C", "D"];
//  letters3.reverse();
//  console.log(letters3);

//  // Q3
//  let cities2 = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];
//  cities2.reverse();
//  console.log(cities2);

//  // Q4
//  // reverse() modifies the original array.

//  // Q5
//  // In-place means modifying the original array.


//  // ==========================================
//  // 9. SORT()
//  // ==========================================

//  // Q1
//  let students2 = ["Ved", "Arjun", "Mahir", "Jenil", "Krishna"];
//  students2.sort();
//  console.log(students2);

//  // Q2
//  let animals = ["Dog", "Cat", "Elephant", "Ant"];
//  animals.sort();
//  console.log(animals);

//  // Q3
//  let nums6 = [40, 100, 5, 25];
//  nums6.sort();
//  console.log(nums6);

//  // Q4
//  // sort() converts numbers into strings by default.

//  // Q5
//  // sort() modifies the original array.


//  // ==========================================
//  // 10. JOIN()
//  // ==========================================

//  // Q1
//  let languages = ["Python", "Java", "JavaScript", "C++"];
//  console.log(languages.join(" | "));

//  // Q2
//  let languages2 = ["HTML", "CSS", "JavaScript"];
//  console.log(languages2.join(" - "));

//  // Q3
//  let subjects3 = ["Python", "Maths", "English"];
//  console.log(subjects3.join(" / "));

//  // Q4
//  // Without a separator, join() uses a comma.

//  // Q5
//  // join() returns a string.


//  // ==========================================
//  // 11. CONCAT()
//  // ==========================================

//  // Q1
//  let arr1 = [10, 20, 30];
//  let arr3 = [40, 50, 60];
//  let result1 = arr1.concat(arr3);
//  console.log(result1);
//  console.log(arr1);
//  console.log(arr3);

//  // Q2
//  let arr4 = [1, 2];
//  let arr5 = [3, 4];
//  let result2 = arr4.concat(arr5);
//  console.log(result2);

//  // Q3
//  let a = [1, 2];
//  let b = [3, 4];
//  let c = [5, 6];
//  let result3 = a.concat(b, c);
//  console.log(result3);

//  // Q4
//  // concat() does not modify the original arrays.

//  // Q5
//  // Yes, concat() can combine multiple arrays.


//  // ==========================================
//  // 12. SLICE()
//  // ==========================================

//  // Q1
//  let nums7 = [5, 10, 15, 20, 25, 30];
//  let result4 = nums7.slice(2, 5);
//  console.log(result4);

//  // Q2
//  let nums8 = [10, 20, 30, 40, 50];
//  let result5 = nums8.slice(1, 4);
//  console.log(result5);
//  console.log(nums8);

//  // Q3
//  let nums9 = [10, 20, 30, 40, 50, 60];
//  let result6 = nums9.slice(0, 3);
//  console.log(result6);

//  // Q4
//  // slice() does not modify the original array.

//  // Q5
//  // Without the second argument, slice() extracts until the end.


//  // ==========================================
//  // 13. SPLICE()
//  // ==========================================

//  // Q1
//  let students3 = ["Jenil", "Mahir", "Arjun"];
//  students3.splice(1, 0, "Krishna");
//  console.log(students3);

//  // Q2
//  let nums10 = [10, 20, 30, 40, 50];
//  nums10.splice(1, 2, 100);
//  console.log(nums10);

//  // Q3
//  let nums11 = [100, 200, 300];
//  nums11.splice(1, 1, 250);
//  console.log(nums11);

//  // Q4
//  // slice() extracts elements.
//  // splice() adds, removes or replaces elements.

//  // Q5
//  // splice() modifies the original array.


//  // ==========================================
//  // 14. TOSTRING()
//  // ==========================================

//  // Q1
//  let movies = ["Avengers", "Avatar", "Titanic", "Inception"];
//  console.log(movies.toString());

// // Q2
//  let nums12 = [1, 2, 3, 4];
//  console.log(nums12.toString());

// // Q3
//  let subjects4 = ["Python", "Maths", "HTML"];
//  console.log(subjects4.toString());

//  // Q4
// // toString() uses a comma.
// // join() allows us to choose a separator.

//  // Q5
//  // toString() uses comma (,) by default.


//  // ==========================================
//  // 15. FILL()
//  // ==========================================

//  // Q1
//  let nums13 = [1, 2, 3, 4, 5, 6];
//  nums13.fill(10);
// console.log(nums13);

//  // Q2
//  let nums14 = [1, 2, 3, 4, 5];
// nums14.fill(0);
// console.log(nums14);

//  // Q3
//  let arr6 = [1, 2, 3, 4];
//  arr6.fill("Hello");
//  console.log(arr6);

// // Q4
//  // fill() modifies the original array.

//  // Q5
//  let nums15 = [1, 2, 3, 4, 5];
//  nums15.fill(0, 1, 4);
//  console.log(nums15);
//  ```
