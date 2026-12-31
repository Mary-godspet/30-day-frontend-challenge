//Counter
let count = 0;
const display = document.querySelector("#display");
const addButton = document.querySelector("#add");
const subtractButton = document.querySelector("#subtract");
const resetButton = document.querySelector("#reset");

function addOne() {
    count = count + 1;
    display.textContent = count;
}

function subtractOne() {
    count = count - 1;
    display.textContent = count;
}

function resetCount() {
    count = 0;
    display.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

//Live preview
const previewName = document.querySelector("#previewName");
const preview = document.querySelector("#preview");

previewName.addEventListener("input", () => {
    preview.textContent = `Hello, ${previewName.value}!`;
});

//Form
const form = document.querySelector("#signupForm");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";
    } else {
        message.textContent = `Thanks, ${name}! You are signed up.`;
        message.className = "success";
        form.reset();
    }
});