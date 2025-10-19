// app.js

// Import necessary components
import { initRouter } from './router.js';
import { initAudioManager } from './audio-manager.js';
import { initAnimations } from './animations.js';

// Initialize the application
function initApp() {
    // Initialize audio manager for robot speech
    initAudioManager();

    // Initialize animations for smooth transitions
    initAnimations();

    // Set up routing for navigation between components
    initRouter();

    // Load the introductory video and robot speech
    loadIntro();
}

// Function to load the introductory video and robot speech
function loadIntro() {
    const videoPlayer = document.getElementById('video-player');
    const robot = document.getElementById('robot');

    // Play the introductory video
    if (videoPlayer) {
        videoPlayer.src = '../assets/video/intro.mp4';
        videoPlayer.play();
    }

    // Play robot speech after video starts
    if (robot) {
        robot.addEventListener('play', () => {
            const audio = new Audio('../assets/audio/robot-speech.mp3');
            audio.play();
        });
    }
}

// Start the application
document.addEventListener('DOMContentLoaded', initApp);