// ===== БАЗОВЫЕ ТЕСТЫ =====
// Запуск: node tests/game.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Загружаем data.js в изолированный контекст
const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
// data.js объявляет глобали через const — в браузере они попадают в window.
// Чтобы достать их из vm, переносим в контекст через globalThis.
const sandbox = { globalThis: {} };
vm.createContext(sandbox);
vm.runInContext(dataCode + '\nglobalThis.GameData = GameData; globalThis.Declensions = Declensions;', sandbox);
const { GameData, Declensions } = sandbox.globalThis;

let passed = 0;
function assert(condition, message) {
    if (!condition) {
        console.error(`❌ Тест не пройден: ${message}`);
        process.exitCode = 1;
    } else {
        passed++;
        console.log(`✅ ${message}`);
    }
}

// Структура данных
assert(typeof GameData === 'object', 'GameData существует');
assert(Object.keys(Declensions).length === 3, 'Описаны 3 склонения');

[1, 2, 3, 4].forEach(level => {
    assert(GameData[level] && GameData[level].words.length > 0,
        `Уровень ${level} содержит слова`);
});

// У каждого слова корректное склонение и подсказка
Object.values(GameData).forEach(level => {
    level.words.forEach(w => {
        assert([1, 2, 3].includes(w.answer),
            `"${w.text}" имеет склонение 1, 2 или 3`);
        assert(typeof w.hint === 'string' && w.hint.length > 0,
            `"${w.text}" имеет подсказку`);
    });
});

// Слова уровней 1-3 относятся к своему склонению
[1, 2, 3].forEach(level => {
    GameData[level].words.forEach(w => {
        assert(w.answer === level,
            `"${w.text}" на уровне ${level} относится к ${level}-му склонению`);
    });
});

// Уровень 4 объединяет все слова
const totalSingle = GameData[1].words.length + GameData[2].words.length + GameData[3].words.length;
assert(GameData[4].words.length === totalSingle,
    'Уровень "вперемешку" объединяет все слова');

console.log(`\n✅ Пройдено проверок: ${passed}`);
