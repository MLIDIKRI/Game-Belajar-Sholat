document.addEventListener("DOMContentLoaded", () => {
    const playerName = localStorage.getItem("playerName");
    const nextLevelButton = document.getElementById("next-level");
    const errorNotification = document.getElementById("error-notification");
    const closeErrorButton = document.getElementById("close-error");
    const resetGameButton = document.getElementById("reset-game");
    const resetMenuButton = document.getElementById("reset-menu");

    document.getElementById("game-player-name").textContent = `Pemain: ${playerName}`;
    document.getElementById("game-question").textContent = "manakah gambar yang termasuk syarat-syarat sebelum melakukan sholat ?";

    const levelData = {
        images: [
            { src: 'Assets/images/level1/aurat.jpg', alt: 'menutup aurat' },
            { src: 'Assets/images/level1/bola.jpg', alt: 'Person 2' },
            { src: 'Assets/images/level1/qiblat.jpg', alt: 'menghadap qiblat' },
            { src: 'Assets/images/level1/sepeda.jpg', alt: 'Person 4' },
            { src: 'Assets/images/level1/waktu.jpg', alt: 'waktu sholat' },
            { src: 'Assets/images/level1/wudhu.jpg', alt: 'wudhu' },
        ],
        boxes: [
            { name: 'menutup aurat' },
            { name: 'menghadap qiblat' },
            { name: 'waktu sholat' },
            { name: 'wudhu' }
        ]
    };

    loadLevel(levelData);

    nextLevelButton.addEventListener("click", () => {
        window.location.href = "level2.html";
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
            event.target.style.background = "green"; // Optional: Just for visual indication
            document.querySelector(`img[alt="${draggedName}"]`).remove();
            checkCompletion();
        } else {
            showErrorNotification();
        }
    }

    function checkCompletion() {
        const correctBoxes = document.querySelectorAll(".box.correct").length;
        if (correctBoxes === levelData.boxes.length) {
            nextLevelButton.classList.remove("hidden");
        }
    }
    

    function showErrorNotification() {
        errorNotification.classList.add("show");
        event.target.style. background = "red";
    }
});
