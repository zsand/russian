// ===== ЛОГИКА ИГРЫ =====
const Game = {
    init() {
        // Кнопки выбора уровня
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const level = parseInt(btn.dataset.level);
                this.startLevel(level);
            });
        });

        // Кнопка "назад" из игры
        document.getElementById('back-btn').addEventListener('click', () => {
            showScreen('start');
        });

        // Правила
        document.getElementById('rules-btn').addEventListener('click', () => {
            showScreen('rules');
        });
        document.getElementById('rules-back-btn').addEventListener('click', () => {
            showScreen('start');
        });

        // Подсказка во время игры
        document.getElementById('hint-btn').addEventListener('click', () => {
            UI.showHint();
        });

        // Кнопки на экране результатов
        document.getElementById('replay-btn').addEventListener('click', () => {
            this.startLevel(GameState.currentLevel);
        });
        document.getElementById('menu-btn').addEventListener('click', () => {
            showScreen('start');
        });
    },

    startLevel(level) {
        GameState.currentLevel = level;
        GameState.score = 0;
        GameState.lives = 3;
        GameState.currentQuestionIndex = 0;
        GameState.correctAnswers = 0;
        // Берём перемешанные слова, ограничиваем размером партии
        GameState.questions = shuffle(GameData[level].words).slice(0, QUESTIONS_PER_GAME);
        showScreen('game');
        UI.updateHUD();
        this.loadQuestion();
    },

    loadQuestion() {
        const q = GameState.questions[GameState.currentQuestionIndex];
        if (!q) {
            this.endGame();
            return;
        }
        UI.renderQuestion(q);
        UI.updateProgress();
        GameState.selectedAnswer = null;
    },

    checkAnswer(answer) {
        const q = GameState.questions[GameState.currentQuestionIndex];
        const isCorrect = answer === q.answer;
        if (isCorrect) {
            GameState.score += 10;
            GameState.correctAnswers++;
            AudioManager.playCorrect();
            Animations.celebrate();
        } else {
            GameState.lives--;
            AudioManager.playWrong();
            Animations.shake();
        }
        UI.updateHUD();
        UI.showFeedback(isCorrect, q);

        if (GameState.lives <= 0) {
            setTimeout(() => this.endGame(), 1800);
            return;
        }

        setTimeout(() => {
            GameState.currentQuestionIndex++;
            this.loadQuestion();
        }, 1800);
    },

    endGame() {
        UI.showResults();
    },
};
