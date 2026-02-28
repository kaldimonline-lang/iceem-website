const quizData = [
    {
        question: "Quelle est votre méthode principale de désinfection ?",
        options: [
            { text: "Manuelle (Lingettes/Sprays)", score: 10 },
            { text: "Vapeur / Bio-nettoyage", score: 20 },
            { text: "Aucune méthode spécifique", score: 0 }
        ]
    },
    {
        question: "Combien de temps consacrez-vous au bionettoyage d'une chambre ?",
        options: [
            { text: "Moins de 15 min", score: 0 },
            { text: "15 à 30 min", score: 10 },
            { text: "Plus de 45 min", score: 20 }
        ]
    },
    {
        question: "Avez-vous eu des cas d'infections nosocomiales récemment ?",
        options: [
            { text: "Oui, plusieurs", score: 0 },
            { text: "Oui, quelques cas isolés", score: 10 },
            { text: "Non, aucun", score: 30 }
        ]
    }
];

let currentQuestion = 0;
let totalScore = 0;

function startQuiz() {
    currentQuestion = 0;
    totalScore = 0;
    showQuestion();
}

function showQuestion() {
    const container = document.getElementById('quiz-app');
    const q = quizData[currentQuestion];

    let html = `
        <div class="quiz-step" style="animation: fadeIn 0.5s;">
            <div style="margin-bottom: 20px; color: #888; font-size: 0.9rem;">Question ${currentQuestion + 1} / ${quizData.length}</div>
            <h3 style="margin-bottom: 30px; color: var(--primary-color);">${q.question}</h3>
            <div class="quiz-options" style="display: flex; flex-direction: column; gap: 15px;">
    `;

    q.options.forEach((opt, index) => {
        html += `
            <button onclick="selectOption(${opt.score})" 
                style="padding: 15px; border: 2px solid #eee; border-radius: 10px; background: white; cursor: pointer; text-align: left; font-size: 1rem; transition: all 0.2s;"
                onmouseover="this.style.borderColor='var(--primary-color)'; this.style.background='#f0f8ff'"
                onmouseout="this.style.borderColor='#eee'; this.style.background='white'">
                ${opt.text}
            </button>
        `;
    });

    html += `</div></div>`;
    container.innerHTML = html;
}

function selectOption(score) {
    totalScore += score;
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showLeadForm();
    }
}

function showLeadForm() {
    const container = document.getElementById('quiz-app');
    container.innerHTML = `
        <div style="animation: fadeIn 0.5s;">
            <i class="fas fa-calculator" style="font-size: 3rem; color: var(--accent-color); margin-bottom: 20px;"></i>
            <h3>Calcul du score en cours...</h3>
            <p style="margin-bottom: 20px;">Pour recevoir votre diagnostic détaillé et votre score de sécurité, veuillez entrer vos coordonnées.</p>
            <form onsubmit="showResult(event)" style="text-align: left; max-width: 400px; margin: 0 auto;">
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px; font-weight: bold;">Votre Email</label>
                    <input type="email" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                </div>
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px; font-weight: bold;">Votre Téléphone</label>
                    <input type="tel" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Voir mon Résultat</button>
            </form>
        </div>
    `;
}

function showResult(e) {
    e.preventDefault();
    const container = document.getElementById('quiz-app');

    let message = "";
    let color = "";

    if (totalScore >= 60) {
        message = "Excellent ! Votre niveau de sécurité est optimal.";
        color = "#28a745";
    } else if (totalScore >= 30) {
        message = "Bon, mais peut être amélioré. SteriPro pourrait renforcer votre sécurité.";
        color = "#ffc107";
    } else {
        message = "Attention ! Votre établissement présente des risques. Un audit est recommandé.";
        color = "#dc3545";
    }

    container.innerHTML = `
        <div style="animation: fadeIn 0.5s;">
            <div style="font-size: 4rem; font-weight: bold; color: ${color}; margin-bottom: 10px;">${totalScore}/70</div>
            <h3 style="margin-bottom: 20px;">${message}</h3>
            <p style="color: #666; margin-bottom: 30px;">Un expert ICEEM va vous contacter pour analyser ces résultats.</p>
            <a href="#contact" class="btn btn-primary">Réserver mon Audit Gratuit</a>
        </div>
    `;
}
