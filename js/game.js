// ===== ЛОГИКА ИГРЫ =====
// Пошаговый разбор: ребёнок сам определяет признаки, игра показывает вывод.
//   Шаг 'gender'  — выбрать род
//   Шаг 'ending'  — выбрать окончание
//   Шаг 'result'  — игра показывает, какое это склонение и почему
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

        // Кнопки на экране результатов
        document.getElementById('replay-btn').addEventListener('click', () => {
            this.startLevel(GameState.currentLevel);
        });
        document.getElementById('menu-btn').addEventListener('click', () => {
            showScreen('start');
        });

        // Кнопка "Дальше" после вывода о склонении
        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextQuestion();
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
        // Сброс пошагового состояния
        GameState.step = 'gender';
        GameState.chosenGender = null;
        GameState.chosenEnding = null;
        GameState.mistakeOnQuestion = false;
        UI.renderQuestion(q);
        UI.updateProgress();
    },

    // Ребёнок выбрал род
    chooseGender(gender) {
        const q = GameState.questions[GameState.currentQuestionIndex];
        const correct = gender === q.gender;
        if (correct) {
            AudioManager.playCorrect();
            GameState.chosenGender = gender;
            GameState.step = 'ending';
            UI.renderEndingStep(q);
        } else {
            this.registerMistake();
            AudioManager.playWrong();
            Animations.shake();
            UI.flashWrong('gender', gender);
            UI.showStepHint(`Подумай ещё: «${q.text}» — какого рода? Подставь «он/она/оно».`);
        }
    },

    // Ребёнок выбрал окончание
    chooseEnding(ending) {
        const q = GameState.questions[GameState.currentQuestionIndex];
        const correct = ending === q.ending;
        if (correct) {
            AudioManager.playCorrect();
            GameState.chosenEnding = ending;
            GameState.step = 'result';
            // Очки даём только если вопрос пройден без ошибок
            if (!GameState.mistakeOnQuestion) {
                GameState.score += 10;
            }
            GameState.correctAnswers++;
            UI.updateHUD();
            Animations.celebrate();
            UI.renderResultStep(q);
        } else {
            this.registerMistake();
            AudioManager.playWrong();
            Animations.shake();
            UI.flashWrong('ending', ending);
            UI.showStepHint(`Посмотри на конец слова «${q.text}». Какое окончание выделено?`);
        }
    },

    registerMistake() {
        if (!GameState.mistakeOnQuestion) {
            GameState.mistakeOnQuestion = true;
            GameState.lives--;
            UI.updateHUD();
            if (GameState.lives <= 0) {
                setTimeout(() => this.endGame(), 1200);
            }
        }
    },

    nextQuestion() {
        GameState.currentQuestionIndex++;
        this.loadQuestion();
    },

    endGame() {
        UI.showResults();
    },
};
