// -------------------------------------------
// QUIZ DATA
// -------------------------------------------

// AE1 – 25 QUESTIONS
const ae1Questions = [
    {
        question: "What is the required word count for the AE1 Project Report?",
        answers: [
            { text: "1000 words", correct: false },
            { text: "1500 words (+/-10%)", correct: true },
            { text: "2000 words", correct: false },
            { text: "No word limit", correct: false }
        ]
    },
    {
        question: "Is the AE1 Project Report an individual or group assignment?",
        answers: [
            { text: "Group work", correct: false },
            { text: "Individual work", correct: true },
            { text: "Either one", correct: false },
            { text: "Depends on topic", correct: false }
        ]
    },
    {
        question: "What percentage of the module grade does AE1 contribute?",
        answers: [
            { text: "25%", correct: false },
            { text: "50%", correct: true },
            { text: "75%", correct: false },
            { text: "100%", correct: false }
        ]
    },
    {
        question: "Are draft submissions accepted and marked?",
        answers: [
            { text: "Yes, drafts are marked", correct: false },
            { text: "No, drafts are not considered attempts", correct: true },
            { text: "Only if emailed to the tutor", correct: false },
            { text: "Only if submitted early", correct: false }
        ]
    },
    {
        question: "What is AI allowed for in this assessment?",
        answers: [
            { text: "Writing the full report", correct: false },
            { text: "Planning, outlining, and research", correct: true },
            { text: "Generating references", correct: false },
            { text: "Editing the final submission", correct: false }
        ]
    },
    {
        question: "Which section introduces the project and provides background?",
        answers: [
            { text: "Methods", correct: false },
            { text: "Introduction", correct: true },
            { text: "Conclusion", correct: false },
            { text: "Appendix", correct: false }
        ]
    },
    {
        question: "What is the purpose of the Literature Review?",
        answers: [
            { text: "To list your personal opinions", correct: false },
            { text: "To summarise existing research and identify gaps", correct: true },
            { text: "To describe your final results", correct: false },
            { text: "To explain your project plan", correct: false }
        ]
    },
    {
        question: "How many objectives should you include?",
        answers: [
            { text: "1–2", correct: false },
            { text: "No more than 6", correct: true },
            { text: "10 or more", correct: false },
            { text: "As many as possible", correct: false }
        ]
    },
    {
        question: "What does the Aim represent?",
        answers: [
            { text: "A detailed list of tasks", correct: false },
            { text: "The overall purpose of the project", correct: true },
            { text: "A summary of results", correct: false },
            { text: "A list of references", correct: false }
        ]
    },
    {
        question: "What should Objectives be?",
        answers: [
            { text: "Vague and general", correct: false },
            { text: "Measurable and specific", correct: true },
            { text: "Optional", correct: false },
            { text: "Only one objective is required", correct: false }
        ]
    },
    {
        question: "What belongs in the Requirements/Specifications section?",
        answers: [
            { text: "Your personal biography", correct: false },
            { text: "Project needs, features, and functions", correct: true },
            { text: "Your final evaluation", correct: false },
            { text: "A list of references", correct: false }
        ]
    },
    {
        question: "What should the Methods section include?",
        answers: [
            { text: "Research tools and techniques you will use", correct: true },
            { text: "Your final results", correct: false },
            { text: "Only diagrams", correct: false },
            { text: "A list of references", correct: false }
        ]
    },
    {
        question: "Which of the following is a valid research method?",
        answers: [
            { text: "Guessing", correct: false },
            { text: "Questionnaires or focus groups", correct: true },
            { text: "Copying from the internet", correct: false },
            { text: "Skipping research entirely", correct: false }
        ]
    },
    {
        question: "What is the difference between Agile and Waterfall?",
        answers: [
            { text: "Agile is flexible, Waterfall is linear", correct: true },
            { text: "Waterfall is flexible, Agile is linear", correct: false },
            { text: "They are identical", correct: false },
            { text: "Neither is used in project management", correct: false }
        ]
    },
    {
        question: "What must you do in the Project Management section?",
        answers: [
            { text: "Choose and justify a methodology", correct: true },
            { text: "Write your conclusion", correct: false },
            { text: "Describe your literature review", correct: false },
            { text: "List your references", correct: false }
        ]
    },
    {
        question: "Where can the project plan be placed?",
        answers: [
            { text: "In the appendix", correct: true },
            { text: "In the introduction", correct: false },
            { text: "In the references", correct: false },
            { text: "It should not be included", correct: false }
        ]
    },
    {
        question: "Which referencing style is required?",
        answers: [
            { text: "APA", correct: false },
            { text: "Harvard", correct: true },
            { text: "MLA", correct: false },
            { text: "Chicago", correct: false }
        ]
    },
    {
        question: "What is Academic Misconduct?",
        answers: [
            { text: "Submitting work early", correct: false },
            { text: "Using others' work without referencing", correct: true },
            { text: "Writing too many words", correct: false },
            { text: "Submitting a PDF", correct: false }
        ]
    },
    {
        question: "When is Ethics Approval required?",
        answers: [
            { text: "When your project involves human participants", correct: true },
            { text: "When writing the introduction", correct: false },
            { text: "When choosing a font", correct: false },
            { text: "Never required", correct: false }
        ]
    },
    {
        question: "What happens if you submit up to 7 days late?",
        answers: [
            { text: "You get full marks", correct: false },
            { text: "Your mark is capped at 40%", correct: true },
            { text: "Your work is deleted", correct: false },
            { text: "You automatically fail", correct: false }
        ]
    },
    {
        question: "What happens if you submit more than 7 days late?",
        answers: [
            { text: "It receives a zero", correct: true },
            { text: "It is marked normally", correct: false },
            { text: "It is capped at 50%", correct: false },
            { text: "You get an extension automatically", correct: false }
        ]
    },
    {
        question: "What is the purpose of Extenuating Circumstances (EC)?",
        answers: [
            { text: "To avoid doing the assignment", correct: false },
            { text: "To request an extension due to genuine issues", correct: true },
            { text: "To increase your grade", correct: false },
            { text: "To skip the module", correct: false }
        ]
    },
    {
        question: "Is the Evaluation section mandatory?",
        answers: [
            { text: "Only if the artefact is completed", correct: true },
            { text: "Yes, always", correct: false },
            { text: "Never included", correct: false },
            { text: "Only if the tutor requests it", correct: false }
        ]
    },
    {
        question: "What writing style must be used?",
        answers: [
            { text: "Informal and casual", correct: false },
            { text: "Academic writing style", correct: true },
            { text: "Bullet points only", correct: false },
            { text: "No references needed", correct: false }
        ]
    },
    {
        question: "What must the reference list include?",
        answers: [
            { text: "Only websites", correct: false },
            { text: "All sources cited in Harvard style", correct: true },
            { text: "Only books", correct: false },
            { text: "Only journal articles", correct: false }
        ]
    }
];


// -------------------------------------------
// AE2 – 20 QUESTIONS
// -------------------------------------------

const ae2Questions = [
    {
        question: "What is the maximum allowed duration for the AE2 presentation?",
        answers: [
            { text: "10 minutes", correct: true },
            { text: "15 minutes", correct: false },
            { text: "20 minutes", correct: false },
            { text: "No time limit", correct: false }
        ]
    },
    {
        question: "What happens if the presentation exceeds the maximum time limit?",
        answers: [
            { text: "Extra marks are awarded", correct: false },
            { text: "Any content beyond the limit is disregarded", correct: true },
            { text: "The presentation is cancelled", correct: false },
            { text: "The time limit is extended", correct: false }
        ]
    },
    {
        question: "Is the AE2 presentation an individual or group assessment?",
        answers: [
            { text: "Individual", correct: true },
            { text: "Group", correct: false },
            { text: "Either one", correct: false },
            { text: "Depends on the topic", correct: false }
        ]
    },
    {
        question: "What percentage of the module grade does AE2 contribute?",
        answers: [
            { text: "25%", correct: false },
            { text: "40%", correct: false },
            { text: "50%", correct: true },
            { text: "75%", correct: false }
        ]
    },
    {
        question: "What is the main purpose of the AE2 presentation?",
        answers: [
            { text: "To help someone with no prior knowledge understand your project", correct: true },
            { text: "To read your report aloud", correct: false },
            { text: "To only show your code", correct: false },
            { text: "To present your references", correct: false }
        ]
    },
    {
        question: "Which of the following sections must be included in the presentation?",
        answers: [
            { text: "Title", correct: false },
            { text: "Introduction", correct: false },
            { text: "Aim and Objectives", correct: false },
            { text: "All of the above", correct: true }
        ]
    },
    {
        question: "What should be included in the Research & Implementation section?",
        answers: [
            { text: "Methods, tools, technologies, and issues encountered", correct: true },
            { text: "Only results", correct: false },
            { text: "Only references", correct: false },
            { text: "Only the project plan", correct: false }
        ]
    },
    {
        question: "What must be done in the Project Management section?",
        answers: [
            { text: "Justify a chosen project management methodology", correct: true },
            { text: "Only draw a Gantt chart", correct: false },
            { text: "Only discuss risks", correct: false },
            { text: "Skip this section", correct: false }
        ]
    },
    {
        question: "Where should the project plan be included?",
        answers: [
            { text: "In the Project Management section", correct: true },
            { text: "In the Introduction", correct: false },
            { text: "In the References", correct: false },
            { text: "In the Conclusion", correct: false }
        ]
    },
    {
        question: "What is the purpose of the Evaluation section?",
        answers: [
            { text: "To discuss selected objectives and how successful the project was", correct: true },
            { text: "To list references", correct: false },
            { text: "To show only code", correct: false },
            { text: "To describe slide design", correct: false }
        ]
    },
    {
        question: "Is the Results section mandatory?",
        answers: [
            { text: "No, it is optional", correct: true },
            { text: "Yes", correct: false },
            { text: "Only if the artefact is digital", correct: false },
            { text: "Only if the tutor requests it", correct: false }
        ]
    },
    {
        question: "What must be demonstrated during the presentation?",
        answers: [
            { text: "The project artefact", correct: true },
            { text: "Only slides", correct: false },
            { text: "Only references", correct: false },
            { text: "Only the project plan", correct: false }
        ]
    },
    {
        question: "What is AI allowed to be used for in AE2?",
        answers: [
            { text: "Planning, outlining, and research", correct: true },
            { text: "Writing the full presentation", correct: false },
            { text: "Creating all slides", correct: false },
            { text: "Answering questions during the presentation", correct: false }
        ]
    },
    {
        question: "How must the AE2 presentation be submitted?",
        answers: [
            { text: "Online only", correct: true },
            { text: "By email", correct: false },
            { text: "On a USB stick", correct: false },
            { text: "Printed and handed in", correct: false }
        ]
    },
    {
        question: "Are draft submissions accepted for AE2?",
        answers: [
            { text: "No", correct: true },
            { text: "Yes", correct: false },
            { text: "Only if submitted early", correct: false },
            { text: "Only if emailed to the tutor", correct: false }
        ]
    },
    {
        question: "What happens if AE2 is submitted up to 7 days late?",
        answers: [
            { text: "The mark is capped at 40%", correct: true },
            { text: "Full marks are given", correct: false },
            { text: "A zero is awarded", correct: false },
            { text: "The presentation must be repeated", correct: false }
        ]
    },
    {
        question: "What happens if AE2 is submitted more than 7 days late?",
        answers: [
            { text: "A zero is awarded", correct: true },
            { text: "The mark is capped at 40%", correct: false },
            { text: "Full marks are given", correct: false },
            { text: "An automatic extension is granted", correct: false }
        ]
    },
    {
        question: "What can Extenuating Circumstances provide?",
        answers: [
            { text: "A 7‑day extension or a defer opportunity", correct: true },
            { text: "A grade increase", correct: false },
            { text: "Unlimited extra time", correct: false },
            { text: "Exemption from presenting", correct: false }
        ]
    },
    {
        question: "Which learning outcomes does AE2 assess?",
        answers: [
            { text: "K1, K2, C1, P1, T1", correct: true },
            { text: "Only K1", correct: false },
            { text: "Only P1", correct: false },
            { text: "Only T1", correct: false }
        ]
    },
    {
        question: "How should questions be answered during the presentation?",
        answers: [
            { text: "Confidently and informatively", correct: true },
            { text: "By saying 'I don't know' to everything", correct: false },
            { text: "By refusing to answer", correct: false },
            { text: "By reading from the slides only", correct: false }
        ]
    }
];


// -------------------------------------------
// QUIZ LOGIC
// -------------------------------------------

let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;

const menuScreen = document.getElementById("menu-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const quizTitle = document.getElementById("quiz-title");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const progressBar = document.getElementById("progress");

const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");

document.querySelectorAll(".menu-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const quizType = btn.getAttribute("data-quiz");
        startQuiz(quizType);
    });
});

document.getElementById("restart-btn").addEventListener("click", () => {
    resultScreen.classList.remove("active");
    menuScreen.classList.add("active");
    progressBar.style.width = "0%";
});


// -------------------------------------------
// START QUIZ
// -------------------------------------------

function startQuiz(type) {
    currentQuiz = type === "ae1" ? ae1Questions : ae2Questions;

    quizTitle.textContent = type === "ae1" 
        ? "AE1 – Report Quiz" 
        : "AE2 – Presentation Quiz";

    currentQuestionIndex = 0;
    score = 0;

    totalQuestionsSpan.textContent = currentQuiz.length;
    scoreSpan.textContent = score;

    menuScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    loadQuestion();
}


// -------------------------------------------
// LOAD QUESTION
// -------------------------------------------

function loadQuestion() {
    const current = currentQuiz[currentQuestionIndex];

    questionText.textContent = current.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    answersContainer.innerHTML = "";

    current.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.classList.add("answer-btn");
        btn.textContent = answer.text;

        btn.addEventListener("click", () => selectAnswer(btn, answer.correct));

        answersContainer.appendChild(btn);
    });

    updateProgress();
}


// -------------------------------------------
// HANDLE ANSWER
// -------------------------------------------

function selectAnswer(button, isCorrect) {
    const buttons = answersContainer.querySelectorAll(".answer-btn");

    buttons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        button.classList.add("correct");
        score++;
        scoreSpan.textContent = score;
    } else {
        button.classList.add("incorrect");
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if (currentQuestionIndex < currentQuiz.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 700);
}


// -------------------------------------------
// PROGRESS BAR
// -------------------------------------------

function updateProgress() {
    const progressPercent = ((currentQuestionIndex) / currentQuiz.length) * 100;
    progressBar.style.width = progressPercent + "%";
}


// -------------------------------------------
// RESULTS
// -------------------------------------------

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;
    maxScoreSpan.textContent = currentQuiz.length;

    const percentage = (score / currentQuiz.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "Perfect score! Outstanding work.";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You understand the assessment well.";
    } else if (percentage >= 50) {
        resultMessage.textContent = "Not bad — but you can improve.";
    } else {
        resultMessage.textContent = "Keep studying — you can do better next time.";
    }

    progressBar.style.width = "100%";
}
