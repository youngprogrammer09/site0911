document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. БУРГЕР-МЕНЮ
    // ==========================================
    const burgerBtn = document.getElementById('burger-btn');
    const mainNav = document.getElementById('main-nav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', () => {
            mainNav.classList.toggle('is-open');
            burgerBtn.classList.toggle('is-active');
        });

        const navLinks = document.querySelectorAll('.header__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('is-open');
                burgerBtn.classList.remove('is-active');
            });
        });
    }

    // ==========================================
    // 2. МОДАЛЬНОЕ ОКНО РАЗВЛЕЧЕНИЙ (Только главная)
    // ==========================================
    const activityCards = document.querySelectorAll('.activity-card');
    const modal = document.getElementById('activity-modal');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    // Проверяем, есть ли модальное окно на странице
    if (modal && modalClose) {
        activityCards.forEach(card => {
            card.addEventListener('click', () => {
                const title = card.getAttribute('data-title');
                const desc = card.getAttribute('data-desc');
                modalTitle.textContent = title;
                modalDesc.textContent = desc;
                modal.classList.add('is-open');
            });
        });

        modalClose.addEventListener('click', () => {
            modal.classList.remove('is-open');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('is-open');
            }
        });
    }

    // ==========================================
    // 3. ЛАЙТБОКС ГАЛЕРЕИ (Главная и Страница дома)
    // ==========================================
    const galleryImages = document.querySelectorAll('.gallery__img');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCounter = document.getElementById('lightbox-counter');

    if (lightbox && galleryImages.length > 0) {
        let currentIndex = 0;

        function showImage(index) {
            if (index < 0) index = galleryImages.length - 1;
            if (index >= galleryImages.length) index = 0;
            
            currentIndex = index;
            lightboxImg.src = galleryImages[index].src;
            lightboxCounter.textContent = `${index + 1} / ${galleryImages.length}`;
        }

        galleryImages.forEach((img, index) => {
            img.addEventListener('click', () => {
                showImage(index);
                lightbox.classList.add('is-open');
            });
        });

        lightboxClose.addEventListener('click', () => lightbox.classList.remove('is-open'));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('is-open');
        });

        lightboxPrev.addEventListener('click', () => showImage(currentIndex - 1));
        lightboxNext.addEventListener('click', () => showImage(currentIndex + 1));

        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('is-open')) {
                if (e.key === 'Escape') lightbox.classList.remove('is-open');
                if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
                if (e.key === 'ArrowRight') showImage(currentIndex + 1);
            }
        });
    }

    // ==========================================
    // 4. СЛАЙДЕР ОТЗЫВОВ (Только главная)
    // ==========================================
    const reviewsGrid = document.querySelector('.reviews__grid');
    const btnPrev = document.getElementById('review-prev');
    const btnNext = document.getElementById('review-next');

    if (reviewsGrid && btnPrev && btnNext) {
        const getScrollAmount = () => {
            const card = reviewsGrid.querySelector('.review-card');
            return card.offsetWidth + 24; // 24 - это gap в CSS
        };

        btnNext.addEventListener('click', () => {
            reviewsGrid.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });

        btnPrev.addEventListener('click', () => {
            reviewsGrid.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }

    // ==========================================
    // 5. СЛАЙДЕР ГАЛЕРЕИ НА СТРАНИЦЕ ДОМА
    // ==========================================
    const houseTrack = document.getElementById('house-gallery-track');
    const housePrev = document.getElementById('house-prev');
    const houseNext = document.getElementById('house-next');

    if (houseTrack && housePrev && houseNext) {
        const getScrollAmount = () => {
            const img = houseTrack.querySelector('.house-gallery-img');
            if (!img) return 300; // Защита на случай, если картинок нет
            return Math.ceil(img.offsetWidth) + 16; // 16 - это gap
        };

        houseNext.addEventListener('click', () => {
            houseTrack.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });

        housePrev.addEventListener('click', () => {
            houseTrack.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }

    // ==========================================
    // 6. ВЫПАДАЮЩИЕ МЕНЮ (ДОМИКИ И РАЗВЛЕЧЕНИЯ)
    // ==========================================
    const dropdownBtns = document.querySelectorAll('.header__dropdown-btn');

    // Закрыть все списки и сбросить состояния
    function closeAllDropdowns() {
        document.querySelectorAll('.header__dropdown-btn').forEach(btn => {
            btn.setAttribute('aria-expanded', 'false');
            const menu = document.getElementById(btn.getAttribute('aria-controls'));
            if (menu) menu.classList.remove('is-open');
            const item = btn.closest('.header__item--dropdown');
            if (item) item.classList.remove('is-click-closed');
        });
    }

    dropdownBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const item = btn.closest('.header__item--dropdown');
            const menu = document.getElementById(btn.getAttribute('aria-controls'));
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';

            if (isExpanded) {
                // Закрываем и блокируем hover, пока мышь на элементе
                btn.setAttribute('aria-expanded', 'false');
                if (menu) menu.classList.remove('is-open');
                if (item) item.classList.add('is-click-closed');
            } else {
                // Закрываем все остальные и открываем текущее
                closeAllDropdowns();
                btn.setAttribute('aria-expanded', 'true');
                if (menu) menu.classList.add('is-open');
            }
        });
    });

    // При уходе мыши с пункта снимаем блокировку hover
    document.querySelectorAll('.header__item--dropdown').forEach(item => {
        item.addEventListener('mouseleave', () => {
            item.classList.remove('is-click-closed');
        });
    });

    // Клик вне меню — закрыть всё
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header__item--dropdown')) {
            closeAllDropdowns();
        }
    });

    // Escape — закрыть всё
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllDropdowns();
    });

    // Клик по ссылке в dropdown — закрыть dropdown и бургер
    document.querySelectorAll('.dropdown__link').forEach(link => {
        link.addEventListener('click', () => {
            const mainNav = document.getElementById('main-nav');
            const burgerBtn = document.getElementById('burger-btn');
            if (mainNav) mainNav.classList.remove('is-open');
            if (burgerBtn) burgerBtn.classList.remove('is-active');
            closeAllDropdowns();
        });
    });

}); // ❗ ЗАКРЫВАЮЩАЯ СКОБКА DOMContentLoaded (должна быть в самом конце!)
