const dragDropGame = (() => {
    const items = [
        { id: 'item1', name: 'AI', img: 'path/to/ai-image.png' },
        { id: 'item2', name: 'Machine Learning', img: 'path/to/ml-image.png' },
        { id: 'item3', name: 'Neural Networks', img: 'path/to/nn-image.png' },
        { id: 'item4', name: 'Deep Learning', img: 'path/to/dl-image.png' }
    ];

    let score = 0;

    const init = () => {
        renderItems();
        addEventListeners();
    };

    const renderItems = () => {
        const gameContainer = document.getElementById('drag-drop-game');
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('draggable');
            itemElement.setAttribute('draggable', true);
            itemElement.id = item.id;
            itemElement.innerHTML = `<img src="${item.img}" alt="${item.name}"><p>${item.name}</p>`;
            gameContainer.appendChild(itemElement);
        });

        const dropZone = document.createElement('div');
        dropZone.id = 'drop-zone';
        dropZone.innerHTML = '<p>Drop Here</p>';
        gameContainer.appendChild(dropZone);
    };

    const addEventListeners = () => {
        const draggables = document.querySelectorAll('.draggable');
        const dropZone = document.getElementById('drop-zone');

        draggables.forEach(draggable => {
            draggable.addEventListener('dragstart', dragStart);
        });

        dropZone.addEventListener('dragover', dragOver);
        dropZone.addEventListener('drop', drop);
    };

    const dragStart = (e) => {
        e.dataTransfer.setData('text/plain', e.target.id);
    };

    const dragOver = (e) => {
        e.preventDefault();
    };

    const drop = (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain');
        const draggableElement = document.getElementById(id);
        const dropzone = e.target;

        dropzone.appendChild(draggableElement);
        score++;
        checkWinCondition();
    };

    const checkWinCondition = () => {
        if (score === items.length) {
            alert('Congratulations! You completed the drag-and-drop game!');
            resetGame();
        }
    };

    const resetGame = () => {
        score = 0;
        const gameContainer = document.getElementById('drag-drop-game');
        gameContainer.innerHTML = '';
        renderItems();
    };

    return {
        init
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    dragDropGame.init();
});