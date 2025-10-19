const lessonData = [
    {
        title: "Introduction to AI",
        content: "In this lesson, we will explore what artificial intelligence is and how it impacts our lives.",
        quiz: "quiz-01.json"
    },
    {
        title: "How Models Learn",
        content: "This lesson will explain how AI models learn from data and improve over time.",
        quiz: "quiz-02.json"
    }
];

let currentLessonIndex = 0;

function loadLesson(index) {
    const lesson = lessonData[index];
    document.getElementById('lesson-title').innerText = lesson.title;
    document.getElementById('lesson-content').innerText = lesson.content;
    loadQuiz(lesson.quiz);
}

function loadQuiz(quizFile) {
    fetch(`../quizzes/${quizFile}`)
        .then(response => response.json())
        .then(quizData => {
            const quizContainer = document.getElementById('quiz-container');
            quizContainer.innerHTML = '';
            quizData.questions.forEach((question, index) => {
                const questionElement = document.createElement('div');
                questionElement.innerHTML = `
                    <p>${question.text}</p>
                    ${question.answers.map((answer, i) => `
                        <label>
                            <input type="radio" name="question-${index}" value="${i}">
                            ${answer}
                        </label>
                    `).join('')}
                `;
                quizContainer.appendChild(questionElement);
            });
        });
}

function nextLesson() {
    if (currentLessonIndex < lessonData.length - 1) {
        currentLessonIndex++;
        loadLesson(currentLessonIndex);
    } else {
        alert("You've completed all lessons!");
    }
}

function previousLesson() {
    if (currentLessonIndex > 0) {
        currentLessonIndex--;
        loadLesson(currentLessonIndex);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadLesson(currentLessonIndex);
    document.getElementById('next-button').addEventListener('click', nextLesson);
    document.getElementById('previous-button').addEventListener('click', previousLesson);
});