document.addEventListener('DOMContentLoaded', function() {
    const playerName = localStorage.getItem('playerName');
    const resetButton = document.getElementById("reset-button");
    const mulai = document.getElementById("level1");
    document.getElementById('playerNameDisplay').innerText = `Nama: ${playerName}`;

    const unlockedLevels = localStorage.getItem('unlockedLevels') || '1';
    const levels = document.querySelectorAll('#levels button');

    resetButton.addEventListener("click", function(event) {
        event.preventDefault(); // Prevent default link behavior
        window.location.href = "index.html"; // Ganti dengan halaman yang dituju
    });

    mulai.addEventListener("click", function(event) {
        event.preventDefault(); // Prevent default link behavior
        window.location.href = "level1.html"; // Arahkan ke halaman level1.html
    });

    levels.forEach((level, index) => {
        if (index < parseInt(unlockedLevels)) {
            level.disabled = false;
        }
    });

    levels.forEach(level => {
        level.addEventListener('click', function() {
            const levelNumber = this.id.replace('level', '');
            window.location.href = `level${levelNumber}.html`;
        });
    });
});
