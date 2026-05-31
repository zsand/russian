// ===== ДАННЫЕ ИГРЫ =====
// Каждое слово описывается признаками, по которым определяется склонение:
//   gender — род: 'm' мужской, 'f' женский, 'n' средний
//   ending — окончание: 'a' (-а/-я), 'oe' (-о/-е), 'zero' (нулевое), 'soft' (-ь)
//   answer — итоговое склонение 1/2/3 (для проверки и статистики)
//   hint   — короткое объяснение-вывод

const Declensions = {
    1: '1-е склонение',
    2: '2-е склонение',
    3: '3-е склонение',
};

// Подписи родов (для кнопок шага «род»)
const Genders = {
    m: { label: 'мужской',  emoji: '👦', short: 'м. р.' },
    f: { label: 'женский',  emoji: '👧', short: 'ж. р.' },
    n: { label: 'средний',  emoji: '☀️', short: 'ср. р.' },
};

// Подписи окончаний (для кнопок шага «окончание»)
const Endings = {
    a:    { label: '-а, -я',          hint: 'оканчивается на -а или -я' },
    oe:   { label: '-о, -е',          hint: 'оканчивается на -о или -е' },
    zero: { label: 'нулевое',         hint: 'оканчивается на согласный, окончания нет' },
    soft: { label: '-ь (мягкий знак)',hint: 'оканчивается на мягкий знак -ь' },
};

// Правило: (род + окончание) → склонение.
// Используется и игрой, и для генерации правильного ответа.
function declensionOf(gender, ending) {
    // 1-е: ж. и м. род на -а/-я
    if (ending === 'a' && (gender === 'f' || gender === 'm')) return 1;
    // 2-е: м. род с нулевым окончанием ИЛИ ср. род на -о/-е
    if (ending === 'zero' && gender === 'm') return 2;
    if (ending === 'oe' && gender === 'n') return 2;
    // 3-е: ж. род на -ь
    if (ending === 'soft' && gender === 'f') return 3;
    return null;
}

const GameData = {
    // Уровень 1 — слова 1-го склонения
    1: {
        name: '1-е склонение',
        words: [
            { text: 'дядя',    gender: 'm', ending: 'a',    answer: 1, hint: 'мужской род + окончание -я → 1-е склонение' },
            { text: 'папа',    gender: 'm', ending: 'a',    answer: 1, hint: 'мужской род + окончание -а → 1-е склонение' },
            { text: 'поляна',  gender: 'f', ending: 'a',    answer: 1, hint: 'женский род + окончание -а → 1-е склонение' },
            { text: 'земля',   gender: 'f', ending: 'a',    answer: 1, hint: 'женский род + окончание -я → 1-е склонение' },
            { text: 'мама',    gender: 'f', ending: 'a',    answer: 1, hint: 'женский род + окончание -а → 1-е склонение' },
            { text: 'неделя',  gender: 'f', ending: 'a',    answer: 1, hint: 'женский род + окончание -я → 1-е склонение' },
            { text: 'дедушка', gender: 'm', ending: 'a',    answer: 1, hint: 'мужской род + окончание -а → 1-е склонение' },
            { text: 'школа',   gender: 'f', ending: 'a',    answer: 1, hint: 'женский род + окончание -а → 1-е склонение' },
            { text: 'песня',   gender: 'f', ending: 'a',    answer: 1, hint: 'женский род + окончание -я → 1-е склонение' },
            { text: 'юноша',   gender: 'm', ending: 'a',    answer: 1, hint: 'мужской род + окончание -а → 1-е склонение' },
        ],
    },
    // Уровень 2 — слова 2-го склонения
    2: {
        name: '2-е склонение',
        words: [
            { text: 'конь',    gender: 'm', ending: 'zero', answer: 2, hint: 'мужской род + нулевое окончание → 2-е склонение' },
            { text: 'дом',     gender: 'm', ending: 'zero', answer: 2, hint: 'мужской род + нулевое окончание → 2-е склонение' },
            { text: 'солнце',  gender: 'n', ending: 'oe',   answer: 2, hint: 'средний род + окончание -е → 2-е склонение' },
            { text: 'утро',    gender: 'n', ending: 'oe',   answer: 2, hint: 'средний род + окончание -о → 2-е склонение' },
            { text: 'стол',    gender: 'm', ending: 'zero', answer: 2, hint: 'мужской род + нулевое окончание → 2-е склонение' },
            { text: 'окно',    gender: 'n', ending: 'oe',   answer: 2, hint: 'средний род + окончание -о → 2-е склонение' },
            { text: 'море',    gender: 'n', ending: 'oe',   answer: 2, hint: 'средний род + окончание -е → 2-е склонение' },
            { text: 'друг',    gender: 'm', ending: 'zero', answer: 2, hint: 'мужской род + нулевое окончание → 2-е склонение' },
            { text: 'село',    gender: 'n', ending: 'oe',   answer: 2, hint: 'средний род + окончание -о → 2-е склонение' },
            { text: 'учитель', gender: 'm', ending: 'zero', answer: 2, hint: 'мужской род + нулевое окончание → 2-е склонение' },
        ],
    },
    // Уровень 3 — слова 3-го склонения
    3: {
        name: '3-е склонение',
        words: [
            { text: 'мышь',    gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'ночь',    gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'сирень',  gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'мать',    gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'дочь',    gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'тетрадь', gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'степь',   gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'печь',    gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'площадь', gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
            { text: 'рожь',    gender: 'f', ending: 'soft', answer: 3, hint: 'женский род + мягкий знак -ь → 3-е склонение' },
        ],
    },
};

// Уровень 4 — всё вперемешку (собирается из остальных уровней)
GameData[4] = {
    name: 'Всё вперемешку',
    words: [
        ...GameData[1].words,
        ...GameData[2].words,
        ...GameData[3].words,
    ],
};
