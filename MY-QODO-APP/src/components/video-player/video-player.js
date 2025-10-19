const videoPlayer = document.getElementById('video-player');
const playButton = document.getElementById('play-button');
const pauseButton = document.getElementById('pause-button');
const stopButton = document.getElementById('stop-button');

playButton.addEventListener('click', () => {
    videoPlayer.play();
});

pauseButton.addEventListener('click', () => {
    videoPlayer.pause();
});

stopButton.addEventListener('click', () => {
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
});

// Optional: Add event listeners for video end
videoPlayer.addEventListener('ended', () => {
    alert('Video has ended. Let\'s learn more about AI!');
});

// Function to load video
function loadVideo(source) {
    videoPlayer.src = source;
    videoPlayer.load();
}

// Load the introductory video on page load
window.onload = () => {
    loadVideo('../assets/video/intro.mp4');
};