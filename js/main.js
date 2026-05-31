// ===== ГЛОБАЛЬНОЕ СОСТОЯНИЕ ИГРЫ =====
const GameState = {
    currentScreen: 'start',
    currentLevel: null,
    score: 0,
    lives: 3,
    currentQuestionIndex: 0,
    questions: [],
    correctAnswers: 0,
    // Пошаговый разбор текущего слова
    step: 'gender',          // 'gender' | 'ending' | 'result'
    chosenGender: null,
    chosenEnding: null,
    mistakeOnQuestion: false,
};

// Сколько вопросов в одной партии
const QUESTIONS_PER_GAME = 10;

// ===== НАВИГАЦИЯ ПО ЭКРАНАМ =====
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const target = document.getElementById(`${screenName}-screen`);
    if (target) {
        target.classList.add('active');
        GameState.currentScreen = screenName;
    }
}

// Перемешать массив (Фишер-Йейтс)
function shuffle(array) {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ===== ЗАПУСК =====
document.addEventListener('DOMContentLoaded', () => {
    UI.init();
    Game.init();
});
