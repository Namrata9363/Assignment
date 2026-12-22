
let count = 0;

// Function to update counter display and color
function updateCounter() {
    document.getElementById("counter").innerHTML = count;

    if (count > 0) {
        document.getElementById("counter").style.color = "green";
    }
    else if (count < 0) {
        document.getElementById("counter").style.color = "red";
    }
    else {
        document.getElementById("counter").style.color = "black";
    }
}

// Increment button
document.getElementById("increment").addEventListener("click", function() {
    count++;
    updateCounter();
});

// Decrement button
document.getElementById("decrement").addEventListener("click", function() {
    count--;
    updateCounter();
});

// Reset button
document.getElementById("reset").addEventListener("click", function() {
    count = 0;
    updateCounter();
});

// Initial display
updateCounter();
