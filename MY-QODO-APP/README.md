# MY QODO APP

## Description
MY QODO APP is an interactive application designed to teach children about artificial intelligence (AI) in a fun and engaging way. The app includes lessons, quizzes, and games that help children understand the concepts of AI while enjoying a captivating user experience.

## Features
- **Interactive Lessons**: Engaging lessons that introduce children to the basics of AI and how models learn.
- **Quizzes**: Fun quizzes to test knowledge and reinforce learning.
- **Games**: Interactive games that make learning about AI enjoyable.
- **Robot Guide**: A friendly robot that guides children through the app, providing explanations and encouragement.
- **Video Introduction**: An introductory video that sets the stage for the learning experience.

## Project Structure
```
MY-QODO-APP
├── public
│   ├── index.html
│   ├── intro.html
│   └── manifest.json
├── src
│   ├── components
│   │   ├── robot
│   │   │   ├── robot.html
│   │   │   ├── robot.css
│   │   │   └── robot.js
│   │   ├── video-player
│   │   │   ├── video-player.html
│   │   │   └── video-player.js
│   │   ├── lesson-player
│   │   │   ├── lesson-player.html
│   │   │   └── lesson-player.js
│   │   ├── quiz-widget
│   │   │   ├── quiz.html
│   │   │   └── quiz.js
│   │   └── games
│   │       ├── memory-game.html
│   │       ├── drag-drop-game.html
│   │       └── classification-game.html
│   ├── lessons
│   │   ├── lesson-01-intro-to-ai.json
│   │   └── lesson-02-how-models-learn.json
│   ├── quizzes
│   │   ├── quiz-01.json
│   │   └── quiz-02.json
│   ├── games
│   │   ├── memory-game.js
│   │   ├── drag-drop-game.js
│   │   └── classification-game.js
│   ├── styles
│   │   ├── main.css
│   │   └── animations.css
│   ├── scripts
│   │   ├── app.js
│   │   ├── router.js
│   │   ├── animations.js
│   │   └── audio-manager.js
│   └── index.js
├── assets
│   ├── video
│   │   └── intro.mp4
│   ├── audio
│   │   └── robot-speech.mp3
│   └── fonts
├── data
│   ├── curriculum.json
│   └── user-progress.json
├── docs
│   └── design-notes.md
├── service-worker.js
├── package.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd MY-QODO-APP
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage
- Open `public/index.html` in a web browser to start the application.
- Follow the robot's instructions to navigate through lessons, quizzes, and games.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for details.