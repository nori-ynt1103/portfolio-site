/**
 * Nori Portfolio
 * UI Interactions & Animations
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Header scroll effect
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Fade-in effects
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 15%見えたら発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 要素が画面内に入ったら appear クラスを付与
                entry.target.classList.add('appear');
                // 一度発火したら監視を解除 (1回のみアニメーション)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 全ての fade-in 要素を監視対象に追加
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 初回ロード時、すでに画面内にあるものをアニメーションさせる
    // (少し遅延させてから発火することでフワッと感を出す)
    setTimeout(() => {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('appear');
                observer.unobserve(el);
            }
        });
    }, 100);

    // 3. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-link, .btn[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            // 外部リンクの場合は通常の遷移
            if (targetId.startsWith('http')) return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // ヘッダーの高さを考慮したスクロール位置の計算
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20; // 20px padding

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
