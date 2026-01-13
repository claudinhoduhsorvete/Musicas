const musicas = [
    "musica1.mp3",
    "musica2.mp3",
    "musica3.mp3"
];

let musicaAtual = 0;
const player = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");

// Tocar música ao clicar
function playMusic(index) {
    musicaAtual = index;
    player.src = musicas[musicaAtual];
    player.play();
    playPauseBtn.textContent = "⏸ Pause";
}

// Play / Pause
function togglePlay() {
    if (!player.src) return;

    if (player.paused) {
        player.play();
        playPauseBtn.textContent = "⏸ Pause";
    } else {
        player.pause();
        playPauseBtn.textContent = "▶️ Play";
    }
}

// Quando a música acabar, toca a próxima
player.addEventListener("ended", () => {
    musicaAtual++;
    if (musicaAtual < musicas.length) {
        player.src = musicas[musicaAtual];
        player.play();
    } else {
        musicaAtual = 0;
        player.src = musicas[musicaAtual];
        player.play();
    }
    playPauseBtn.textContent = "⏸ Pause";
});
