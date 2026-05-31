// ===== БАЗОВЫЕ ТЕСТЫ =====
// Запуск: node tests/game.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

// data.js объявляет глобали через const — в браузере они попадают в window.
// Чтобы достать их из vm, переносим в контекст через globalThis.
const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
const sandbox = { globalThis: {} };
vm.createContext(sandbox);
vm.runInContext(
    dataCode +
    '\nglobalThis.GameData = GameData;' +
    '\nglobalThis.Declensions = Declensions;' +
    '\nglobalThis.Genders = Genders;' +
    '\nglobalThis.Endings = Endings;' +
    '\nglobalThis.declensionOf = declensionOf;',
    sandbox
);
const { GameData, Declensions, Genders, Endings, declensionOf } = sandbox.globalThis;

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

// Структура справочников
assert(typeof GameData === 'object', 'GameData существует');
assert(Object.keys(Declensions).length === 3, 'Описаны 3 склонения');
assert(Object.keys(Genders).length === 3, 'Описаны 3 рода');
assert(Object.keys(Endings).length === 4, 'Описаны 4 варианта окончаний');

[1, 2, 3, 4].forEach(level => {
    assert(GameData[level] && GameData[level].words.length > 0,
        `Уровень ${level} содержит слова`);
});

// У каждого слова корректные признаки
Object.values(GameData).forEach(level => {
    level.words.forEach(w => {
        assert([1, 2, 3].includes(w.answer),
            `"${w.text}" имеет склонение 1, 2 или 3`);
        assert(['m', 'f', 'n'].includes(w.gender),
            `"${w.text}" имеет корректный род`);
        assert(['a', 'oe', 'zero', 'soft'].includes(w.ending),
            `"${w.text}" имеет корректное окончание`);
        assert(typeof w.hint === 'string' && w.hint.length > 0,
            `"${w.text}" имеет объяснение`);
    });
});

// Ключевое: правило declensionOf(род, окончание) даёт правильное склонение
Object.values(GameData).forEach(level => {
    level.words.forEach(w => {
        assert(declensionOf(w.gender, w.ending) === w.answer,
            `Признаки "${w.text}" (${w.gender}+${w.ending}) дают ${w.answer}-е склонение`);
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
