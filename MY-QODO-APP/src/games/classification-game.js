const classificationGame = {
    title: "Classification Game",
    description: "A fun game to help children learn about AI classification.",
    categories: ["Animals", "Fruits", "Vehicles"],
    items: {
        Animals: ["Dog", "Cat", "Elephant", "Tiger"],
        Fruits: ["Apple", "Banana", "Orange", "Grapes"],
        Vehicles: ["Car", "Bicycle", "Airplane", "Boat"]
    },
    currentCategory: null,
    score: 0,
    totalQuestions: 5,
    questionIndex: 0,

    init: function() {
        this.bindEvents();
        this.showCategorySelection();
    },

    bindEvents: function() {
        document.getElementById('start-game').addEventListener('click', this.startGame.bind(this));
        document.getElementById('category-select').addEventListener('change', this.selectCategory.bind(this));
        document.getElementById('answer-form').addEventListener('submit', this.checkAnswer.bind(this));
    },

    showCategorySelection: function() {
        document.getElementById('category-selection').style.display = 'block';
    },

    startGame: function() {
        this.score = 0;
        this.questionIndex = 0;
        this.showQuestion();
        document.getElementById('category-selection').style.display = 'none';
        document.getElementById('game-area').style.display = 'block';
    },

    selectCategory: function(event) {
        this.currentCategory = event.target.value;
        this.showQuestion();
    },

    showQuestion: function() {
        if (this.questionIndex < this.totalQuestions) {
            const item = this.getRandomItem();
            document.getElementById('question').innerText = `Is "${item}" a ${this.currentCategory}?`;
            document.getElementById('answer-form').reset();
        } else {
            this.endGame();
        }
    },

    getRandomItem: function() {
        const items = this.items[this.currentCategory];
        return items[Math.floor(Math.random() * items.length)];
    },

    checkAnswer: function(event) {
        event.preventDefault();
        const userAnswer = document.querySelector('input[name="answer"]:checked').value;
        const correctAnswer = this.isCorrectAnswer(userAnswer);
        if (correctAnswer) {
            this.score++;
            alert("Correct!");
        } else {
            alert("Wrong answer!");
        }
        this.questionIndex++;
        this.showQuestion();
    },

    isCorrectAnswer: function(userAnswer) {
        const currentItem = document.getElementById('question').innerText.split('"')[1];
        const isInCategory = this.items[this.currentCategory].includes(currentItem);
        return (userAnswer === "yes" && isInCategory) || (userAnswer === "no" && !isInCategory);
    },

    endGame: function() {
        alert(`Game Over! Your score: ${this.score}/${this.totalQuestions}`);
        document.getElementById('game-area').style.display = 'none';
        this.showCategorySelection();
    }
};

document.addEventListener('DOMContentLoaded', function() {
    classificationGame.init();
});