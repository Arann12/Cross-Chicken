// Mulai Game
function startGame() {
    const username = document.getElementById("usernameInput").value.trim();

    if (!username) {
        document.getElementById("emptyNameModal").classList.add("active");
        return;
    }

    localStorage.setItem("currentUsername", username);
    window.location.href = "game.html";
}

// Tutup modal username kosong
document.getElementById("closeEmptyNameModal").addEventListener("click", () => {
    document.getElementById("emptyNameModal").classList.remove("active");
});


// Tampilkan Modal Hapus
function clearLeaderboard() {
    document.getElementById("deleteModal").classList.add("active");
}

// Tombol YA → hapus data
document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    localStorage.removeItem("leaderboard");
    location.reload();
});

// Tombol TIDAK → tutup modal
document.getElementById("cancelDeleteBtn").addEventListener("click", () => {
    document.getElementById("deleteModal").classList.remove("active");
});

// Load leaderboard
function loadLeaderboard() {
    const table = document.getElementById("leaderboardTable");
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "[]");

    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 5);

    leaderboard.forEach((entry, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${entry.username}</td>
            <td>${entry.score}</td>
        `;

        table.appendChild(row);
    });
}

loadLeaderboard();
