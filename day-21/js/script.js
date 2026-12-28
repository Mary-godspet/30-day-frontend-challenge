//Arithmetic operators
let x = 10;
let y = 3;

console.log("10 + 3 =", x + y);
console.log("10 - 3 =", x - y);
console.log("10 * 3 =", x * y);
console.log("10 / 3 =", x / y);
console.log("10 % 3 =", x % y);

x += 5;
console.log("After x += 5, x =", x);

x++;
console.log("After x++, x =", x);

//Comparison operators
console.log("10 > 3:", 10 > 3);
console.log("10 < 3:", 10 < 3);
console.log("10 >= 10:", 10 >= 10);
console.log("10 <= 5:", 10 <= 5);
console.log("10 === 10:", 10 === 10);
console.log("10 !== 3:", 10 !== 3);

//Voting checker
const age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log(`Age ${age}: You can vote.`);
} else {
    console.log(`Age ${age}: You are too young to vote.`);
}

//Grade program
const score = Number(prompt("Enter your score:"));

if (score >= 70) {
    console.log(`Score ${score}: Grade A`);
} else if (score >= 60) {
    console.log(`Score ${score}: Grade B`);
} else if (score >= 50) {
    console.log(`Score ${score}: Grade C`);
} else if (score >= 40) {
    console.log(`Score ${score}: Grade D`);
} else {
    console.log(`Score ${score}: Grade F`);
}

//Logical operator && (and)
const username = prompt("Enter username:");
const password = prompt("Enter password:");

if (username === "Mary" && password === "1234") {
    console.log("Login successful.");
} else {
    console.log("Wrong username or password.");
}

// || (or)
const day = prompt("Enter a day, e.g. Saturday:");

if (day === "Saturday" || day === "Sunday") {
    console.log(`${day} is a weekend.`);
} else {
    console.log(`${day} is a weekday.`);
}

// ! (not)
const isStudent = true;
console.log("isStudent:", isStudent);
console.log("!isStudent:", !isStudent);





