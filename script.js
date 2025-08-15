const questions = [
    { q: "What is a synonym of 'happy'?", correct: "joyful", options: ["sad", "angry", "joyful", "tired"] },
    { q: "What is an antonym of 'hot'?", correct: "cold", options: ["warm", "mild", "cold", "humid"] },
    { q: "What does 'benevolent' mean?", correct: "kind", options: ["rude", "selfish", "cruel", "kind"] },
    { q: "What is a synonym of 'fast'?", correct: "quick", options: ["slow", "lazy", "calm", "quick"] },
    { q: "What does 'fragile' mean?", correct: "delicate", options: ["strong", "tough", "solid", "delicate"] },
];

let current = 0;
let score = 0;

function showQuestion() {
    const q = questions[current];
    document.getElementById("question").innerText = q.q;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt);
        optionsDiv.appendChild(btn);
    });

    document.getElementById("feedback").innerText = "";
    updateProgress();
}

function checkAnswer(answer) {
    const q = questions[current];
    const feedback = document.getElementById("feedback");

    if (answer === q.correct) {
        score++;
        feedback.innerText = "✅ Correct!";
        feedback.style.color = "green";
    } else {
        feedback.innerText = `❌ Wrong! Correct answer: ${q.correct}`;
        feedback.style.color = "red";
        document.getElementById("options").style.animation = "shake 0.3s";
        setTimeout(() => document.getElementById("options").style.animation = "", 300);
    }
}

function nextQuestion() {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        document.getElementById("game").innerHTML = `<h2>🏆 Game Over! Your score: ${score}/${questions.length}</h2>`;
    }
}

function updateProgress() {
    const progress = (current / questions.length) * 100;
    document.getElementById("progress-bar").style.width = progress + "%";
}

// Start the game
showQuestion();
