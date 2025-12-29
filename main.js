const emojis = ['🎅', '🎄', '🍰', '🧸', '🎁', '🔔', '🦌', '🌟', '🥂', '❄️', '⛄', '🧁', '🍪', '🧤', '🧣', '🕯️', '🍬', '🛷', '🏠', '✨'];

const grid = document.getElementById('calendar-grid');

// 1日から25日までのカードを生成
function createCalendar() {
    for (let i = 1; i <= 25; i++) {
        const card = document.createElement('div');
        card.className = 'card';
        
        const number = document.createElement('div');
        number.className = 'card-number';
        number.textContent = i;
        
        const emoji = document.createElement('div');
        emoji.className = 'card-emoji';
        
        card.appendChild(number);
        card.appendChild(emoji);
        
        card.addEventListener('click', () => {
            if (!card.classList.contains('open')) {
                // ランダムな絵文字をセット
                const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
                emoji.textContent = randomEmoji;
                card.classList.add('open');
            } else {
                // 再度クリックで閉じれるように（おまけ機能）
                card.classList.remove('open');
            }
        });
        
        grid.appendChild(card);
    }
}

// 雪を降らせる（おまけ）
function createSnow() {
    const snowContainer = document.querySelector('.snowflakes');
    for (let i = 0; i < 50; i++) {
        const snow = document.createElement('div');
        snow.style.position = 'absolute';
        snow.style.left = Math.random() * 100 + '%';
        snow.style.top = '-20px';
        snow.style.color = 'white';
        snow.style.fontSize = Math.random() * 10 + 10 + 'px';
        snow.textContent = '❄';
        snow.style.opacity = Math.random();
        snow.style.zIndex = '1';
        
        // アニメーション
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;
        snow.style.transition = `top ${duration}s linear ${delay}s, left ${duration}s ease-in-out ${delay}s`;
        
        snowContainer.appendChild(snow);
        
        // アニメーション開始
        setTimeout(() => {
            snow.style.top = '110%';
            snow.style.left = (parseFloat(snow.style.left) + (Math.random() * 20 - 10)) + '%';
        }, 100);

        // ループ
        setInterval(() => {
            snow.style.top = '-20px';
            snow.style.left = Math.random() * 100 + '%';
            setTimeout(() => {
                snow.style.top = '110%';
                snow.style.left = (parseFloat(snow.style.left) + (Math.random() * 20 - 10)) + '%';
            }, 100);
        }, (duration + delay) * 1000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    createCalendar();
    createSnow();
});
