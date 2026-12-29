//Greeting with a default value
function greet(name = "friend") {
    return `Hello, ${name}!`;
}

console.log(greet("Mary"));
console.log(greet("Esther"));
console.log(greet());

//Add function with return
function add(a,b) {
    return a+b;
}

const sum = add(10,5);
console.log("Sum:", sum);

//Discount calculator
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

console.log("Discounted price:", calculateDiscount(5000, 10));

//isAdult, used inside an if
function isAdult(age) {
    return age >= 18;
}

const age = 20;
if (isAdult(age)) {
    console.log(age + " is an adult");
} else {
    console.log(age + " is not an adult");
}

console.log("Is 17 an adult?", isAdult(17));

//Rewritten as an arrow function
const addArrow = (a, b) => a + b;
console.log("Arrow add:", addArrow(7, 3));

//Scope test
function testScope() {
    const secret = "I am inside the function";
    console.log(secret);
}
testScope();
console.log(secret); 