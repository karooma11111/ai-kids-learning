const memoryGame = (() => {
    const cards = [
        { id: 1, name: 'AI', img: 'path/to/ai-image.png' },
        { id: 2, name: 'Machine Learning', img: 'path/to/ml-image.png' },
        { id: 3, name: 'Neural Networks', img: 'path/to/nn-image.png' },
        { id: 4, name: 'Deep Learning', img: 'path/to/dl-image.png' },
        { id: 5, name: 'Data Science', img: 'path/to/ds-image.png' },
        { id: 6, name: 'Robotics', img: 'path/to/robotics-image.png' },
    ];

    let gameCards = [];
    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let matchedCards = 0;

    const init = () => {
        gameCards = [...cards, ...cards].sort(() => 0.5 - Math.random());
        createBoard();
    };

    const createBoard = () => {
        const gameBoard = document.getElementById('memory-game');
        gameBoard.innerHTML = '';
        gameCards.forEach((card) => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('card');
            cardElement.dataset.name = card.name;
            cardElement.innerHTML = `<img src="${card.img}" alt="${card.name}" class="hidden">`;
            cardElement.addEventListener('click', flipCard);
            gameBoard.appendChild(cardElement);
        });
    };

    const flipCard = (event) => {
        if (lockBoard) return;
        const clickedCard = event.target.parentElement;

        if (clickedCard === firstCard) return;

        clickedCard.classList.add('flip');
        if (!firstCard) {
            firstCard = clickedCard;
            return;
        }

        secondCard = clickedCard;
        lockBoard = true;

        checkForMatch();
    };

    const checkForMatch = () => {
        const isMatch = firstCard.dataset.name === secondCard.dataset.name;

        isMatch ? disableCards() : unflipCards();
    };

    const disableCards = () => {
        matchedCards += 2;
        resetBoard();
        if (matchedCards === gameCards.length) {
            setTimeout(() => alert('Congratulations! You found all matches!'), 500);
        }
    };

    const unflipCards = () => {
        setTimeout(() => {
            firstCard.classList.remove('flip');
            secondCard.classList.remove('flip');
            resetBoard();
        }, 1500);
    };

    const resetBoard = () => {
        [firstCard, secondCard, lockBoard] = [null, null, false];
    };

    return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
    memoryGame.init();
});