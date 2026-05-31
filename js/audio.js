// ===== СИСТЕМА ЗВУКА =====
const AudioManager = {
    playCorrect() {
        this.beep(523.25, 0.1); // C5
        setTimeout(() => this.beep(659.25, 0.15), 100); // E5
    },

    playWrong() {
        this.beep(200, 0.2);
    },

    beep(frequency, duration) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();
            oscillator.connect(gain);
            gain.connect(ctx.destination);
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
            oscillator.start();
            oscillator.stop(ctx.currentTime + duration);
        } catch (e) {
            console.log('Звук недоступен');
        }
    },

    // Произнести слово вслух (необязательно)
    speak(text, lang = 'ru-RU') {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = 0.8;
            window.speechSynthesis.speak(utterance);
        }
    },
};
