const robotSpeech = new Audio('/assets/audio/robot-speech.mp3');

function playRobotSpeech() {
    robotSpeech.play();
}

function animateRobot() {
    const robot = document.getElementById('robot');
    robot.classList.add('animate');
    setTimeout(() => {
        robot.classList.remove('animate');
    }, 2000); // Duration of the animation
}

document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    startButton.addEventListener('click', () => {
        playRobotSpeech();
        animateRobot();
    });
});