// ===============================
// Select HTML Elements
// ===============================

const count = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// ===============================
// Store Counter Value
// ===============================

let value = 0;

// ===============================
// Update Counter Function
// ===============================

function updateCounter() {

    // Show current value
    count.textContent = value;

    // Change color based on value
    if (value > 0) {
        count.style.color = "green";
    } 
    else if (value < 0) {
        count.style.color = "red";
    } 
    else {
        count.style.color = "black";
    }
}

// ===============================
// Increase Button
// ===============================

increaseBtn.addEventListener("click", function () {
    value++;
    updateCounter();
});

// ===============================
// Decrease Button
// ===============================

decreaseBtn.addEventListener("click", function () {
    value--;
    updateCounter();
});

// ===============================
// Reset Button
// ===============================

resetBtn.addEventListener("click", function () {
    value = 0;
    updateCounter();
});

// ===============================
// Initial Counter Display
// ===============================

updateCounter();