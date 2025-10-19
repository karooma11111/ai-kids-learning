// quiz.js

const quizData = [
    {
        question: "What is AI?",
        a: "Artificial Intelligence",
        b: "Automated Internet",
        c: "Artificial Interaction",
        d: "None of the above",
        correct: "a"
    },
    {
        question: "Which of the following is a type of AI?",
        a: "Machine Learning",
        b: "Deep Learning",
        c: "Natural Language Processing",
        d: "All of the above",
        correct: "d"
    },
    {
        question: "What do we call a computer program that can learn from data?",
        a: "Algorithm",
        b: "Model",
        c: "Data Structure",
        d: "None of the above",
        correct: "b"
    }
];

const quizContainer = document.getElementById('quiz');
const questionElement = document.getElementById('question');
const answerElements = document.querySelectorAll('.answer');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitButton = document.getElementById('submit');

let currentQuiz = 0;
let score = 0;

function loadQuiz() {
    deselectAnswers();
    const currentQuizData = quizData[currentQuiz];
    questionElement.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
    answerElements.forEach(answer => answer.checked = false);
}

function getSelected() {
    let answer;
    answerElements.forEach(answerElement => {
        if (answerElement.checked) {
            answer = answerElement.id;
        }
    });
    return answer;
}

submitButton.addEventListener('click', () => {
    const answer = getSelected();
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }
        currentQuiz++;
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            quizContainer.innerHTML = `
                <h2>You answered correctly at ${score}/${quizData.length} questions.</h2>
                <button onclick="location.reload()">Reload</button>
            `;
        }
    }
});

loadQuiz();