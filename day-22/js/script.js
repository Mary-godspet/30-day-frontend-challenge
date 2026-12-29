// An Array of five hobbies
const hobbies = ["reading", "cooking", "solving puzzle", "singing", "travelling"];

console.log("Fisrt hobby:", hobbies[0]);
console.log("Number of hobbies:", hobbies.length);
console.log("Last hobby:", hobbies[hobbies.length - 1]);

//Changing the Array
hobbies.push("dancing");
console.log("After push:", hobbies);

const removed = hobbies.pop();
console.log("Remove with pop:", removed);
console.log("After pop:", hobbies);

hobbies[1] = "baking";
console.log("After changing index 1:", hobbies);

//for loop: numbers 1 to 10
console.log("--- Counting 1 to 10 ---");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Times Table
console.log("--- 7 times table ---");
for (let i = 1; i <= 12; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

//for...of loop over the hobbies
console.log("--- My hobbies ---");
for (const hobby of hobbies) {
    console.log(`I enjoy ${hobby}`);
}

//while loop countdown
console.log("--- Countdown ---");
let countdown = 5;
while (countdown > 0) {
    console.log(countdown);
    countdown--;
}
console.log("Go!");

//Add up an array of numbers
const numbers = [10, 20, 30, 40, 50];
let total = 0;

for (const number of numbers) {
    total += number;
}
console.log("Numbers:", numbers);
console.log("Total:", total);








