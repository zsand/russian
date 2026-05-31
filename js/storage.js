// ===== ЛОКАЛЬНОЕ ХРАНИЛИЩЕ =====
const Storage = {
    KEY: 'sklonenija_progress',

    load() {
        try {
            const data = localStorage.getItem(this.KEY);
            return data ? JSON.parse(data) : {};
        } catch (e) {
            return {};
        }
    },

    save(data) {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(data));
        } catch (e) {
            console.log('Не удалось сохранить');
        }
    },

    // Обновить лучший результат уровня, вернуть актуальный лучший
    updateBest(level, score) {
        const data = this.load();
        const key = `best_${level}`;
        if (!data[key] || score > data[key]) {
            data[key] = score;
            this.save(data);
        }
        return data[key];
    },
};
