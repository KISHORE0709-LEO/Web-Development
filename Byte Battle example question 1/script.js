document.addEventListener("DOMContentLoaded", function () {
    let button = document.getElementById("timeJumpButton");
    let output = document.getElementById("outputMessage");
    let yearInput = document.getElementById("destinationYear");

    button.addEventListener("click", function () {
        let year = yearInput.value.trim();

        if (!year || isNaN(year)) {
            output.innerHTML = "⚠️ Enter a valid year!";
            output.style.color = "red";
            return;
        }

        output.style.color = "cyan";
        output.innerHTML = `✨ Time Travel Successful! Welcome to the Year <strong>${year}</strong>! 🚀`;
    });
});



