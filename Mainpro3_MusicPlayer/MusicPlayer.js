const songs = [
    { title: "Song One", file: "music/song1.mp3" },
    { title: "Song Two", file: "music/song2.mp3" },
    { title: "Song Three", file: "music/song3.mp3" }
];

let currentSongIndex = 0;
let isPlaying = false;
const audio = new Audio();
const songTitle = document.getElementById('songTitle');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
function loadSong(index) {
    const song = songs[index];
    audio.src = song.file;
    songTitle.textContent = song.title;
    audio.load();

    audio.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audio.duration);
    });
}
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' + sec : sec}`;
}
function playPause() {
    if (!isPlaying) {
        audio.play();
        isPlaying = true;
        document.querySelector('button[onclick="playPause()"]').textContent = '⏸';
    } else {
        audio.pause();
        isPlaying = false;
        document.querySelector('button[onclick="playPause()"]').textContent = '▶️';
    }
}
function stopSong() {
    audio.pause();
    audio.currentTime = 0;
    isPlaying = false;
    document.querySelector('button[onclick="playPause()"]').textContent = '▶️';
}


function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) audio.play();
}
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) audio.play();
}


audio.addEventListener('timeupdate', () => {
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('ended', () => {
    nextSong();
});
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});


loadSong(currentSongIndex);