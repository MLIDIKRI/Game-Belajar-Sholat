document.addEventListener("DOMContentLoaded", () => {
    const playerName = localStorage.getItem("playerName");
    const nextLevelButton = document.getElementById("next-level");
    const winNotification = document.getElementById("win-notification");
    const errorNotification = document.getElementById("error-notification");
    const closeErrorButton = document.getElementById("close-error");
    const resetGameButton = document.getElementById("reset-game");
    const resetMenuButton = document.getElementById("reset-menu");

    document.getElementById("game-player-name").textContent = `Pemain: ${playerName}`;
    document.getElementById("game-question").textContent = "Manakah gambar-gambar yang membatalkan sholat ?";

    const levelData = {
        images: [
            { src: 'assets/images/level4/kentut.jpg', alt: 'Kentut Ketika Sholat' },
            { src: 'assets/images/level4/lari.jpg', alt: 'Sholat Sambi Lari' },
            { src: 'assets/images/level4/makan.jpg', alt: 'Makan Sambil Sholat' },
            { src: 'assets/images/level4/rukuk.jpg', alt: 'Person 4' },
            { src: 'assets/images/level4/sujud.jpg', alt: 'Person 4' },
            { src: 'assets/images/level4/tertawa.jpg', alt: 'Tertawa Ketika Sholat' },
        ],
        boxes: [
            { name:'Kentut Ketika Sholat' },
            { name: 'Makan Sambil Sholat' },
            { name: 'Sholat Sambi Lari' },
            { name: 'Tertawa Ketika Sholat' }
        ]
    };

    loadLevel(levelData);

    nextLevelButton.addEventListener("click", () => {
        winNotification.classList.add("show");
        nextLevelButton.classList.add("hidden");
    });

    closeErrorButton.addEventListener("click", () => {
        errorNotification.classList.remove("show");
    });

    resetMenuButton.addEventListener("click", () => {
        localStorage.clear();
        window.location.href = "menu.html";
    });


    function loadLevel(levelData) {
        const imageContainer = document.querySelector(".image-container");
        const boxContainer = document.querySelector(".box-container");

        imageContainer.innerHTML = "";
        boxContainer.innerHTML = "";

        levelData.images.forEach(image => {
            const imgElement = document.createElement("img");
            imgElement.src = image.src;
            imgElement.alt = image.alt;
            imgElement.classList.add("draggable");
            imgElement.draggable = true;
            imgElement.addEventListener("dragstart", dragStart);
            imageContainer.appendChild(imgElement);
        });

        levelData.boxes.forEach(box => {
            const boxElement = document.createElement("div");
            boxElement.classList.add("box");
            boxElement.dataset.name = box.name;
            boxElement.textContent = box.name;
            boxElement.addEventListener("dragover", dragOver);
            boxElement.addEventListener("drop", drop);
            boxContainer.appendChild(boxElement);
        });
    }

    function dragStart(event) {
        event.dataTransfer.setData("text/plain", event.target.alt);
    }

    function dragOver(event) {
        event.preventDefault();
    }

    function drop(event) {
        event.preventDefault();
        const draggedName = event.dataTransfer.getData("text/plain");
        const targetName = event.target.dataset.name;
        if (draggedName === targetName) {
            event.target.textContent = draggedName;
            event.target.classList.add("correct");
            event.target.style.background = "green";
            document.querySelector(`img[alt="${draggedName}"]`).remove();
            checkCompletion();
        } else {
            showErrorNotification();
        }
    }

    function checkCompletion() {
        const correctBoxes = document.querySelectorAll(".box.correct").length;
        if (correctBoxes === levelData.boxes.length) {
            resetGameButton.classList.remove("hidden");
            winNotification.classList.add("show");
        }
    }

    function showErrorNotification() {
        errorNotification.classList.add("show");
        event.target.style.background = "red";
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const startGameButton = document.getElementById("reset-game");

    startGameButton.addEventListener("click", function(event) {
        event.preventDefault(); // Prevent default link behavior
        window.location.href = "index.html"; // Ganti dengan halaman yang dituju
    });
});
