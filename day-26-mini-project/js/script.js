//Tip options stored in an array
const tips = [0, 10, 15, 20];
let selectedTip = 10;

//Find the empty div in HTML
const tipButtons = document.querySelector("#tipButtons");

//Loop through array and create a button for each tip
tips.forEach(function(tip) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = tip + "%";
    btn.classList.add("tip-btn");

    if (tip === selectedTip) {
        btn.classList.add("selected");
    }

    btn.addEventListener("click", function() {
        selectedTip = tip;

        //Remove selected from all buttons
        document.querySelectorAll(".tip-btn").forEach(function(b) {
            b.classList.remove("selected");
        });

        //Add selected to the clicked one
        btn.classList.add("selected");
    });

    tipButtons.appendChild(btn);
});

// Find form and result elements
const form = document.querySelector("form");
const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const errror = document.querySelector("#error");
const tipAmount = document.querySelector("#tipAmount");
const totalAmount = document.querySelector("#totalBill");
const perPerson = document.querySelector("#perPerson"); 

function formatMoney(amount) {
    return "\u20A6" + amount.toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const bill = Number(billInput.value);
    const people = Number(peopleInput.value);

    //Validation
    if (bill <= 0 || people <= 0) {
        errror.textContent = "Enter a valid bill and number of people.";
        return;
    }

    errror.textContent = "";

    const tip = bill * selectedTip / 100;
    const total = bill + tip;
    const each = total / people;

    tipAmount.textContent = formatMoney(tip);
    totalAmount.textContent = formatMoney(total);
    perPerson.textContent = formatMoney(each);
});