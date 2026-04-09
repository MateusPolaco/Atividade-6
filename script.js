const questions = [
    {
        q: "Qual o primeiro pokémon do Ash?",
        options: ["Pikachu", "Bulbassaur", "Charmander", "Giratina"],
        correct: 0
    },
    {
        q: "Em Star Wars, quem é o pai de Luke Skywalker?",
        options: ["Obi-Wan", "Darth Vader", "Yoda", "Han Solo"],
        correct: 1
    },
    {
        q: "Qual dessas empresas criou o console PlayStation?",
        options: ["Microsoft", "Nintendo", "Sega", "Sony"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const feedback = document.getElementById('feedback');
const questionScreen = document.getElementById('question-screen');
const scoreScreen = document.getElementById('score-screen');
const finalScoreText = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

function loadQuestion() {
    feedback.textContent = "";
    const qData = questions[currentQuestion];
    questionText.textContent = qData.q;
    optionsContainer.innerHTML = "";

    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(choice) {
    const isCorrect = choice === questions[currentQuestion].correct;
    
    const buttons = optionsContainer.querySelectorAll('button');
    buttons.forEach(b => b.disabled = true);

    if (isCorrect) {
        score++;
        feedback.textContent = "Boa! Você acertou! 🎮";
        feedback.className = "correct";
    } else {
        feedback.textContent = "Erroooou! Que deselegante. 😅";
        feedback.className = "wrong";
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    questionScreen.classList.add('hidden');
    scoreScreen.classList.remove('hidden');
    finalScoreText.textContent = `Você marcou ${score} de ${questions.length} pontos!`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    questionScreen.classList.remove('hidden');
    scoreScreen.classList.add('hidden');
    loadQuestion();
}

restartBtn.addEventListener('click', restartQuiz);

loadQuestion();