// ===== АНИМАЦИИ =====
const Animations = {
    celebrate() {
        this.confetti();
    },

    shake() {
        const container = document.querySelector('.game-content');
        if (!container) return;
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), 500);
    },

    confetti() {
        const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];
        for (let i = 0; i < 30; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + 'vw';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(piece);
            setTimeout(() => piece.remove(), 3000);
        }
    },
};
