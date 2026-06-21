document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('nameForm');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const playerName = document.getElementById('playerName').value;
        localStorage.setItem('playerName', playerName);
        localStorage.setItem('unlockedLevels', '1');
        window.location.href = 'menu.html';
    });
});
