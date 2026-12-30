//Select elements
const heading = document.querySelector("h1");
const message = document.querySelector("#message");
const list = document.querySelector("#list");
const photo = document.querySelector("#photo");
const moodBtn = document.querySelector("#moodBtn");

//Change text
heading.textContent = "Hello Dear";
message.textContent = "Testing my text change";

//Change style directly, then the better way with a class
//heading.style.color = "teal";
heading.classList.add("highlight"); // this overrides the teal, white on teal background

//Toggle and remove practice
message.classList.toggle("highlight");
message.classList.remove("highlight");

//Change an attribute
photo.setAttribute("alt", "Photo has been changed");
photo.src = "image/fashionBrand2.png";

//Create new list items
const hobbies = ["Reading", "Singing", "Travelling"];
for (const hobby of hobbies) {
    const item = document.createElement("li");
    item.textContent = hobby;
    list.append(item);
}

//Mood changer button
let isHappy = false;
moodBtn.addEventListener("click", function () {
    isHappy = !isHappy;
    if (isHappy) {
        heading.textContent = "I am happy today";
        document.body.classList.add("happy");
        document.body.classList.remove("calm");
    } else{
        heading.textContent = "I am calm today";
        document.body.classList.add("calm");
        document.body.textContent.remove("happy");
    }
});