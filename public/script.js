
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        event.preventDefault();
        alert("Please enter valid positive weight and height!");
    }
});
