import './styles/main.css';
import './styles/animations.css';
import './scripts/app.js';
import './scripts/router.js';
import './scripts/animations.js';
import './scripts/audio-manager.js';
import { initRobot } from './components/robot/robot.js';
import { initVideoPlayer } from './components/video-player/video-player.js';
import { initLessonPlayer } from './components/lesson-player/lesson-player.js';
import { initQuizWidget } from './components/quiz-widget/quiz.js';
import { initMemoryGame } from './games/memory-game.js';
import { initDragDropGame } from './games/drag-drop-game.js';
import { initClassificationGame } from './games/classification-game.js';

// Initialize components
document.addEventListener('DOMContentLoaded', () => {
    initRobot();
    initVideoPlayer();
    initLessonPlayer();
    initQuizWidget();
    initMemoryGame();
    initDragDropGame();
    initClassificationGame();
});