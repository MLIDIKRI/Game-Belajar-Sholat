document.addEventListener("DOMContentLoaded", () => {
    const resetGameButton = document.getElementById("reset-game");

    resetGameButton.addEventListener("click", function(event) {
        event.preventDefault(); // Prevent default link behavior
        window.location.href = "index.html";

    });

});