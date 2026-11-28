
const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["CSS", "HTML", "Python", "Java"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling websites?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language makes websites interactive?",
        options: ["JavaScript", "HTML", "SQL", "C"],
        answer: "JavaScript"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which company developed JavaScript's original engine?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: "Netscape"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function startQuiz() {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    currentQuestion = 0;
    score = 0;

    showQuestion();
}

function showQuestion() {
    selectedAnswer = null;

    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    const optionsContainer = document.getElementById("options");

    optionsContainer.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("div");

        button.textContent = option;
        button.classList.add("option");

        button.onclick = function() {
            selectAnswer(option, button);
        };

        optionsContainer.appendChild(button);
    });

    document.getElementById("next-btn").disabled = true;
}

function selectAnswer(answer, selectedButton) {
    if (selectedAnswer !== null) return;

    selectedAnswer = answer;

    const correctAnswer = questions[currentQuestion].answer;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.style.pointerEvents = "none";

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (answer === correctAnswer) {
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("progress").style.width = "100%";

    document.getElementById("final-score").textContent =
        `${score} / ${questions.length}`;

    let message = "";

    if (score === 5) {
        message = "Excellent! Perfect Score!";
    } else if (score >= 3) {
        message = "Great Job! Keep Learning!";
    } else {
        message = "Good Try! Practice Makes Perfect!";
    }

    document.getElementById("result-message").textContent = message;
}

function restartQuiz() {
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");

    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
}
