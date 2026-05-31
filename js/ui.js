// ===== ИНТЕРФЕЙС =====
const UI = {
    init() {
        // Кнопки ответа создаются динамически в renderQuestion
    },

    renderQuestion(q) {
        const questionContainer = document.getElementById('question-container');
        const optionsContainer = document.getElementById('options-container');

        // Прячем подсказку от прошлого вопроса
        document.getElementById('hint-box').classList.remove('visible');
        document.getElementById('hint-box').textContent = '';

        // Показываем слово
        questionContainer.innerHTML = `<div class="question-text">${q.text}</div>`;

        // Три кнопки склонений
        optionsContainer.innerHTML = '';
        [1, 2, 3].forEach(decl => {
            const btn = document.createElement('button');
            btn.className = `option-btn decl-${decl}`;
            btn.innerHTML = `<span class="opt-num">${decl}</span><span class="opt-text">склонение</span>`;
            btn.addEventListener('click', () => {
                if (GameState.selectedAnswer !== null) return;
                GameState.selectedAnswer = decl;
                this.markAnswer(decl, q.answer);
                Game.checkAnswer(decl);
            });
            optionsContainer.appendChild(btn);
        });
    },

    markAnswer(chosen, correct) {
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, i) => {
            const decl = i + 1;
            btn.disabled = true;
            if (decl === correct) {
                btn.classList.add('correct-answer');
            } else if (decl === chosen) {
                btn.classList.add('wrong-answer');
            }
        });
    },

    updateHUD() {
        document.getElementById('score').textContent = GameState.score;
        const hearts = '❤️'.repeat(Math.max(0, GameState.lives));
        document.getElementById('lives').textContent = hearts || '💔';
    },

    updateProgress() {
        const current = GameState.currentQuestionIndex + 1;
        const total = GameState.questions.length;
        document.getElementById('progress').textContent = `${current} / ${total}`;
    },

    showFeedback(isCorrect, q) {
        const feedback = document.getElementById('feedback');
        if (isCorrect) {
            feedback.textContent = '✅ Верно!';
            feedback.className = 'feedback correct';
        } else {
            feedback.textContent = `❌ Правильно: ${q.answer}-е склонение`;
            feedback.className = 'feedback wrong';
        }
        // При ошибке сразу показываем объяснение
        if (!isCorrect) {
            this.showHint(q);
        }
    },

    showHint(q) {
        const word = q || GameState.questions[GameState.currentQuestionIndex];
        if (!word) return;
        const hintBox = document.getElementById('hint-box');
        hintBox.textContent = '💡 ' + word.hint;
        hintBox.classList.add('visible');
    },

    showResults() {
        showScreen('results');
        document.getElementById('final-score').textContent = GameState.score;
        document.getElementById('correct-count').textContent =
            `${GameState.correctAnswers} из ${GameState.questions.length}`;

        // Лучший результат на этом уровне
        const best = Storage.updateBest(GameState.currentLevel, GameState.score);
        document.getElementById('best-score').textContent = best;

        document.getElementById('stars-container').innerHTML = this.renderStars();
    },

    renderStars() {
        const total = GameState.questions.length;
        const ratio = total > 0 ? GameState.correctAnswers / total : 0;
        const count = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : ratio > 0 ? 1 : 0;
        return '⭐'.repeat(count) + '☆'.repeat(3 - count);
    },
};
