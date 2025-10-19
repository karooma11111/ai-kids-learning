const express = require('express');
const path = require('path');

const router = express.Router();

// Route for the main application
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Route for the introductory page
router.get('/intro', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/intro.html'));
});

// Route for the lesson player
router.get('/lesson/:id', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/components/lesson-player/lesson-player.html'));
});

// Route for the quiz
router.get('/quiz/:id', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/components/quiz-widget/quiz.html'));
});

// Route for the games
router.get('/game/:name', (req, res) => {
    const gameName = req.params.name;
    res.sendFile(path.join(__dirname, `../src/components/games/${gameName}.html`));
});

// Route for the robot component
router.get('/robot', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/components/robot/robot.html'));
});

// Route for the video player
router.get('/video', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/components/video-player/video-player.html'));
});

module.exports = router;