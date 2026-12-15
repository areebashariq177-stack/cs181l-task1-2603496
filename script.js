
const button = document.getElementById("tipButton");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent =
        "Always think before you click. Never open suspicious links!";
});
