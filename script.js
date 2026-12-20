// カウントダウンタイマー
function updateCountdown() {
    const targetDate = new Date('2027-04-28T14:10:00+09:00'); // 那覇空港到着時刻（日本時間）
    const now = new Date();
    const diff = targetDate - now;

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
    }
}

// 1秒ごとに更新
updateCountdown();
setInterval(updateCountdown, 1000);

// チェックボックスの状態をローカルストレージに保存
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
    
    // 保存されたチェック状態を復元
    checkboxes.forEach(checkbox => {
        const savedState = localStorage.getItem(checkbox.id);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
        
        // チェック状態が変更されたら保存
        checkbox.addEventListener('change', function() {
            localStorage.setItem(this.id, this.checked);
        });
    });
    
    // スムーズスクロール（ナビゲーション）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70; // ヘッダーの高さ分オフセット
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // モバイルでの外部リンクタップ最適化
    if ('ontouchstart' in window) {
        document.querySelectorAll('a[target="_blank"]').forEach(link => {
            link.addEventListener('touchstart', function() {
                this.style.opacity = '0.7';
            });
            link.addEventListener('touchend', function() {
                this.style.opacity = '1';
            });
        });
    }
    
    // 画面サイズの変更を検知してレイアウト調整
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // リサイズ後の処理（必要に応じて追加）
        }, 250);
    });
    
    // スクロール位置を保存・復元（ページリロード時）
    if (sessionStorage.getItem('scrollPosition')) {
        window.scrollTo(0, parseInt(sessionStorage.getItem('scrollPosition')));
        sessionStorage.removeItem('scrollPosition');
    }
    
    window.addEventListener('beforeunload', function() {
        sessionStorage.setItem('scrollPosition', window.pageYOffset);
    });
});
