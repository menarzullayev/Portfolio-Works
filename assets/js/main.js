(function () {
    'use strict';

    const body = document.body;

    let isDark = localStorage.getItem('pw-dark') !== 'light';
    function applyDark(d) {
        isDark = d;
        body.classList.toggle('dark',  isDark);
        body.classList.toggle('light', !isDark);
        localStorage.setItem('pw-dark', isDark ? 'dark' : 'light');
    }
    applyDark(isDark);
    document.getElementById('darkToggle').addEventListener('click', () => applyDark(!isDark));

    const slides = Array.from(document.querySelectorAll('.swiper-slide'));

    const swiper = new Swiper('#worksSlider', {
        slidesPerView:       'auto',
        centeredSlides:      true,
        slideToClickedSlide: true,
        spaceBetween:        24,
        speed: 700,
        autoplay: {
            delay:                 5000,
            disableOnInteraction:  false,
            pauseOnMouseEnter:     true,
        },
        keyboard: {
            enabled:       true,
            onlyInViewport: true,
        },
        pagination: {
            el: '#worksPagination',
            clickable: true,
            renderBullet(index, className) {
                return `<button type="button" aria-label="Go to slide ${index + 1}" class="works-pagination__btn ${className}" style="--_progress:0%"></button>`;
            },
        },
        navigation: {
            nextEl: '[data-slider-arrow="next"]',
            prevEl: '[data-slider-arrow="prev"]',
        },
        on: {
            autoplayTimeLeft(sw, time, progress) {
                sw.pagination.bullets.forEach((bullet, i) => {
                    if (i < sw.realIndex) {
                        bullet.style.setProperty('--_progress', '100%');
                    } else if (i === sw.realIndex) {
                        bullet.style.setProperty('--_progress', ((1 - progress) * 100).toFixed(1) + '%');
                    } else {
                        bullet.style.setProperty('--_progress', '0%');
                    }
                });
            },
        },
    });

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.filter;

            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            slides.forEach(slide => {
                const match = cat === 'all' || slide.dataset.category === cat;
                slide.classList.toggle('is-hidden', !match);
            });

            swiper.slideTo(0, 400);
            setTimeout(() => swiper.update(), 450);
        });
    });

    document.addEventListener('keydown', e => {
        if (e.target.tagName === 'INPUT') return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === 'ArrowLeft')  swiper.slidePrev();
        if (e.key === 'ArrowRight') swiper.slideNext();
        if (e.key === 't' || e.key === 'T') applyDark(!isDark);
        if (e.key === '1') filterBtns[0]?.click();
        if (e.key === '2') filterBtns[1]?.click();
        if (e.key === '3') filterBtns[2]?.click();
    });

})();
