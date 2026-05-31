// ===== ИНТЕРФЕЙС =====
// Пошаговый разбор: слово → выбор рода → выбор окончания → вывод о склонении.
const UI = {
    init() {
        // Элементы создаются динамически на каждом шаге
    },

    // --- ШАГ 1: показать слово и спросить род ---
    renderQuestion(q) {
        this.hideHint();
        this.hideNext();
        document.getElementById('feedback').className = 'feedback';
        document.getElementById('feedback').textContent = '';

        const word = document.getElementById('question-container');
        word.innerHTML = `
            <div class="word-card">
                <div class="word-text">${q.text}</div>
            </div>
            <div class="step-question">Шаг 1. Какой это род?</div>
            <div class="step-tip">Подставь слово: <b>он</b>, <b>она</b> или <b>оно</b>?</div>
        `;
        this.renderGenderStep();
    },

    renderGenderStep() {
        const box = document.getElementById('options-container');
        box.innerHTML = '';
        ['m', 'f', 'n'].forEach(g => {
            const info = Genders[g];
            const btn = document.createElement('button');
            btn.className = `option-btn gender-${g}`;
            btn.dataset.value = g;
            btn.innerHTML = `<span class="opt-emoji">${info.emoji}</span><span class="opt-text">${info.label} род</span>`;
            btn.addEventListener('click', () => {
                if (GameState.step !== 'gender') return;
                Game.chooseGender(g);
            });
            box.appendChild(btn);
        });
    },

    // --- ШАГ 2: спросить окончание ---
    renderEndingStep(q) {
        this.hideHint();
        // Помечаем выбранный род «галочкой» в слове-карточке
        const word = document.getElementById('question-container');
        const g = Genders[q.gender];
        word.innerHTML = `
            <div class="word-card">
                <div class="word-text">${this.highlightEnding(q)}</div>
            </div>
            <div class="chosen-line">✅ ${g.emoji} ${g.label} род</div>
            <div class="step-question">Шаг 2. Какое окончание?</div>
            <div class="step-tip">Посмотри на <b>конец</b> слова.</div>
        `;

        const box = document.getElementById('options-container');
        box.innerHTML = '';
        ['a', 'oe', 'zero', 'soft'].forEach(e => {
            const info = Endings[e];
            const btn = document.createElement('button');
            btn.className = `option-btn ending-btn`;
            btn.dataset.value = e;
            btn.innerHTML = `<span class="opt-text">${info.label}</span>`;
            btn.addEventListener('click', () => {
                if (GameState.step !== 'ending') return;
                Game.chooseEnding(e);
            });
            box.appendChild(btn);
        });
    },

    // --- ШАГ 3: вывод о склонении ---
    renderResultStep(q) {
        this.hideHint();
        const g = Genders[q.gender];
        const e = Endings[q.ending];
        const declColor = `decl-${q.answer}`;

        const word = document.getElementById('question-container');
        word.innerHTML = `
            <div class="word-card ${declColor}-bg">
                <div class="word-text">${this.highlightEnding(q)}</div>
            </div>
            <div class="result-chain">
                <span class="chip">${g.emoji} ${g.short}</span>
                <span class="plus">+</span>
                <span class="chip">${e.label}</span>
                <span class="arrow">→</span>
                <span class="chip decl-chip ${declColor}">${q.answer}-е склонение</span>
            </div>
        `;

        const box = document.getElementById('options-container');
        box.innerHTML = `<div class="result-explain">🎯 ${this.capitalize(q.hint)}</div>`;

        const feedback = document.getElementById('feedback');
        feedback.textContent = GameState.mistakeOnQuestion ? '👍 Разобрались!' : '🌟 Отлично, без ошибок!';
        feedback.className = 'feedback correct';

        this.showNext();
    },

    // Подсветить окончание в слове (последняя буква, если есть окончание)
    highlightEnding(q) {
        if (q.ending === 'zero') {
            // нулевое — показываем пустой квадрат после слова
            return `${q.text}<span class="ending-box">▢</span>`;
        }
        const last = q.text.slice(-1);
        const stem = q.text.slice(0, -1);
        return `${stem}<span class="ending-mark">${last}</span>`;
    },

    // Мигнуть красным на неверной кнопке шага
    flashWrong(step, value) {
        const btn = document.querySelector(`#options-container .option-btn[data-value="${value}"]`);
        if (!btn) return;
        btn.classList.add('wrong-answer');
        setTimeout(() => btn.classList.remove('wrong-answer'), 700);
    },

    showStepHint(text) {
        const hintBox = document.getElementById('hint-box');
        hintBox.textContent = '💡 ' + text;
        hintBox.classList.add('visible');
    },

    hideHint() {
        const hintBox = document.getElementById('hint-box');
        hintBox.classList.remove('visible');
        hintBox.textContent = '';
    },

    showNext() {
        document.getElementById('next-btn').classList.add('visible');
    },

    hideNext() {
        document.getElementById('next-btn').classList.remove('visible');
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

    showResults() {
        showScreen('results');
        document.getElementById('final-score').textContent = GameState.score;
        document.getElementById('correct-count').textContent =
            `${GameState.correctAnswers} из ${GameState.questions.length}`;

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

    capitalize(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    },
};
