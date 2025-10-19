const audioManager = (() => {
    const audioElement = new Audio('../assets/audio/robot-speech.mp3');

    const playAudio = () => {
        audioElement.play().catch(error => {
            console.error('Error playing audio:', error);
        });
    };

    const pauseAudio = () => {
        audioElement.pause();
    };

    const stopAudio = () => {
        audioElement.pause();
        audioElement.currentTime = 0;
    };

    const setVolume = (volume) => {
        audioElement.volume = volume;
    };

    const isPlaying = () => {
        return !audioElement.paused;
    };

    return {
        playAudio,
        pauseAudio,
        stopAudio,
        setVolume,
        isPlaying
    };
})();

export default audioManager;