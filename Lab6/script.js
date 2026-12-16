
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink and Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        answer: "color"
    },
    {
        question: "Which JavaScript method is used to select an element by its ID?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementByClass()",
            "document.findElement()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: [
            "<js>",
            "<javascript>",
            "<script>",
            "<link>"
        ],
        answer: "<script>"
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: [
            "msg('Hello World');",
            "alertBox('Hello World');",
            "msgBox('Hello World');",
            "alert('Hello World');"
        ],
        answer: "alert('Hello World');"
    }
];


let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let timerInterval;
const TIME_LIMIT = 15;
let timeLeft = TIME_LIMIT;

// DOM Elements
const quizSection = document.getElementById("quiz-section");
const questionCounter = document.getElementById("question-counter");
const timeLeftDisplay = document.getElementById("time-left");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackSection = document.getElementById("feedback-section");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const liveScoreDisplay = document.getElementById("live-score");
const finalResultSection = document.getElementById("final-result");
const finalScoreText = document.getElementById("final-score-text");
const restartBtn = document.getElementById("restart-btn");

// shuffleQuestions()
function shuffleQuestions() {
    shuffledQuestions = [...questions];
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

// startTimer()
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIME_LIMIT;
    timeLeftDisplay.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

// Helper function when timer reaches 0
function handleTimeOut() {
    disableOptions();
    submitBtn.disabled = true;
    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

    // Highlight the correct answer
    Array.from(optionsContainer.children).forEach(btn => {
        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    feedbackSection.textContent = `Time's up! The correct answer is: ${correctAnswer}`;
    feedbackSection.className = "feedback incorrect";
    nextBtn.classList.remove("hidden");
}

// displayQuestion(): Displays the current question and answer options
function displayQuestion() {
    selectedOption = null;
    submitBtn.disabled = true;
    submitBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    feedbackSection.classList.add("hidden");
    optionsContainer.innerHTML = "";

    const currentQ = shuffledQuestions[currentQuestionIndex];
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionText.textContent = currentQ.question;

    currentQ.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(button, option));
        optionsContainer.appendChild(button);
    });
}

// track user selection before submission
function selectOption(button, option) {
    Array.from(optionsContainer.children).forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedOption = option;
    submitBtn.disabled = false;
}

// lock buttons after submission
function disableOptions() {
    Array.from(optionsContainer.children).forEach(btn => {
        btn.disabled = true;
    });
}

// checkAnswer()
function checkAnswer() {
    clearInterval(timerInterval);
    disableOptions();
    submitBtn.classList.add("hidden");

    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;
    const optionButtons = Array.from(optionsContainer.children);

    if (selectedOption === correctAnswer) {
        score++;
        liveScoreDisplay.textContent = `Current Score: ${score}`;
        feedbackSection.textContent = "Correct! Well done.";
        feedbackSection.className = "feedback correct";
    } else {
        feedbackSection.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
        feedbackSection.className = "feedback incorrect";
    }

    // Highlight correct and incorrect choices visually
    optionButtons.forEach(btn => {
        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        } else if (btn.textContent === selectedOption && selectedOption !== correctAnswer) {
            btn.classList.add("incorrect");
        }
    });

    nextBtn.classList.remove("hidden");
}

// 6. nextQuestion(): Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        endQuiz();
    }
}

// Helper function to show final score in the footer
function endQuiz() {
    clearInterval(timerInterval);
    quizSection.classList.add("hidden");
    liveScoreDisplay.classList.add("hidden");
    finalResultSection.classList.remove("hidden");
    finalScoreText.textContent = `You scored ${score} out of ${shuffledQuestions.length}!`;
}

// 7. startQuiz(): Starts the quiz by shuffling the questions, displaying the first question, and starting the timer
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    liveScoreDisplay.textContent = `Current Score: 0`;
    liveScoreDisplay.classList.remove("hidden");
    quizSection.classList.remove("hidden");
    finalResultSection.classList.add("hidden");

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize the quiz on page load
startQuiz();