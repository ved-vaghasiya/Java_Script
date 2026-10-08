//1......

var name = "ved vaghasiya"
let age = 18
const PI =3.14159
console.log(name)
console.log(age)
console.log(PI)

//4. Mixed Logical Operators (&&, ||, !)

// 1. Member and not banned
let isMember = true;
let isBanned = false;

let canEnter = isMember && !isBanned;

console.log(canEnter);


// 2. Student or senior, but not banned
let isStudent = true;
let isSenior = false;
let banned = true;

let discount = (isStudent || isSenior) && !banned;

console.log(discount);


// 3. Name and email or phone
let nameGiven = true;
let emailGiven = false;
let phoneGiven = true;

let formValid = nameGiven && (emailGiven || phoneGiven);

console.log(formValid);


// 4. Admin or token, and not suspended
let isAdmin = true;
let hasToken = false;
let isSuspended = false;

let accessAllowed = (isAdmin || hasToken) && !isSuspended;

console.log(accessAllowed);


// 5. Score above 1000 and time bonus or extra life
let score = 1200;
let timeBonus = false;
let extraLife = true;

let levelOpen = score > 1000 && (timeBonus || extraLife);

console.log(levelOpen);